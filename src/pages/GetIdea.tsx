import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConversation } from '../hooks/useConversation';
import { useProjects } from '../hooks/useProjects';
import { MessageCircle, Loader2 } from 'lucide-react';

export const GetIdea = () => {
  const navigate = useNavigate();
  const {
    step,
    conversation,
    loading,
    projectIdea,
    error,
    addMessage,
    startConversation,
    reset,
  } = useConversation();
  const { createProject } = useProjects();

  useEffect(() => {
    if (conversation.length === 0) {
      startConversation();
    }
  }, []);

  const handleSaveProject = async (status: 'upcoming' | 'in-progress') => {
    if (!projectIdea) return;

    try {
      const project = await createProject({
        title: projectIdea.title,
        description: projectIdea.description,
        original_prompt: projectIdea.originalPrompt,
        status,
        focus_tags: projectIdea.focusTags,
        estimated_time: projectIdea.estimatedTime,
      });

      navigate(`/projects/${project.id}`);
    } catch (err: any) {
      console.error('Error saving project:', err);
      alert('Failed to save project');
    }
  };

  const handleUserResponse = (response: string) => {
    if (response.trim()) {
      addMessage(response.trim());
    }
  };

  // Quick response buttons for different steps
  const getQuickResponses = () => {
    if (step === 1) {
      return ['Web app', 'Mobile app', 'CLI tool', 'API', 'Something else'];
    } else if (step === 2) {
      return ['UI/Design focus', 'Backend logic', 'Full-stack', 'Learning something new', 'Quick win', 'Challenge me'];
    } else if (step === 3) {
      return ['Quick 30-60 min', 'Deep session 2-3 hours', 'Flexible'];
    }
    return [];
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-24 md:pb-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Get New Idea</h1>
        <p className="text-neutral-600">Let's find the perfect project for you</p>
      </div>

      {error && (
        <div className="card bg-red-50 border-red-200 text-red-700 mb-6">
          <p>{error}</p>
          <button
            onClick={reset}
            className="mt-2 text-sm underline hover:no-underline"
          >
            Start over
          </button>
        </div>
      )}

      {/* Conversation Area */}
      <div className="space-y-4 mb-6">
        {conversation.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-primary-500 text-white'
                  : 'bg-white border border-neutral-200 text-neutral-800'
              }`}
            >
              <p className="text-sm md:text-base whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-neutral-200 rounded-2xl px-4 py-3">
              <Loader2 className="w-5 h-5 animate-spin text-primary-500" />
            </div>
          </div>
        )}
      </div>

      {/* Project Idea Display */}
      {projectIdea && (
        <div className="card bg-gradient-to-br from-primary-50 to-accent-50 border-primary-200 mb-6">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-neutral-900 mb-2">{projectIdea.title}</h2>
            <p className="text-neutral-700 leading-relaxed">{projectIdea.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {projectIdea.focusTags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/60 rounded-full text-sm font-medium text-primary-700 border border-primary-200"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="text-sm text-neutral-600 mb-6">
            <strong>Estimated Time:</strong> {projectIdea.estimatedTime}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => handleSaveProject('in-progress')}
              className="btn btn-primary flex-1"
            >
              Let's Build This!
            </button>
            <button
              onClick={() => handleSaveProject('upcoming')}
              className="btn btn-secondary flex-1"
            >
              Save for Later
            </button>
            <button
              onClick={reset}
              className="btn btn-secondary flex-1"
            >
              Give Me Another
            </button>
          </div>
        </div>
      )}

      {/* Input Section (only show if not showing project idea) */}
      {!projectIdea && !loading && step <= 3 && (
        <div className="card sticky bottom-24 md:bottom-6 z-30">
          <div className="flex flex-wrap gap-2 mb-4">
            {getQuickResponses().map((response) => (
              <button
                key={response}
                onClick={() => handleUserResponse(response)}
                className="px-4 py-2 text-sm bg-neutral-100 hover:bg-neutral-200 rounded-full text-neutral-700 font-medium transition-colors"
              >
                {response}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your answer..."
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                  handleUserResponse(e.currentTarget.value);
                  e.currentTarget.value = '';
                }
              }}
              className="input flex-1"
              disabled={loading}
            />
            <button
              onClick={(e) => {
                const input = (e.target as HTMLElement).previousElementSibling as HTMLInputElement;
                if (input?.value.trim()) {
                  handleUserResponse(input.value);
                  input.value = '';
                }
              }}
              className="btn btn-primary px-6"
              disabled={loading}
            >
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
