import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

export function RatingStars({ rating, maxRating = 5, size = 'md', interactive = false, onChange }: RatingStarsProps) {
  const sizeClass = size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-7 h-7';
  const gap = size === 'lg' ? 'gap-1.5' : 'gap-1';

  return (
    <div className={`flex items-center ${gap}`}>
      {Array.from({ length: maxRating }, (_, i) => (
        <button
          key={i}
          type="button"
          disabled={!interactive}
          onClick={() => interactive && onChange?.(i + 1)}
          className={`transition-all duration-200 ${interactive ? 'cursor-pointer hover:scale-125 active:scale-95' : 'cursor-default'}`}
        >
          <Star
            className={`${sizeClass} transition-colors duration-200 ${
              i < Math.floor(rating) ? 'text-amber-400 fill-amber-400 drop-shadow-[0_1px_2px_rgba(251,191,36,0.3)]' :
              i < rating ? 'text-amber-400 fill-amber-200' :
              'text-slate-200 hover:text-slate-300'
            }`}
          />
        </button>
      ))}
      {rating > 0 && !interactive && (
        <span className="text-sm text-slate-600 ml-2 tabular-nums">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
