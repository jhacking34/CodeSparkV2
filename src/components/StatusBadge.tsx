import { ProjectStatus } from '../types/database';

interface StatusBadgeProps {
  status: ProjectStatus;
  size?: 'sm' | 'md' | 'lg';
}

const statusConfig = {
  upcoming: {
    label: 'Upcoming',
    className: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-primary-100 text-primary-700 border-primary-200',
  },
  'on-hold': {
    label: 'On Hold',
    className: 'bg-neutral-200 text-neutral-800 border-neutral-300',
  },
  completed: {
    label: 'Completed',
    className: 'bg-accent-100 text-accent-700 border-accent-200',
  },
};

const sizeClasses = {
  sm: 'text-xs px-2 py-1',
  md: 'text-sm px-3 py-1.5',
  lg: 'text-base px-4 py-2',
};

export const StatusBadge = ({ status, size = 'md' }: StatusBadgeProps) => {
  const config = statusConfig[status];
  const sizeClass = sizeClasses[size];

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${config.className} ${sizeClass}`}
    >
      {config.label}
    </span>
  );
};
