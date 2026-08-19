import React from 'react';
import { SearchX, BookOpen, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  actionLink?: string;
  icon?: 'search' | 'book' | 'sparkles';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Không tìm thấy dữ liệu',
  description = 'Hiện tại chưa có thông tin phù hợp cho mục này.',
  actionText,
  actionLink,
  icon = 'search',
}) => {
  return (
    <div className="glass-panel rounded-2xl p-10 text-center max-w-md mx-auto my-8 border border-slate-200 dark:border-slate-800/80">
      <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4 border border-indigo-100 dark:border-indigo-500/20 shadow-xs">
        {icon === 'search' && <SearchX className="w-7 h-7" />}
        {icon === 'book' && <BookOpen className="w-7 h-7" />}
        {icon === 'sparkles' && <Sparkles className="w-7 h-7" />}
      </div>
      <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">{title}</h4>
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">{description}</p>
      {actionText && actionLink && (
        <Link
          to={actionLink}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition shadow-md shadow-indigo-600/20"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
};
