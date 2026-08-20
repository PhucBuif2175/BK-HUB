import React from 'react';
import { CourseStats, Review } from '../../types';
import { StarRating } from '../common/StarRating';
import { MessageSquarePlus } from 'lucide-react';
import { getDifficultyColor } from '../../utils/formatters';

interface ReviewSummaryProps {
  stats: CourseStats;
  reviews: Review[];
  onContributeClick?: () => void;
}

export const ReviewSummary: React.FC<ReviewSummaryProps> = ({ stats, reviews, onContributeClick }) => {
  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 mb-8 space-y-6 shadow-sm">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        {/* Left: Big Overall Score */}
        <div className="flex items-center gap-6">
          <div className="text-center p-4 bg-slate-50 dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 min-w-[110px]">
            <span className="text-4xl sm:text-5xl font-black text-amber-500 dark:text-amber-400 font-heading block">
              {stats.avgOverall !== null ? stats.avgOverall.toFixed(1) : 'N/A'}
            </span>
            <div className="mt-1 flex justify-center">
              <StarRating value={stats.avgOverall} size="sm" showNumber={false} />
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block mt-1">
              {stats.reviewCount} lượt đánh giá
            </span>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Tổng quan đánh giá môn học</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
              Điểm số được tổng hợp trực tiếp từ {stats.reviewCount} lượt đánh giá của sinh viên các khóa trước.
            </p>
          </div>
        </div>

        {/* Right: Submit Review action (opens modal) */}
        <div>
          <button
            type="button"
            onClick={onContributeClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30 transition duration-200 active:scale-95"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Đóng góp review môn này</span>
          </button>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5 text-center md:text-right">
            Ẩn danh &amp; bảo mật
          </p>
        </div>
      </div>

      {/* 4 Dimension Averages Grid (FR-REV-01) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/60">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Độ khó môn học</span>
          <div className="flex items-baseline gap-2">
            <span className={`text-xl font-black ${getDifficultyColor(stats.avgDifficulty)}`}>
              {stats.avgDifficulty !== null ? stats.avgDifficulty.toFixed(1) : 'N/A'}
            </span>
            <span className="text-xs text-slate-400">/ 5.0</span>
          </div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">Khó hiểu, nặng lý thuyết</span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/60">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Khối lượng (Workload)</span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-slate-800 dark:text-white">
              {stats.avgWorkload !== null ? stats.avgWorkload.toFixed(1) : 'N/A'}
            </span>
            <span className="text-xs text-slate-400">/ 5.0</span>
          </div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">Số lượng BTL, Lab, Quiz</span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/60">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Chất lượng tài liệu</span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-cyan-600 dark:text-cyan-400">
              {stats.avgMaterialQuality !== null ? stats.avgMaterialQuality.toFixed(1) : 'N/A'}
            </span>
            <span className="text-xs text-slate-400">/ 5.0</span>
          </div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">Slide, bài tập, giáo trình</span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/60">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Độ khó đề thi</span>
          <div className="flex items-baseline gap-2">
            <span className={`text-xl font-black ${getDifficultyColor(stats.avgExamDifficulty)}`}>
              {stats.avgExamDifficulty !== null ? stats.avgExamDifficulty.toFixed(1) : 'N/A'}
            </span>
            <span className="text-xs text-slate-400">/ 5.0</span>
          </div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">Tính phân loại của đề</span>
        </div>
      </div>
    </div>
  );
};
