import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingSpinner: React.FC<{ message?: string }> = ({
  message = 'Đang tải dữ liệu...',
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-2 border-indigo-500/20 border-t-indigo-600 dark:border-t-indigo-500 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 animate-pulse font-medium">{message}</p>
    </div>
  );
};

export const SkeletonCard: React.FC = () => {
  return (
    <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 animate-pulse space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-24" />
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-16" />
      </div>
      <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-md w-3/4" />
      <div className="h-4 bg-slate-100 dark:bg-slate-800/60 rounded-md w-1/2" />
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex justify-between">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-16" />
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-16" />
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-16" />
      </div>
    </div>
  );
};
