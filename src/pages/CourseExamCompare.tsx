import React, { useState } from 'react';
import { useOutletContext, useSearchParams, Link } from 'react-router-dom';
import { Course } from '../types';
import { useData } from '../context/DataContext';
import { ExamCompare } from '../components/exam/ExamCompare';
import { EmptyState } from '../components/search/EmptyState';
import { Scale, CheckSquare, ArrowLeft, RotateCcw } from 'lucide-react';
import { formatExamType } from '../utils/formatters';

export const CourseExamCompare: React.FC = () => {
  const { course } = useOutletContext<{ course: Course }>();
  const { getCourseExams } = useData();
  const [searchParams, setSearchParams] = useSearchParams();

  const exams = getCourseExams(course.id);

  // Initialize selected exams from URL param if present, or first 2 exams
  const paramIds = searchParams.get('ids')?.split(',').filter(Boolean) || [];
  
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (paramIds.length >= 2) return paramIds.slice(0, 4);
    if (exams.length >= 2) return exams.slice(0, Math.min(3, exams.length)).map((e) => e.id);
    return exams.map((e) => e.id);
  });

  const handleToggle = (id: string) => {
    let next: string[];
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 2) {
        alert('Cần chọn tối thiểu 2 đề thi để so sánh.');
        return;
      }
      next = selectedIds.filter((item) => item !== id);
    } else {
      if (selectedIds.length >= 4) {
        alert('Bạn chỉ có thể chọn tối đa 4 đề thi cùng lúc.');
        return;
      }
      next = [...selectedIds, id];
    }
    setSelectedIds(next);
    setSearchParams({ ids: next.join(',') });
  };

  const selectedExams = exams.filter((e) => selectedIds.includes(e.id));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider mb-1">
            <Scale className="w-4 h-4" />
            <span>So sánh đối chiếu đề thi (MVP 0.2)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            So sánh cấu trúc đề thi môn {course.name}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Chọn từ 2 đến 4 đề thi để so sánh trực quan từng chỉ số và trọng số chủ đề.
          </p>
        </div>

        <Link
          to={`/courses/${course.id}/exams`}
          className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Quay lại danh sách đề
        </Link>
      </div>

      {exams.length < 2 ? (
        <EmptyState
          title="Không đủ dữ liệu đề thi để so sánh"
          description="Môn học này cần tối thiểu 2 đề thi để thực hiện tính năng so sánh ma trận."
          actionText="Xem danh sách đề thi"
          actionLink={`/courses/${course.id}/exams`}
          icon="book"
        />
      ) : (
        <>
          {/* Exam Selector Checkboxes (FR-CMP-01) */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Chọn đề thi để đưa vào bảng so sánh ({selectedIds.length}/4 đã chọn)
              </span>
              {selectedIds.length > 2 && (
                <button
                  type="button"
                  onClick={() => {
                    const reset = exams.slice(0, 2).map((e) => e.id);
                    setSelectedIds(reset);
                    setSearchParams({ ids: reset.join(',') });
                  }}
                  className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1 font-medium"
                >
                  <RotateCcw className="w-3 h-3" /> Đặt lại mặc định 2 đề
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1">
              {exams.map((exam) => {
                const isChecked = selectedIds.includes(exam.id);
                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => handleToggle(exam.id)}
                    className={`p-3.5 rounded-xl border text-left transition duration-150 flex items-center justify-between gap-2 cursor-pointer ${
                      isChecked
                        ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500/80 text-slate-900 dark:text-white shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    <div>
                      <span className="font-mono font-bold text-xs text-indigo-700 dark:text-indigo-300 block">
                        {exam.semester}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block mt-0.5">
                        {formatExamType(exam.type)}
                      </span>
                    </div>

                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                        isChecked
                          ? 'bg-indigo-600 border-indigo-500 text-white'
                          : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-transparent'
                      }`}
                    >
                      <CheckSquare className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comparison Matrix Table (FR-CMP-02, FR-CMP-03) */}
          <ExamCompare exams={selectedExams} />
        </>
      )}
    </div>
  );
};
