import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export const StarRating = ({
  rating,
  onRatingChange,
  size = 'md',
  interactive = false,
}: StarRatingProps) => {
  const sizeClass = sizeClasses[size];
  const stars = [1, 2, 3, 4, 5];

  const handleClick = (value: number) => {
    if (interactive && onRatingChange) {
      onRatingChange(value);
    }
  };

  return (
    <div className="flex items-center gap-0.5">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => handleClick(star)}
          disabled={!interactive}
          className={interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}
        >
          <Star
            className={sizeClass}
            fill={star <= rating ? '#FF6B5A' : 'none'}
            stroke={star <= rating ? '#FF6B5A' : '#D1D5DB'}
          />
        </button>
      ))}
    </div>
  );
};
