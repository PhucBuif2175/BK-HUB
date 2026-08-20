import React, { useState, useMemo } from 'react';
import { useOutletContext, useNavigate, Link } from 'react-router-dom';
import { Course } from '../types';
import { useData } from '../context/DataContext';
import { ExamCard } from '../components/exam/ExamCard';
import { EmptyState } from '../components/search/EmptyState';
import { GraduationCap, Scale, Filter, CheckSquare, ArrowRight } from 'lucide-react';

export const CourseExams: React.FC = () => {
  const { course } = useOutletContext<{ course: Course }>();
  const { getCourseExams } = useData();
  const navigate = useNavigate();

  const exams = getCourseExams(course.id);

  const [selectedExamIds, setSelectedExamIds] = useState<string[]>([]);
  const [filterType, setFilterType] = useState<string>('');
  const [filterSemester, setFilterSemester] = useState<string>('');

  // Extract available semesters
  const availableSemesters = useMemo(() => {
    const set = new Set<string>();
    exams.forEach((e) => set.add(e.semester));
    return Array.from(set).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  }, [exams]);

  // Toggle selection for comparison (2 to 4 exams)
  const handleToggleSelect = (examId: string) => {
    setSelectedExamIds((prev) => {
      if (prev.includes(examId)) {
        return prev.filter((id) => id !== examId);
      }
      if (prev.length >= 4) {
        alert('Bạn chỉ có thể chọn tối đa 4 đề thi để so sánh cùng lúc.');
        return prev;
      }
      return [...prev, examId];
    });
  };

  // Filtered exams
  const filteredExams = useMemo(() => {
    return exams.filter((exam) => {
      if (filterType && exam.type !== filterType) return false;
      if (filterSemester && exam.semester !== filterSemester) return false;
      return true;
    }).sort((a, b) => b.semester.localeCompare(a.semester, undefined, { numeric: true }));
  }, [exams, filterType, filterSemester]);

  const handleStartCompare = () => {
    if (selectedExamIds.length < 2) return;
    navigate(`/courses/${course.id}/exams/compare?ids=${selectedExamIds.join(',')}`);
  };

  return (
    <div className="space-y-6">
      {/* Header & Compare Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
            <GraduationCap className="w-4 h-4" />
            <span>Ngân hàng đề thi</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Đề thi các học kỳ trước môn {course.name} ({exams.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Chọn từ 2 đến 4 đề thi để so sánh ma trận câu hỏi và cấu trúc ra đề.
          </p>
        </div>

        <Link
          to={`/courses/${course.id}/exams/compare`}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-600/20 hover:bg-indigo-600 text-indigo-700 dark:text-indigo-300 hover:text-white border border-indigo-200 dark:border-indigo-500/30 text-xs sm:text-sm font-bold transition shadow-xs"
        >
          <Scale className="w-4 h-4" />
          <span>Vào trang So Sánh</span>
        </Link>
      </div>

      {exams.length > 0 ? (
        <>
          {/* Filter Bar */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Lọc đề:
              </span>

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500 font-medium"
              >
                <option value="">Tất cả loại kỳ thi</option>
                <option value="final">Thi Cuối kỳ</option>
                <option value="midterm">Thi Giữa kỳ</option>
              </select>

              <select
                value={filterSemester}
                onChange={(e) => setFilterSemester(e.target.value)}
                className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500 font-medium"
              >
                <option value="">Tất cả học kỳ ({availableSemesters.length})</option>
                {availableSemesters.map((sem) => (
                  <option key={sem} value={sem}>
                    {sem}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
              Đã chọn: <strong className="text-indigo-600 dark:text-indigo-400">{selectedExamIds.length}/4</strong> đề thi
            </div>
          </div>

          {/* Exams List (FR-EX-01, FR-EX-02, FR-EX-03) */}
          {filteredExams.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredExams.map((exam, idx) => (
                <div
                  key={exam.id}
                  className={filteredExams.length % 2 !== 0 && idx === filteredExams.length - 1
                    ? 'md:col-span-2 md:max-w-xl md:mx-auto md:w-full'
                    : ''}
                >
                  <ExamCard
                    exam={exam}
                    isSelected={selectedExamIds.includes(exam.id)}
                    onToggleSelect={handleToggleSelect}
                    selectable={true}
                  />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Không tìm thấy đề thi phù hợp"
              description="Không có đề thi nào khớp với bộ lọc bạn đã chọn."
              icon="search"
            />
          )}

          {/* Floating Compare Action Bar when exams are selected */}
          {selectedExamIds.length > 0 && (
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-xl animate-in slide-in-from-bottom-5 duration-300">
              <div className="glass-panel bg-white/95 dark:bg-slate-900/95 p-4 rounded-2xl border border-indigo-300 dark:border-indigo-500/50 shadow-2xl flex items-center justify-between gap-4 backdrop-blur-xl">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Đã chọn {selectedExamIds.length} đề thi</span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {selectedExamIds.length < 2
                      ? 'Chọn thêm ít nhất 1 đề nữa để so sánh'
                      : 'Đã sẵn sàng so sánh ma trận'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedExamIds([])}
                    className="px-3 py-2 rounded-xl text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 font-medium transition"
                  >
                    Bỏ chọn
                  </button>
                  <button
                    type="button"
                    disabled={selectedExamIds.length < 2}
                    onClick={handleStartCompare}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition shadow-md ${
                      selectedExamIds.length >= 2
                        ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-indigo-500/25 active:scale-95 cursor-pointer'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <span>So sánh ngay</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="glass-panel rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-10 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto">
            <GraduationCap className="w-8 h-8 text-amber-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
              Chưa có đề thi cho môn học này
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              Hãy đóng góp đề thi cũ để giúp các bạn sinh viên khoá sau ôn tập hiệu quả hơn!
            </p>
          </div>
          <Link
            to="/upload"
            id="exam-empty-contribute-btn"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-md shadow-violet-500/20 transition-all active:scale-[0.98]"
          >
            <GraduationCap className="w-4 h-4" />
            Đóng góp đề thi đầu tiên
          </Link>
        </div>
      )}
    </div>
  );
};
