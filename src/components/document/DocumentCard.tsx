import React from 'react';
import { DocumentItem } from '../../types';
import { FileText, ExternalLink, FileCode, FileSpreadsheet, FileArchive, User, Calendar } from 'lucide-react';
import { formatDocType, getDocTypeBadgeColor } from '../../utils/formatters';

interface DocumentCardProps {
  document: DocumentItem;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document }) => {
  const getFormatIcon = (format?: string) => {
    switch (format?.toLowerCase()) {
      case 'zip':
      case 'rar':
        return <FileArchive className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
      case 'xlsx':
      case 'csv':
        return <FileSpreadsheet className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />;
      case 'py':
      case 'cpp':
      case 'java':
        return <FileCode className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      default:
        return <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition duration-200 flex flex-col justify-between gap-4 group shadow-xs hover:shadow-md">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
          <span className={`text-xs px-2.5 py-0.5 rounded-md font-semibold border ${getDocTypeBadgeColor(document.type)}`}>
            {formatDocType(document.type)}
          </span>

          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
            {document.semester && (
              <span className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-900/80 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                <Calendar className="w-3 h-3 text-slate-400" />
                {document.semester}
              </span>
            )}
            {document.format && (
              <span className="uppercase font-mono text-[10px] font-bold bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-transparent">
                {document.format}
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition duration-150 leading-snug mb-2">
          {document.title}
        </h4>

        {/* Description */}
        {document.description && (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3 line-clamp-2">
            {document.description}
          </p>
        )}

        {/* Lecturer if any */}
        {document.lecturer && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>Giảng viên: <strong className="text-slate-700 dark:text-slate-300 font-semibold">{document.lecturer}</strong></span>
          </div>
        )}
      </div>

      {/* Action: Open Document (FR-DOC-04) */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {getFormatIcon(document.format)}
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {document.format ? document.format.toUpperCase() : 'Tài liệu'}
          </span>
        </div>

        <a
          href={document.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-600/20 hover:bg-indigo-600 text-indigo-700 dark:text-indigo-300 hover:text-white border border-indigo-200 dark:border-indigo-500/30 hover:border-transparent text-xs font-semibold transition duration-150 shadow-xs"
        >
          <span>Xem tài liệu</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
