import { Link } from 'react-router-dom';
import { useProjects } from '../hooks/useProjects';
import { ProjectCard } from '../components/ProjectCard';
import { QuickCaptureButton } from '../components/QuickCaptureButton';
import { Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react';

export const Home = () => {
  const { projects, loading } = useProjects();

  const stats = {
    total: projects.length,
    inProgress: projects.filter((p) => p.status === 'in-progress').length,
    completed: projects.filter((p) => p.status === 'completed').length,
  };

  const recentProjects = projects.slice(0, 5);

  return (
    <div className="min-h-screen bg-neutral-50 pb-24 md:pb-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-500 to-accent-500 text-white px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm mb-6">
            <Sparkles className="w-8 h-8" fill="white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Build Something?
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get inspired with a personalized coding project idea, just for you.
          </p>
          <Link
            to="/get-idea"
            className="inline-block btn bg-white text-primary-600 hover:bg-white/95 shadow-xl"
          >
            Get New Idea
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-6xl mx-auto px-4 -mt-8 md:-mt-12">
        <div className="grid grid-cols-3 gap-4">
          <div className="card text-center">
            <div className="text-3xl font-bold text-neutral-900 mb-1">
              {stats.total}
            </div>
            <div className="text-sm text-neutral-600">Total Projects</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600 mb-1 flex items-center justify-center gap-1">
              <TrendingUp className="w-5 h-5" />
              {stats.inProgress}
            </div>
            <div className="text-sm text-neutral-600">In Progress</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-accent-600 mb-1 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-5 h-5" />
              {stats.completed}
            </div>
            <div className="text-sm text-neutral-600">Completed</div>
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="max-w-6xl mx-auto px-4 mt-8 md:mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">Recent Projects</h2>
          <Link
            to="/projects"
            className="text-primary-600 font-medium hover:text-primary-700 text-sm"
          >
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="text-center text-neutral-500 py-12">Loading...</div>
        ) : recentProjects.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-neutral-600 mb-4">No projects yet</p>
            <Link to="/get-idea" className="btn btn-primary">
              Get Your First Idea
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>

      <QuickCaptureButton />
    </div>
  );
};
