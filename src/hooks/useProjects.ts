import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Project, ProjectInsert, ProjectStatus } from '../types/database';
import { useAuth } from './useAuth';

export const useProjects = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (err: any) {
      setError(err.message);
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [user]);

  const createProject = async (project: ProjectInsert) => {
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('projects')
      .insert({
        ...project,
        user_id: user.id,
        status: project.status || 'upcoming',
        focus_tags: project.focus_tags || [],
      })
      .select()
      .single();

    if (error) throw error;
    await fetchProjects();
    return data;
  };

  const updateProject = async (id: string, updates: Partial<ProjectInsert>) => {
    if (!user) throw new Error('User not authenticated');

    const updateData: any = { ...updates };

    // Handle status transitions
    if (updates.status === 'in-progress' && !updateData.started_at) {
      updateData.started_at = new Date().toISOString();
    }
    if (updates.status === 'completed' && !updateData.completed_at) {
      updateData.completed_at = new Date().toISOString();
    }

    const { data, error } = await supabase
      .from('projects')
      .update(updateData)
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
      .single();

    if (error) throw error;
    await fetchProjects();
    return data;
  };

  const deleteProject = async (id: string) => {
    if (!user) throw new Error('User not authenticated');

    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) throw error;
    await fetchProjects();
  };

  return {
    projects,
    loading,
    error,
    createProject,
    updateProject,
    deleteProject,
    refetch: fetchProjects,
  };
};
