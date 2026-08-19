import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number | null | undefined;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
  reviewsCount?: number;
}

export const StarRating: React.FC<StarRatingProps> = ({
  value,
  max = 5,
  size = 'md',
  showNumber = true,
  reviewsCount,
}) => {
  if (value === null || value === undefined || isNaN(value)) {
    return <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Chưa có đánh giá</span>;
  }

  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm font-bold',
    lg: 'text-base font-bold',
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, index) => {
          const fillAmount = Math.max(0, Math.min(1, value - index));
          return (
            <div key={index} className="relative">
              {/* Background empty star */}
              <Star className={`${starSizes[size]} text-slate-300 dark:text-slate-700 fill-slate-200 dark:fill-slate-800`} />
              {/* Filled star overlay */}
              {fillAmount > 0 && (
                <div
                  className="absolute top-0 left-0 overflow-hidden"
                  style={{ width: `${fillAmount * 100}%` }}
                >
                  <Star className={`${starSizes[size]} text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400`} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {showNumber && (
        <span className={`text-amber-600 dark:text-amber-400 ${textSizes[size]}`}>
          {value.toFixed(1)}
        </span>
      )}
      {typeof reviewsCount === 'number' && (
        <span className="text-xs text-slate-400 dark:text-slate-500">({reviewsCount})</span>
      )}
    </div>
  );
};
