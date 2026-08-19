import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../../types';
import { useData } from '../../context/DataContext';
import { FileText, GraduationCap, MessageSquare, ChevronRight } from 'lucide-react';
import { StarRating } from '../common/StarRating';

interface SearchResultsProps {
  results: Course[];
  onSelect?: () => void;
  className?: string;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  onSelect,
  className = '',
}) => {
  const { getCourseStats } = useData();

  if (results.length === 0) {
    return null;
  }

  return (
    <div className={`overflow-hidden rounded-2xl glass-panel border border-slate-200 dark:border-slate-700/80 shadow-2xl divide-y divide-slate-100 dark:divide-slate-800/80 ${className}`}>
      <div className="px-4 py-2.5 bg-slate-50/90 dark:bg-slate-900/90 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider flex justify-between items-center border-b border-slate-200/80 dark:border-slate-800">
        <span>Kết quả tìm kiếm ({results.length} môn học)</span>
        <span className="text-[11px] text-slate-400 dark:text-slate-500 font-normal">Nhấn để xem Course Hub</span>
      </div>
      <div className="max-h-[380px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/50 bg-white/95 dark:bg-slate-950/90">
        {results.map((course) => {
          const stats = getCourseStats(course.id);
          return (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              onClick={onSelect}
              className="block p-4 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/30 transition duration-150 group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
                      {course.code}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[200px] md:max-w-none font-medium">
                      {course.faculty}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition line-clamp-1">
                    {course.name}
                  </h4>
                  
                  {/* FR-CD-02 stats indicators */}
                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <FileText className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
                      <span>{stats.documentCount} tài liệu</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <GraduationCap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                      <span>{stats.examCount} đề thi</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                      <span>{stats.reviewCount} review</span>
                    </span>
                    {stats.avgOverall && (
                      <StarRating value={stats.avgOverall} size="sm" showNumber={true} />
                    )}
                  </div>
                </div>

                <div className="text-slate-400 dark:text-slate-600 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-1 transition self-center">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
