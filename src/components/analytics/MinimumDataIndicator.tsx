import React from 'react';
import { AlertCircle } from 'lucide-react';

interface MinimumDataIndicatorProps {
  count: number;
  minThreshold?: number;
  type?: 'review' | 'exam';
}

export const MinimumDataIndicator: React.FC<MinimumDataIndicatorProps> = ({
  count,
  minThreshold = 3,
  type = 'review',
}) => {
  if (count >= minThreshold) return null;

  return (
    <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs sm:text-sm my-4 shadow-2xs">
      <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
      <div>
        <p className="font-bold text-amber-900 dark:text-amber-200">
          Dữ liệu {type === 'review' ? 'đánh giá' : 'đề thi'} còn hạn chế ({count}/{minThreshold} mẫu)
        </p>
        <p className="text-xs text-amber-800/80 dark:text-amber-300/80 mt-1 leading-relaxed">
          Do số lượng mẫu hiện tại còn ít, các chỉ số thống kê trung bình chỉ mang tính tham khảo và có thể chưa phản ánh toàn diện toàn bộ khóa học.
        </p>
      </div>
    </div>
  );
};
