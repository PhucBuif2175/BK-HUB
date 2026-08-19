import React from 'react';
import { Exam } from '../../types';
import { getDifficultyColor } from '../../utils/formatters';
import { ExternalLink, Check, X } from 'lucide-react';
import { Badge } from '../common/Badge';

interface ExamCompareProps {
  exams: Exam[];
}

export const ExamCompare: React.FC<ExamCompareProps> = ({ exams }) => {
  if (exams.length < 2) {
    return (
      <div className="glass-panel p-8 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Vui lòng chọn từ <strong className="text-slate-900 dark:text-white">2 đến 4 đề thi</strong> để so sánh ma trận cấu trúc.
        </p>
      </div>
    );
  }

  // Sort selected exams chronologically by semester
  const sortedExams = [...exams].sort((a, b) =>
    a.semester.localeCompare(b.semester, undefined, { numeric: true })
  );

  // Extract all unique topics across all selected exams
  const allTopicNames = Array.from(
    new Set(
      sortedExams.flatMap((exam) => (exam.topics || []).map((t) => t.name))
    )
  ).sort();

  return (
    <div className="overflow-hidden rounded-2xl glass-panel border border-slate-200/80 dark:border-slate-800/80 shadow-lg">
      <div className="p-4 sm:p-5 bg-slate-50/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Bảng ma trận so sánh ({sortedExams.length} đề thi)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            So sánh cấu trúc đề thi, độ khó và phân bổ trọng số chủ đề qua các học kỳ
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-white dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
              <th className="p-4 font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-48 sticky left-0 bg-white dark:bg-slate-950 z-10 border-r border-slate-200 dark:border-slate-800">
                Chỉ số / Tiêu chí
              </th>
              {sortedExams.map((exam) => (
                <th key={exam.id} className="p-4 font-extrabold text-slate-900 dark:text-white text-sm min-w-[160px] border-r border-slate-200 dark:border-slate-800/50">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-indigo-600 dark:text-indigo-400 text-base font-black">{exam.semester}</span>
                    <Badge variant={exam.type === 'final' ? 'primary' : 'purple'} size="sm">
                      {exam.type === 'final' ? 'Cuối kỳ' : 'Giữa kỳ'}
                    </Badge>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 bg-white/95 dark:bg-slate-950/90">
            {/* Row: Giảng viên ra đề */}
            <tr className="hover:bg-slate-50/70 dark:hover:bg-slate-900/30">
              <td className="p-4 font-semibold text-slate-700 dark:text-slate-300 sticky left-0 bg-white dark:bg-slate-950/90 z-10 border-r border-slate-200 dark:border-slate-800">
                Giảng viên ra đề
              </td>
              {sortedExams.map((exam) => (
                <td key={exam.id} className="p-4 text-slate-800 dark:text-slate-200 border-r border-slate-100 dark:border-slate-800/50 font-medium">
                  {exam.lecturer || 'N/A'}
                </td>
              ))}
            </tr>

            {/* Row: Thời lượng */}
            <tr className="hover:bg-slate-50/70 dark:hover:bg-slate-900/30">
              <td className="p-4 font-semibold text-slate-700 dark:text-slate-300 sticky left-0 bg-white dark:bg-slate-950/90 z-10 border-r border-slate-200 dark:border-slate-800">
                Thời lượng làm bài
              </td>
              {sortedExams.map((exam) => (
                <td key={exam.id} className="p-4 text-slate-900 dark:text-slate-200 font-mono font-bold border-r border-slate-100 dark:border-slate-800/50">
                  {exam.durationMinutes ? `${exam.durationMinutes} phút` : 'N/A'}
                </td>
              ))}
            </tr>

            {/* Row: Số lượng câu hỏi */}
            <tr className="hover:bg-slate-50/70 dark:hover:bg-slate-900/30">
              <td className="p-4 font-semibold text-slate-700 dark:text-slate-300 sticky left-0 bg-white dark:bg-slate-950/90 z-10 border-r border-slate-200 dark:border-slate-800">
                Số lượng câu hỏi
              </td>
              {sortedExams.map((exam) => (
                <td key={exam.id} className="p-4 text-slate-900 dark:text-slate-200 font-mono font-bold border-r border-slate-100 dark:border-slate-800/50">
                  {exam.questionCount ? `${exam.questionCount} câu` : 'N/A'}
                </td>
              ))}
            </tr>

            {/* Row: Độ khó */}
            <tr className="hover:bg-slate-50/70 dark:hover:bg-slate-900/30">
              <td className="p-4 font-semibold text-slate-700 dark:text-slate-300 sticky left-0 bg-white dark:bg-slate-950/90 z-10 border-r border-slate-200 dark:border-slate-800">
                Độ khó ước lượng
              </td>
              {sortedExams.map((exam) => (
                <td key={exam.id} className={`p-4 font-bold border-r border-slate-100 dark:border-slate-800/50 ${getDifficultyColor(exam.difficulty)}`}>
                  {exam.difficulty ? `${exam.difficulty.toFixed(1)} / 5.0` : 'N/A'}
                </td>
              ))}
            </tr>

            {/* Row: Tài liệu */}
            <tr className="hover:bg-slate-50/70 dark:hover:bg-slate-900/30">
              <td className="p-4 font-semibold text-slate-700 dark:text-slate-300 sticky left-0 bg-white dark:bg-slate-950/90 z-10 border-r border-slate-200 dark:border-slate-800">
                Sử dụng tài liệu
              </td>
              {sortedExams.map((exam) => (
                <td key={exam.id} className="p-4 border-r border-slate-100 dark:border-slate-800/50">
                  {exam.openBook === true ? (
                    <span className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-semibold">
                      <Check className="w-3.5 h-3.5" /> Được dùng
                    </span>
                  ) : exam.openBook === false ? (
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-medium">
                      <X className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" /> Đóng sách
                    </span>
                  ) : (
                    'N/A'
                  )}
                </td>
              ))}
            </tr>

            {/* Section Header: Topic Breakdown */}
            <tr className="bg-slate-100/80 dark:bg-slate-900/80">
              <td
                colSpan={sortedExams.length + 1}
                className="p-3 px-4 font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider text-[11px]"
              >
                Trọng số các chủ đề (%)
              </td>
            </tr>

            {/* Unique Topic Rows */}
            {allTopicNames.length > 0 ? (
              allTopicNames.map((topicName) => (
                <tr key={topicName} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/30">
                  <td className="p-4 font-medium text-slate-800 dark:text-slate-300 sticky left-0 bg-white dark:bg-slate-950/90 z-10 border-r border-slate-200 dark:border-slate-800">
                    {topicName}
                  </td>
                  {sortedExams.map((exam) => {
                    const found = (exam.topics || []).find((t) => t.name === topicName);
                    return (
                      <td key={exam.id} className="p-4 border-r border-slate-100 dark:border-slate-800/50 font-mono">
                        {found ? (
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-amber-600 dark:text-amber-400">{found.weight}%</span>
                            <div className="w-12 bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 hidden sm:block">
                              <div
                                className="bg-amber-500 dark:bg-amber-400 h-1.5 rounded-full"
                                style={{ width: `${Math.min(100, found.weight)}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-400 dark:text-slate-600 font-medium">0% (N/A)</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={sortedExams.length + 1} className="p-4 text-center text-slate-400 dark:text-slate-500 italic">
                  Không có dữ liệu chi tiết topic cho các đề thi đã chọn.
                </td>
              </tr>
            )}

            {/* Row: Link Đề thi */}
            <tr className="bg-slate-50/50 dark:bg-slate-950">
              <td className="p-4 font-semibold text-slate-700 dark:text-slate-300 sticky left-0 bg-white dark:bg-slate-950 z-10 border-r border-slate-200 dark:border-slate-800">
                Tệp đề thi
              </td>
              {sortedExams.map((exam) => (
                <td key={exam.id} className="p-4 border-r border-slate-100 dark:border-slate-800/50">
                  {exam.url ? (
                    <a
                      href={exam.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-bold"
                    >
                      <span>Mở đề</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-slate-400 dark:text-slate-600">N/A</span>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
