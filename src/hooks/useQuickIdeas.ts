import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { QuickIdea, QuickIdeaInsert } from '../types/database';
import { useAuth } from './useAuth';

export const useQuickIdeas = () => {
  const { user } = useAuth();
  const [ideas, setIdeas] = useState<QuickIdea[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchIdeas = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('quick_ideas')
        .select('*')
        .eq('user_id', user.id)
        .is('converted_to_project_id', null)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setIdeas(data || []);
    } catch (err) {
      console.error('Error fetching quick ideas:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, [user]);

  const createIdea = async (idea: QuickIdeaInsert) => {
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('quick_ideas')
      .insert({
        ...idea,
        user_id: user.id,
      })
      .select()
      .single();

    if (error) throw error;
    await fetchIdeas();
    return data;
  };

  const markAsConverted = async (id: string, projectId: string) => {
    if (!user) throw new Error('User not authenticated');

    const { error } = await supabase
      .from('quick_ideas')
      .update({ converted_to_project_id: projectId })
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) throw error;
    await fetchIdeas();
  };

  const deleteIdea = async (id: string) => {
    if (!user) throw new Error('User not authenticated');

    const { error } = await supabase
      .from('quick_ideas')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) throw error;
    await fetchIdeas();
  };

  return {
    ideas,
    loading,
    createIdea,
    markAsConverted,
    deleteIdea,
    refetch: fetchIdeas,
  };
};
