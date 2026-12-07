import {Star} from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  showNumeric?: boolean;
  size?: 'sm' | 'md';
}

export function RatingStars({rating, showNumeric = true, size = 'sm'}: RatingStarsProps) {
  const fullStars = Math.round(rating);
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <div
      className="inline-flex items-center gap-1.5 shrink-0"
      aria-label={`Rated ${rating.toFixed(1)} out of 5 stars`}
    >
      <div className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const filled = starIndex <= fullStars;
          return (
            <Star
              key={starIndex}
              className={`${iconClass} ${
                filled ? 'fill-amber-500 text-amber-500' : 'fill-slate-200 text-slate-200'
              }`}
            />
          );
        })}
      </div>
      {showNumeric && (
        <span className="font-mono text-xs font-medium text-slate-700 tabular-nums">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
