import React, { useState } from 'react';
import { Exam } from '../../types';
import { formatExamType, getDifficultyColor } from '../../utils/formatters';
import { ExamTopics } from './ExamTopics';
import { Calendar, Clock, HelpCircle, BookOpenCheck, ExternalLink, ChevronDown, ChevronUp, User, Gauge } from 'lucide-react';
import { Badge } from '../common/Badge';

interface ExamCardProps {
  exam: Exam;
  isSelected?: boolean;
  onToggleSelect?: (examId: string) => void;
  selectable?: boolean;
}

export const ExamCard: React.FC<ExamCardProps> = ({
  exam,
  isSelected = false,
  onToggleSelect,
  selectable = true,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`glass-panel rounded-2xl border transition-all duration-200 p-5 ${
        isSelected
          ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 ring-2 ring-indigo-500/50 shadow-md'
          : 'border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs hover:shadow-md'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left: Checkbox (for comparison) & Main info */}
        <div className="flex items-start gap-3 flex-1">
          {selectable && onToggleSelect && (
            <label className="mt-1 flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onToggleSelect(exam.id)}
                className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
            </label>
          )}

          <div className="flex-1 space-y-2">
            {/* Badges row */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                {exam.semester}
              </span>

              <Badge
                variant={exam.type === 'final' ? 'primary' : 'purple'}
                size="sm"
              >
                {formatExamType(exam.type)}
              </Badge>

              {exam.openBook !== undefined && (
                <Badge
                  variant={exam.openBook ? 'cyan' : 'outline'}
                  size="sm"
                >
                  <BookOpenCheck className="w-3 h-3 mr-1" />
                  {exam.openBook ? 'Được dùng tài liệu' : 'Không dùng tài liệu'}
                </Badge>
              )}
            </div>

            {/* Lecturer if any */}
            {exam.lecturer && (
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pt-0.5 font-medium">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>Giảng viên ra đề: <strong className="text-slate-800 dark:text-slate-300 font-semibold">{exam.lecturer}</strong></span>
              </p>
            )}

            {/* Metadata Stats Grid */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-xs">
              <div className="bg-slate-50 dark:bg-slate-900/60 p-2 rounded-xl border border-slate-200/80 dark:border-slate-800/60">
                <span className="text-slate-400 dark:text-slate-500 text-[10px] block font-medium">Thời gian</span>
                <span className="font-bold text-slate-800 dark:text-white flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3 text-slate-400" />
                  {exam.durationMinutes ? `${exam.durationMinutes} phút` : 'N/A'}
                </span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-900/60 p-2 rounded-xl border border-slate-200/80 dark:border-slate-800/60">
                <span className="text-slate-400 dark:text-slate-500 text-[10px] block font-medium">Số câu hỏi</span>
                <span className="font-bold text-slate-800 dark:text-white flex items-center gap-1 mt-0.5">
                  <HelpCircle className="w-3 h-3 text-slate-400" />
                  {exam.questionCount ? `${exam.questionCount} câu` : 'N/A'}
                </span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-900/60 p-2 rounded-xl border border-slate-200/80 dark:border-slate-800/60">
                <span className="text-slate-400 dark:text-slate-500 text-[10px] block font-medium">Độ khó đề</span>
                <span className={`font-bold flex items-center gap-1 mt-0.5 ${getDifficultyColor(exam.difficulty)}`}>
                  <Gauge className="w-3 h-3" />
                  {exam.difficulty ? `${exam.difficulty.toFixed(1)}/5` : 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Topics breakdown preview */}
      {exam.topics && exam.topics.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Phân bổ trọng số chủ đề ({exam.topics.length} topics)
            </span>
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-semibold inline-flex items-center gap-1"
            >
              {expanded ? (
                <>Ẩn bớt <ChevronUp className="w-3.5 h-3.5" /></>
              ) : (
                <>Chi tiết <ChevronDown className="w-3.5 h-3.5" /></>
              )}
            </button>
          </div>

          <ExamTopics
            topics={expanded ? exam.topics : exam.topics.slice(0, 2)}
          />

          {!expanded && exam.topics.length > 2 && (
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5 italic">
              +{exam.topics.length - 2} chủ đề khác (nhấn Chi tiết để xem hết)
            </p>
          )}
        </div>
      )}

      {/* Action: Open Exam Link */}
      {exam.url && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
          <a
            href={exam.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-500 text-amber-800 dark:text-amber-300 hover:text-white dark:hover:text-slate-950 border border-amber-200 dark:border-amber-500/30 hover:border-transparent text-xs font-bold transition duration-150 shadow-xs"
          >
            <span>Xem File Đề thi</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
};
