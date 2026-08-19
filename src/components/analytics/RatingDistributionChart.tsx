import React from 'react';
import { RatingDistribution } from '../../types';
import { Star } from 'lucide-react';

interface RatingDistributionChartProps {
  data: RatingDistribution[];
  title?: string;
}

export const RatingDistributionChart: React.FC<RatingDistributionChartProps> = ({
  data,
  title = 'Phân bổ số sao đánh giá',
}) => {
  const totalCount = data.reduce((acc, curr) => acc + curr.count, 0);

  return (
    <div className="w-full space-y-3">
      {title && (
        <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
          {title} ({totalCount} lượt)
        </h4>
      )}

      <div className="space-y-2">
        {data.map((item) => (
          <div key={item.star} className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1 w-12 font-bold text-slate-700 dark:text-slate-300">
              <span>{item.star}</span>
              <Star className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400" />
            </div>

            <div className="flex-1 bg-slate-100 dark:bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-200 dark:border-slate-800">
              <div
                className="bg-amber-500 dark:bg-amber-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${item.percentage}%` }}
              />
            </div>

            <div className="w-16 text-right font-mono text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
              <span>{item.count}</span> <span className="text-slate-400 dark:text-slate-600 font-normal">({item.percentage}%)</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
