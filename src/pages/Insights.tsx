import { useInsights } from '../hooks/useInsights';
import { Lightbulb, TrendingUp, CheckCircle2, Clock } from 'lucide-react';

export const Insights = () => {
  const insights = useInsights();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-24 md:pb-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Lightbulb className="w-8 h-8 text-primary-500" />
          <h1 className="text-3xl font-bold text-neutral-900">Insights</h1>
        </div>
        <p className="text-neutral-600">
          Discover patterns in your coding practice
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card text-center">
          <div className="text-3xl font-bold text-neutral-900 mb-1">
            {insights.totalProjects}
          </div>
          <div className="text-sm text-neutral-600">Total Projects</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary-600 mb-1 flex items-center justify-center gap-1">
            <TrendingUp className="w-5 h-5" />
            {insights.inProgressProjects}
          </div>
          <div className="text-sm text-neutral-600">In Progress</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-accent-600 mb-1 flex items-center justify-center gap-1">
            <CheckCircle2 className="w-5 h-5" />
            {insights.completedProjects}
          </div>
          <div className="text-sm text-neutral-600">Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-neutral-900 mb-1">
            {insights.completionRate.toFixed(0)}%
          </div>
          <div className="text-sm text-neutral-600">Completion Rate</div>
        </div>
      </div>

      {/* Suggestion */}
      {insights.suggestion && (
        <div className="card bg-gradient-to-br from-primary-50 to-accent-50 border-primary-200 mb-8">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-6 h-6 text-primary-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-neutral-900 mb-1">Suggestion</h3>
              <p className="text-neutral-700">{insights.suggestion}</p>
            </div>
          </div>
        </div>
      )}

      {/* Average Completion Time */}
      {insights.averageCompletionTime !== null && (
        <div className="card mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-6 h-6 text-primary-500" />
            <h3 className="text-xl font-bold text-neutral-900">Average Completion Time</h3>
          </div>
          <div className="text-3xl font-bold text-neutral-900">
            {insights.averageCompletionTime < 1
              ? `${Math.round(insights.averageCompletionTime * 24)} hours`
              : `${insights.averageCompletionTime.toFixed(1)} days`}
          </div>
          <p className="text-sm text-neutral-600 mt-2">
            Based on {insights.completedProjects} completed project{insights.completedProjects !== 1 ? 's' : ''}
          </p>
        </div>
      )}

      {/* Tag Frequency */}
      <div className="card">
        <h3 className="text-xl font-bold text-neutral-900 mb-6">
          Most Used Focus Tags
        </h3>

        {insights.tagFrequency.length === 0 ? (
          <div className="text-center text-neutral-500 py-8">
            <p>No tags yet. Start tagging your projects!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {insights.tagFrequency.slice(0, 10).map(({ tag, count }) => {
              const maxCount = insights.tagFrequency[0]?.count || 1;
              const percentage = (count / maxCount) * 100;

              return (
                <div key={tag} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-neutral-900">{tag}</span>
                    <span className="text-sm text-neutral-600">{count} project{count !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="w-full bg-neutral-100 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-accent-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
