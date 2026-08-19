import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../../types';
import { useData } from '../../context/DataContext';
import { FileText, GraduationCap, MessageSquare, ArrowUpRight, Sparkles } from 'lucide-react';
import { StarRating } from '../common/StarRating';
import { getDifficultyColor } from '../../utils/formatters';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const { getCourseStats } = useData();
  const stats = getCourseStats(course.id);

  return (
    <Link
      to={`/courses/${course.id}`}
      className="group relative flex flex-col justify-between p-6 rounded-2xl glass-panel glass-panel-hover border border-slate-200/80 dark:border-slate-800/80 transition-all duration-300 shadow-xs hover:shadow-md"
    >
      {/* Featured Pill if present */}
      {course.featured && (
        <div className="absolute -top-3 right-5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-[10px] font-bold tracking-wider uppercase shadow-md shadow-indigo-500/20">
          <Sparkles className="w-3 h-3" /> Nổi bật
        </div>
      )}

      <div>
        {/* Top meta: Code & Credits */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-500/25 transition">
            {course.code}
          </span>
          {typeof course.credits === 'number' && (
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold bg-slate-100 dark:bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-800">
              {course.credits} Tín chỉ
            </span>
          )}
        </div>

        {/* Course Name */}
        <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition duration-200 line-clamp-2 mb-2 leading-snug">
          {course.name}
        </h3>

        {/* Faculty */}
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mb-4 font-medium">
          {course.faculty}
        </p>

        {/* Description snippet if any */}
        {course.description && (
          <p className="text-xs text-slate-600 dark:text-slate-500 line-clamp-2 mb-4 leading-relaxed">
            {course.description}
          </p>
        )}
      </div>

      {/* Bottom Stats Row & Rating */}
      <div className="pt-4 mt-auto border-t border-slate-100 dark:border-slate-800/80 flex flex-col gap-3">
        {/* Rating and Difficulty */}
        <div className="flex items-center justify-between text-xs">
          <StarRating value={stats.avgOverall} size="sm" showNumber={true} />
          {stats.avgDifficulty !== null && (
            <span className={`font-bold ${getDifficultyColor(stats.avgDifficulty)}`}>
              Độ khó: {stats.avgDifficulty.toFixed(1)}/5
            </span>
          )}
        </div>

        {/* Counts summary (FR-CD-02) */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
          <div className="flex items-center gap-3 font-medium">
            <span className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-200 transition" title="Số lượng tài liệu">
              <FileText className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
              <span>{stats.documentCount}</span>
            </span>
            <span className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-200 transition" title="Số lượng đề thi">
              <GraduationCap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              <span>{stats.examCount}</span>
            </span>
            <span className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-200 transition" title="Số lượng review">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
              <span>{stats.reviewCount}</span>
            </span>
          </div>

          <span className="inline-flex items-center gap-0.5 text-indigo-600 dark:text-indigo-400 text-xs font-bold group-hover:translate-x-0.5 transition">
            Vào Hub <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
};
