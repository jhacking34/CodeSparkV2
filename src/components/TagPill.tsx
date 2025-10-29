interface TagPillProps {
  tag: string;
  size?: 'sm' | 'md';
  onClick?: () => void;
}

const sizeClasses = {
  sm: 'text-xs px-2 py-1',
  md: 'text-sm px-3 py-1.5',
};

export const TagPill = ({ tag, size = 'md', onClick }: TagPillProps) => {
  const sizeClass = sizeClasses[size];
  const baseClasses = 'inline-flex items-center rounded-full bg-primary-50 text-primary-700 border border-primary-200 font-medium';

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`${baseClasses} ${sizeClass} cursor-pointer hover:bg-primary-100 transition-colors`}
      >
        {tag}
      </button>
    );
  }

  return (
    <span className={`${baseClasses} ${sizeClass}`}>
      {tag}
    </span>
  );
};
