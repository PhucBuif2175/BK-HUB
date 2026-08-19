import React from 'react';
import { Review } from '../../types';
import { StarRating } from '../common/StarRating';
import { Calendar } from 'lucide-react';
import { getDifficultyColor } from '../../utils/formatters';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 shadow-xs">
      {/* Header with author & semester */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
            {review.authorTag ? review.authorTag[0] : 'S'}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {review.authorTag || 'Sinh viên ẩn danh'}
              </span>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold px-1.5 py-0.2 rounded bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20">
                Đã học môn
              </span>
            </div>
            {review.semester && (
              <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1 mt-0.5 font-medium">
                <Calendar className="w-3 h-3" /> Học kỳ: {review.semester}
              </span>
            )}
          </div>
        </div>

        {/* Overall Rating */}
        <div className="bg-slate-50 dark:bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Tổng thể:</span>
          <StarRating value={review.overall} size="sm" showNumber={true} />
        </div>
      </div>

      {/* 4 Detail sub-metric ratings */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800/60">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block font-medium">Độ khó môn</span>
          <span className={`font-bold text-sm ${getDifficultyColor(review.difficulty)}`}>
            {review.difficulty ? `${review.difficulty} / 5` : 'N/A'}
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800/60">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block font-medium">Khối lượng (Workload)</span>
          <span className="font-bold text-sm text-slate-800 dark:text-white">
            {review.workload ? `${review.workload} / 5` : 'N/A'}
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800/60">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block font-medium">Chất lượng tài liệu</span>
          <span className="font-bold text-sm text-cyan-600 dark:text-cyan-400">
            {review.materialQuality ? `${review.materialQuality} / 5` : 'N/A'}
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800/60">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block font-medium">Độ khó đề thi</span>
          <span className={`font-bold text-sm ${getDifficultyColor(review.examDifficulty)}`}>
            {review.examDifficulty ? `${review.examDifficulty} / 5` : 'N/A'}
          </span>
        </div>
      </div>

      {/* Review Comment (FR-REV-02) */}
      {review.comment && (
        <div className="pt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50/80 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/50">
          <p className="whitespace-pre-line">{review.comment}</p>
        </div>
      )}
    </div>
  );
};
