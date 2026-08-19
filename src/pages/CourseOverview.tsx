import React from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { Course } from '../types';
import { useData } from '../context/DataContext';
import {
  FileText,
  GraduationCap,
  MessageSquare,
  BarChart3,
  Scale,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { StarRating } from '../components/common/StarRating';
import { getDifficultyColor } from '../utils/formatters';

export const CourseOverview: React.FC = () => {
  const { course } = useOutletContext<{ course: Course }>();
  const { getCourseDocuments, getCourseExams, getCourseReviews, getCourseStats } = useData();

  const documents = getCourseDocuments(course.id);
  const exams = getCourseExams(course.id);
  const reviews = getCourseReviews(course.id);
  const stats = getCourseStats(course.id);

  return (
    <div className="space-y-8">
      {/* Description & Prerequisites Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Giới thiệu môn học</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Mục tiêu & Nội dung cốt lõi</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
            {course.description || 'Chưa có mô tả chi tiết cho môn học này.'}
          </p>

          {course.prerequisite && (
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-start gap-2 text-xs">
              <span className="font-bold text-slate-500 dark:text-slate-400">Môn học tiên quyết / Tiền đề:</span>
              <span className="text-indigo-600 dark:text-indigo-300 font-semibold">{course.prerequisite}</span>
            </div>
          )}
        </div>

        {/* Quick Review Glance Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">
              <MessageSquare className="w-4 h-4" />
              <span>Đánh giá môn học</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Tổng hợp từ {stats.reviewCount} sinh viên</h3>
            
            <div className="mt-4 flex items-center gap-3">
              <span className="text-3xl font-black text-amber-500 dark:text-amber-400 font-heading">
                {stats.avgOverall !== null ? stats.avgOverall.toFixed(1) : 'N/A'}
              </span>
              <div>
                <StarRating value={stats.avgOverall} size="sm" showNumber={false} />
                <span className="text-xs text-slate-400 dark:text-slate-500 block mt-0.5 font-medium">Điểm tổng quan</span>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs border-t border-slate-100 dark:border-slate-800/80 pt-3">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Độ khó:</span>
                <span className={`font-bold ${getDifficultyColor(stats.avgDifficulty)}`}>
                  {stats.avgDifficulty !== null ? `${stats.avgDifficulty.toFixed(1)}/5` : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Khối lượng (Workload):</span>
                <span className="font-bold text-slate-800 dark:text-white">
                  {stats.avgWorkload !== null ? `${stats.avgWorkload.toFixed(1)}/5` : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          <Link
            to={`/courses/${course.id}/reviews`}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 py-2 border-t border-slate-100 dark:border-slate-800/80 pt-3 transition"
          >
            <span>Đọc {reviews.length} đánh giá chi tiết</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Feature Navigation Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Documents Card */}
        <Link
          to={`/courses/${course.id}/documents`}
          className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 group block shadow-xs hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200 dark:border-blue-500/20 group-hover:scale-110 transition">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition">
              Kho tài liệu ({documents.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Slide bài giảng, đề cương, bài tập Lab và cẩm nang tóm tắt ôn thi.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition">
            Khám phá tài liệu <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        {/* Exams Card */}
        <Link
          to={`/courses/${course.id}/exams`}
          className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 group block shadow-xs hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200 dark:border-amber-500/20 group-hover:scale-110 transition">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition">
              Đề thi quá khứ ({exams.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Đề thi giữa kỳ & cuối kỳ kèm phân tích trọng số chủ đề câu hỏi.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition">
            Xem danh sách đề <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        {/* Compare Card */}
        <Link
          to={`/courses/${course.id}/exams/compare`}
          className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 group block shadow-xs hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-200 dark:border-purple-500/20 group-hover:scale-110 transition">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition">
              So sánh đề thi
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Đặt 2–4 đề thi cạnh nhau để so sánh ma trận độ khó và dạng bài.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 dark:text-purple-400 group-hover:translate-x-1 transition">
            Bắt đầu so sánh <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        {/* Insights Card */}
        <Link
          to={`/courses/${course.id}/insights`}
          className="glass-panel glass-panel-hover p-6 rounded-2xl border border-indigo-200 dark:border-indigo-500/30 space-y-4 group block glow-indigo shadow-xs hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center border border-cyan-200 dark:border-cyan-500/20 group-hover:scale-110 transition">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition">
              Course Insights
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Biểu đồ tần suất topic, xu hướng độ khó và phân tích toàn diện.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-cyan-600 dark:text-cyan-400 group-hover:translate-x-1 transition">
            Xem phân tích môn <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>
    </div>
  );
};
