import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuickIdeas } from '../hooks/useQuickIdeas';
import { useProjects } from '../hooks/useProjects';
import { parseProjectIdea, generateClaudeResponse } from '../utils/conversation';
import { Zap, Loader2 } from 'lucide-react';

export const QuickCapture = () => {
  const [idea, setIdea] = useState('');
  const [saving, setSaving] = useState(false);
  const [convertingId, setConvertingId] = useState<string | null>(null);
  const { ideas, loading, createIdea, markAsConverted, deleteIdea } = useQuickIdeas();
  const { createProject } = useProjects();
  const navigate = useNavigate();

  const handleSave = async () => {
    if (!idea.trim()) return;

    setSaving(true);
    try {
      await createIdea({ idea: idea.trim() });
      setIdea('');
    } catch (err) {
      console.error('Error saving idea:', err);
      alert('Failed to save idea');
    } finally {
      setSaving(false);
    }
  };

  const handleConvertToProject = async (ideaId: string, ideaText: string) => {
    setConvertingId(ideaId);

    try {
      // Use Claude to expand the idea
      const prompt = `Expand this raw idea into a structured project proposal:

"${ideaText}"

Format the response with:
Title: [name]
Description: [2-3 sentences]
Focus: [what they'll learn]
Tags: [comma-separated]
Estimated Time: [estimate]`;

      const response = await generateClaudeResponse([
        { role: 'assistant', content: prompt },
      ]);

      const projectIdea = parseProjectIdea(response);

      if (!projectIdea) {
        throw new Error('Failed to parse project idea');
      }

      // Create project
      const project = await createProject({
        title: projectIdea.title,
        description: projectIdea.description,
        original_prompt: ideaText,
        status: 'upcoming',
        focus_tags: projectIdea.focusTags,
        estimated_time: projectIdea.estimatedTime,
      });

      // Mark idea as converted
      await markAsConverted(ideaId, project.id);

      // Navigate to project
      navigate(`/projects/${project.id}`);
    } catch (err: any) {
      console.error('Error converting idea:', err);
      alert(err.message || 'Failed to convert idea');
    } finally {
      setConvertingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-24 md:pb-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Zap className="w-8 h-8 text-primary-500" />
          <h1 className="text-3xl font-bold text-neutral-900">Quick Capture</h1>
        </div>
        <p className="text-neutral-600">
          Brain dump your ideas here. Convert them to projects anytime.
        </p>
      </div>

      {/* Input Section */}
      <div className="card mb-6">
        <label className="block text-sm font-medium text-neutral-700 mb-2">
          New Idea
        </label>
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          className="input min-h-[120px] resize-none"
          placeholder="Type your idea here... (e.g., 'Build a habit tracker with streaks and analytics')"
        />
        <button
          onClick={handleSave}
          disabled={!idea.trim() || saving}
          className="btn btn-primary w-full sm:w-auto mt-4"
        >
          {saving ? 'Saving...' : 'Save Idea'}
        </button>
      </div>

      {/* Ideas List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-neutral-900">
          Saved Ideas ({ideas.length})
        </h2>

        {loading ? (
          <div className="text-center text-neutral-500 py-12">Loading...</div>
        ) : ideas.length === 0 ? (
          <div className="card text-center py-12">
            <Zap className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <p className="text-neutral-600 mb-4">No ideas yet</p>
            <p className="text-sm text-neutral-500">
              Capture your first idea above!
            </p>
          </div>
        ) : (
          ideas.map((ideaItem) => (
            <div key={ideaItem.id} className="card">
              <p className="text-neutral-800 mb-4 whitespace-pre-wrap">
                {ideaItem.idea}
              </p>
              <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-neutral-100">
                <button
                  onClick={() => handleConvertToProject(ideaItem.id, ideaItem.idea)}
                  disabled={convertingId === ideaItem.id}
                  className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  {convertingId === ideaItem.id ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Converting...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      Convert to Project
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    if (confirm('Delete this idea?')) {
                      deleteIdea(ideaItem.id);
                    }
                  }}
                  className="btn btn-secondary"
                >
                  Delete
                </button>
              </div>
              <div className="text-xs text-neutral-500 mt-2">
                {new Date(ideaItem.created_at).toLocaleDateString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
