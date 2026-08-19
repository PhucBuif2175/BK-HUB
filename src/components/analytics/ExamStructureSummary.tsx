import React from 'react';
import { ExamStructure } from '../../types';
import { Clock, HelpCircle, Gauge } from 'lucide-react';
import { getDifficultyColor } from '../../utils/formatters';

interface ExamStructureSummaryProps {
  structure: ExamStructure;
  totalExams: number;
}

export const ExamStructureSummary: React.FC<ExamStructureSummaryProps> = ({
  structure,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
      <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3.5 shadow-2xs">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-200 dark:border-indigo-500/20">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block">Thời gian làm bài TB</span>
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            {structure.avgDuration !== null ? `${structure.avgDuration} phút` : 'N/A'}
          </span>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3.5 shadow-2xs">
        <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center border border-cyan-200 dark:border-cyan-500/20">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block">Số lượng câu hỏi TB</span>
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            {structure.avgQuestions !== null ? `${structure.avgQuestions} câu` : 'N/A'}
          </span>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-3.5 shadow-2xs">
        <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200 dark:border-amber-500/20">
          <Gauge className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block">Độ khó đề thi TB</span>
          <span className={`text-lg font-bold ${getDifficultyColor(structure.avgDifficulty)}`}>
            {structure.avgDifficulty !== null ? `${structure.avgDifficulty} / 5.0` : 'N/A'}
          </span>
        </div>
      </div>
    </div>
  );
};
