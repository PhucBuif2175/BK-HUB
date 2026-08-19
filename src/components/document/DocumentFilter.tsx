import React from 'react';
import { ArrowUpDown, Search, RefreshCw } from 'lucide-react';
import { DocumentType } from '../../types';
import { formatDocType } from '../../utils/formatters';

interface DocumentFilterProps {
  types: DocumentType[];
  semesters: string[];
  lecturers: string[];
  selectedType: string;
  selectedSemester: string;
  selectedLecturer: string;
  searchQuery: string;
  sortBy: 'newest' | 'alphabetical';
  onTypeChange: (type: string) => void;
  onSemesterChange: (semester: string) => void;
  onLecturerChange: (lecturer: string) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: 'newest' | 'alphabetical') => void;
  onReset: () => void;
}

export const DocumentFilter: React.FC<DocumentFilterProps> = ({
  types,
  semesters,
  lecturers,
  selectedType,
  selectedSemester,
  selectedLecturer,
  searchQuery,
  sortBy,
  onTypeChange,
  onSemesterChange,
  onLecturerChange,
  onSearchChange,
  onSortChange,
  onReset,
}) => {
  const isFiltered = selectedType || selectedSemester || selectedLecturer || searchQuery;

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 mb-6 space-y-4">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search within documents */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Lọc tài liệu theo tên, từ khóa..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>

        {/* Sort dropdown (FR-DOC-03) */}
        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-slate-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap font-medium">Sắp xếp:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as 'newest' | 'alphabetical')}
            className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="newest">Học kỳ mới nhất</option>
            <option value="alphabetical">Tên A-Z</option>
          </select>
        </div>
      </div>

      {/* Filter Dropdowns (FR-DOC-02) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800/60">
        {/* Filter Type */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">
            Loại tài liệu
          </label>
          <select
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="">Tất cả loại ({types.length})</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {formatDocType(type)}
              </option>
            ))}
          </select>
        </div>

        {/* Filter Semester */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">
            Học kỳ
          </label>
          <select
            value={selectedSemester}
            onChange={(e) => onSemesterChange(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="">Tất cả học kỳ ({semesters.length})</option>
            {semesters.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
        </div>

        {/* Filter Lecturer */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">
            Giảng viên
          </label>
          <select
            value={selectedLecturer}
            onChange={(e) => onLecturerChange(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="">Tất cả giảng viên ({lecturers.length})</option>
            {lecturers.map((lec) => (
              <option key={lec} value={lec}>
                {lec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active filter reset button */}
      {isFiltered && (
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">Đang áp dụng bộ lọc</span>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 transition font-medium"
          >
            <RefreshCw className="w-3 h-3" /> Đặt lại
          </button>
        </div>
      )}
    </div>
  );
};
