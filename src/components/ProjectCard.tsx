import { Project } from '../types/database';
import { StatusBadge } from './StatusBadge';
import { TagPill } from './TagPill';
import { StarRating } from './StarRating';
import { Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/projects/${project.id}`)}
      className="card cursor-pointer hover:shadow-lg transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-neutral-900 flex-1 pr-2">
          {project.title}
        </h3>
        <StatusBadge status={project.status} size="sm" />
      </div>

      {project.description && (
        <p className="text-neutral-600 text-sm mb-3 line-clamp-2">
          {project.description}
        </p>
      )}

      {project.focus_tags && project.focus_tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {project.focus_tags.slice(0, 3).map((tag) => (
            <TagPill key={tag} tag={tag} size="sm" />
          ))}
          {project.focus_tags.length > 3 && (
            <span className="text-xs text-neutral-500 self-center">
              +{project.focus_tags.length - 3}
            </span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
        <div className="flex items-center gap-4 text-sm text-neutral-600">
          {project.estimated_time && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{project.estimated_time}</span>
            </div>
          )}
        </div>

        {project.status === 'completed' && project.rating && (
          <StarRating rating={project.rating} size="sm" />
        )}
      </div>
    </div>
  );
};
