import React from 'react';
import { ExamTopic } from '../../types';

interface ExamTopicsProps {
  topics?: ExamTopic[];
  compact?: boolean;
}

export const ExamTopics: React.FC<ExamTopicsProps> = ({ topics, compact = false }) => {
  if (!topics || topics.length === 0) {
    return <span className="text-xs text-slate-400 dark:text-slate-500 italic">Chưa có thông tin trọng số topic</span>;
  }

  // Sort topics by weight descending
  const sortedTopics = [...topics].sort((a, b) => b.weight - a.weight);

  return (
    <div className="space-y-2 w-full">
      {sortedTopics.map((topic, index) => (
        <div key={index} className="space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-700 dark:text-slate-300 font-medium truncate max-w-[220px] sm:max-w-none">
              {topic.name}
            </span>
            <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 pl-2">
              {topic.weight}%
            </span>
          </div>
          <div className="w-full bg-slate-200/80 dark:bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full ${
                index === 0
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-500'
                  : index === 1
                  ? 'bg-indigo-500'
                  : 'bg-slate-400 dark:bg-slate-500'
              }`}
              style={{ width: `${Math.min(100, Math.max(0, topic.weight))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
