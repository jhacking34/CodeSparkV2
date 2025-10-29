import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProjects } from '../hooks/useProjects';
import { StatusBadge } from '../components/StatusBadge';
import { TagPill } from '../components/TagPill';
import { StarRating } from '../components/StarRating';
import { ProjectStatus } from '../types/database';
import { ArrowLeft, Save, Play, CheckCircle2 } from 'lucide-react';

export const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { projects, updateProject, loading } = useProjects();
  const project = projects.find((p) => p.id === id);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('upcoming');
  const [rating, setRating] = useState<number | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [estimatedTime, setEstimatedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [newTag, setNewTag] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setDescription(project.description || '');
      setStatus(project.status);
      setRating(project.rating);
      setTags(project.focus_tags || []);
      setEstimatedTime(project.estimated_time || '');
      setNotes(project.notes || '');
    }
  }, [project]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center text-neutral-500">Loading...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="card text-center py-12">
          <p className="text-neutral-600 mb-4">Project not found</p>
          <button onClick={() => navigate('/projects')} className="btn btn-secondary">
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    if (!id) return;
    setSaving(true);
    try {
      await updateProject(id, {
        title,
        description,
        status,
        rating,
        focus_tags: tags,
        estimated_time: estimatedTime,
        notes,
      });
    } catch (err) {
      console.error('Error saving project:', err);
      alert('Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  const handleStartCoding = async () => {
    if (!id) return;
    try {
      await updateProject(id, { status: 'in-progress' });
    } catch (err) {
      console.error('Error updating project:', err);
    }
  };

  const handleMarkComplete = async () => {
    if (!id) return;
    try {
      await updateProject(id, { status: 'completed' });
    } catch (err) {
      console.error('Error updating project:', err);
    }
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-24 md:pb-8">
      <button
        onClick={() => navigate('/projects')}
        className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Projects</span>
      </button>

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-3xl font-bold text-neutral-900 bg-transparent border-none p-0 focus:outline-none focus:ring-2 focus:ring-primary-400 rounded-lg w-full"
              placeholder="Project Title"
            />
            <div className="mt-2">
              <StatusBadge status={status} />
            </div>
          </div>
          <div className="flex gap-2">
            {status !== 'in-progress' && status !== 'completed' && (
              <button
                onClick={handleStartCoding}
                className="btn btn-primary flex items-center gap-2"
              >
                <Play className="w-4 h-4" />
                Start Coding
              </button>
            )}
            {status !== 'completed' && (
              <button
                onClick={handleMarkComplete}
                className="btn btn-secondary flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Mark Complete
              </button>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="card">
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input min-h-[100px] resize-none"
            placeholder="What's this project about?"
          />
        </div>

        {/* Status and Rating */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ProjectStatus)}
              className="input"
            >
              <option value="upcoming">Upcoming</option>
              <option value="in-progress">In Progress</option>
              <option value="on-hold">On Hold</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="card">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Rating {status === 'completed' && '(optional)'}
            </label>
            {status === 'completed' ? (
              <StarRating
                rating={rating || 0}
                onRatingChange={setRating}
                interactive={true}
              />
            ) : (
              <div className="text-neutral-500 text-sm">
                Rate this project once completed
              </div>
            )}
          </div>
        </div>

        {/* Tags */}
        <div className="card">
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Focus Tags
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tag) => (
              <div key={tag} className="flex items-center gap-1">
                <TagPill tag={tag} />
                <button
                  onClick={() => removeTag(tag)}
                  className="text-neutral-400 hover:text-neutral-600 ml-1"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTag();
                }
              }}
              className="input flex-1"
              placeholder="Add a tag..."
            />
            <button
              onClick={addTag}
              className="btn btn-secondary"
            >
              Add
            </button>
          </div>
        </div>

        {/* Time and Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Estimated Time
            </label>
            <input
              type="text"
              value={estimatedTime}
              onChange={(e) => setEstimatedTime(e.target.value)}
              className="input"
              placeholder="e.g., 1-2 hours"
            />
          </div>
        </div>

        {/* Notes */}
        <div className="card">
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="input min-h-[150px] resize-none"
            placeholder="Thoughts, learnings, reminders..."
          />
        </div>

        {/* Timestamps */}
        <div className="card bg-neutral-50">
          <div className="text-sm text-neutral-600 space-y-1">
            <div>
              <strong>Created:</strong> {new Date(project.created_at).toLocaleDateString()}
            </div>
            {project.started_at && (
              <div>
                <strong>Started:</strong> {new Date(project.started_at).toLocaleDateString()}
              </div>
            )}
            {project.completed_at && (
              <div>
                <strong>Completed:</strong> {new Date(project.completed_at).toLocaleDateString()}
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="sticky bottom-24 md:bottom-6 z-30">
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn btn-primary w-full flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};
