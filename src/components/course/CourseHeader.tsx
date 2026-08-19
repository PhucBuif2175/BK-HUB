import React from 'react';
import { Course } from '../../types';
import { useData } from '../../context/DataContext';
import { Badge } from '../common/Badge';
import { FileText, GraduationCap, MessageSquare, Gauge, BookOpen } from 'lucide-react';
import { getDifficultyColor } from '../../utils/formatters';

interface CourseHeaderProps {
  course: Course;
}

export const CourseHeader: React.FC<CourseHeaderProps> = ({ course }) => {
  const { getCourseStats } = useData();
  const stats = getCourseStats(course.id);

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-md relative overflow-hidden mb-6">
      {/* Subtle background glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-500/10 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-cyan-500/10 dark:bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        {/* Top Badges */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-mono text-sm sm:text-base font-extrabold px-3 py-1 rounded-xl bg-indigo-50 dark:bg-gradient-to-r dark:from-indigo-500/20 dark:to-purple-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
            {course.code}
          </span>
          <Badge variant="cyan" size="md">
            {course.faculty}
          </Badge>
          {typeof course.credits === 'number' && (
            <Badge variant="secondary" size="md">
              {course.credits} Tín chỉ
            </Badge>
          )}
          {course.prerequisite && (
            <Badge variant="outline" size="sm" className="text-slate-600 dark:text-slate-400">
              Tiên quyết: {course.prerequisite}
            </Badge>
          )}
        </div>

        {/* Title */}
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-3">
            {course.name}
          </h1>
          {course.description && (
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
              {course.description}
            </p>
          )}
        </div>

        {/* Tags */}
        {course.tags && course.tags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium mr-1">Chủ đề:</span>
            {course.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900/90 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Summary Metrics Bar (FR-CH-03) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="bg-slate-50 dark:bg-slate-900/70 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Tài liệu học tập</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">{stats.documentCount}</p>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/70 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Đề thi quá khứ</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">{stats.examCount}</p>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/70 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Lượt đánh giá</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">{stats.reviewCount}</p>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/70 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Đánh giá chung</p>
              <p className="text-lg font-bold text-amber-600 dark:text-amber-400">
                {stats.avgOverall !== null ? `${stats.avgOverall.toFixed(1)} / 5` : 'N/A'}
              </p>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 bg-slate-50 dark:bg-slate-900/70 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center border border-rose-500/20">
              <Gauge className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Độ khó trung bình</p>
              <p className={`text-lg font-bold ${getDifficultyColor(stats.avgDifficulty)}`}>
                {stats.avgDifficulty !== null ? `${stats.avgDifficulty.toFixed(1)} / 5` : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
