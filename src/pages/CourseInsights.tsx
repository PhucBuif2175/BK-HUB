import React, { useMemo } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { Course } from '../types';
import { useData } from '../context/DataContext';
import {
  calculateTopicFrequency,
  calculateDifficultyTrend,
  calculateExamStructure,
  calculateAverageTopicWeight,
  calculateRatingDistribution,
} from '../utils/analytics';
import { TopicFrequencyChart } from '../components/analytics/TopicFrequencyChart';
import { DifficultyTrendChart } from '../components/analytics/DifficultyTrendChart';
import { TopicWeightChart } from '../components/analytics/TopicWeightChart';
import { RatingDistributionChart } from '../components/analytics/RatingDistributionChart';
import { MinimumDataIndicator } from '../components/analytics/MinimumDataIndicator';
import {
  BarChart3,
  TrendingUp,
  Sparkles,
  Award,
  Layers,
  Scale,
  Info
} from 'lucide-react';
import { getDifficultyColor } from '../utils/formatters';

export const CourseInsights: React.FC = () => {
  const { course } = useOutletContext<{ course: Course }>();
  const { getCourseDocuments, getCourseExams, getCourseReviews, getCourseStats } = useData();

  const documents = getCourseDocuments(course.id);
  const exams = getCourseExams(course.id);
  const reviews = getCourseReviews(course.id);
  const stats = getCourseStats(course.id);

  // Compute all analytics metrics purely client-side from static JSON
  const topicFrequencies = useMemo(() => calculateTopicFrequency(exams), [exams]);
  const difficultyTrends = useMemo(() => calculateDifficultyTrend(exams), [exams]);
  const examStructure = useMemo(() => calculateExamStructure(exams), [exams]);
  const topicWeights = useMemo(() => calculateAverageTopicWeight(exams), [exams]);
  const reviewDistribution = useMemo(() => calculateRatingDistribution(reviews, 'overall'), [reviews]);

  // Top important topics (FR-CI-02)
  const topTopics = topicFrequencies.slice(0, 5);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>Phân tích dữ liệu học thuật (MVP 0.2)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Course Insights — {course.name}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Tổng hợp đa chiều từ tài liệu học tập, các bộ đề thi qua các năm và đánh giá thực tế của sinh viên.
          </p>
        </div>

        <Link
          to={`/courses/${course.id}/exams/compare`}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-600/20 hover:bg-purple-600 text-purple-700 dark:text-purple-300 hover:text-white border border-purple-200 dark:border-purple-500/30 text-xs sm:text-sm font-bold transition shadow-xs"
        >
          <Scale className="w-4 h-4" />
          <span>So sánh chi tiết 2–4 đề</span>
        </Link>
      </div>

      {/* Warnings if sample data is small */}
      <MinimumDataIndicator count={reviews.length} minThreshold={3} type="review" />

      {/* Section 1: FR-CI-01 Insight Summary Dashboard */}
      <section className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 space-y-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs sm:text-sm">
              Chỉ số tổng hợp (Insight Summary)
            </h3>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">
            Dữ liệu tổng hợp từ {documents.length} tài liệu, {exams.length} đề thi & {reviews.length} review
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-center shadow-2xs">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold block">Điểm chung</span>
            <span className="text-2xl font-black text-amber-500 dark:text-amber-400 block mt-1">
              {stats.avgOverall !== null ? stats.avgOverall.toFixed(1) : 'N/A'}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">trên 5.0</span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-center shadow-2xs">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold block">Độ khó môn</span>
            <span className={`text-2xl font-black block mt-1 ${getDifficultyColor(stats.avgDifficulty)}`}>
              {stats.avgDifficulty !== null ? stats.avgDifficulty.toFixed(1) : 'N/A'}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">đánh giá sinh viên</span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-center shadow-2xs">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold block">Khối lượng (Workload)</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white block mt-1">
              {stats.avgWorkload !== null ? stats.avgWorkload.toFixed(1) : 'N/A'}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">BTL & bài tập</span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-center shadow-2xs">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold block">Độ khó đề thi</span>
            <span className={`text-2xl font-black block mt-1 ${getDifficultyColor(stats.avgExamDifficulty)}`}>
              {stats.avgExamDifficulty !== null ? stats.avgExamDifficulty.toFixed(1) : 'N/A'}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">tính phân loại</span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-center shadow-2xs">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold block">Thời gian thi TB</span>
            <span className="text-2xl font-black text-cyan-600 dark:text-cyan-400 block mt-1">
              {examStructure.avgDuration !== null ? `${examStructure.avgDuration}'` : 'N/A'}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">phút</span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-center shadow-2xs">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold block">Số câu hỏi TB</span>
            <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 block mt-1">
              {examStructure.avgQuestions !== null ? examStructure.avgQuestions : 'N/A'}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">câu / đề</span>
          </div>
        </div>
      </section>

      {/* Section 2: FR-CI-02 Important Topics */}
      <section className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500 dark:text-amber-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs sm:text-sm">
            Các chủ đề trọng tâm hay xuất hiện nhất (Top Important Topics)
          </h3>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Các dạng bài và chủ đề có tần suất xuất hiện cao nhất trong ngân hàng đề thi các năm trước.
        </p>

        {topTopics.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
            {topTopics.map((topic, index) => (
              <div
                key={topic.name}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 group hover:border-indigo-500/50 transition shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 flex items-center justify-center font-bold text-xs border border-indigo-200 dark:border-indigo-500/20">
                    #{index + 1}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition">
                      {topic.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 font-medium">
                      Xuất hiện ở {topic.count}/{topic.totalExams} đề thi
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-black text-amber-600 dark:text-amber-400 shrink-0">
                  {topic.frequency}%
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400 dark:text-slate-500 italic">
            Chưa có thông tin phân loại topic trong các đề thi.
          </p>
        )}
      </section>

      {/* Section 3: FR-CI-03 Exam Analytics Deep-Dive (Charts) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Topic Frequency Chart */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Tần suất xuất hiện chủ đề (%)</span>
            </h3>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">FR-EA-01</span>
          </div>
          <TopicFrequencyChart data={topicFrequencies} />
        </div>

        {/* Difficulty Trend Chart */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Biến thiên độ khó qua các học kỳ</span>
            </h3>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">FR-EA-02</span>
          </div>
          <DifficultyTrendChart data={difficultyTrends} />
        </div>

        {/* Topic Average Weights */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Trọng số điểm trung bình mỗi chủ đề (%)</span>
            </h3>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">FR-EA-04</span>
          </div>
          <TopicWeightChart data={topicWeights} />
        </div>

        {/* Rating Distribution */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Phân bổ đánh giá sao từ sinh viên</span>
            </h3>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">FR-RA-02</span>
          </div>
          <RatingDistributionChart data={reviewDistribution} />
        </div>
      </section>

      {/* Section 4: FR-CI-04 Data Transparency Note */}
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-start gap-4 text-xs text-slate-600 dark:text-slate-400 shadow-2xs">
        <Info className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-slate-900 dark:text-slate-200">Tính minh bạch dữ liệu (Data Transparency — FR-CI-04)</p>
          <p className="leading-relaxed">
            Tất cả các số liệu, biểu đồ và insight trên trang này được tính toán trực tiếp từ các file dữ liệu tĩnh{' '}
            <code className="text-indigo-600 dark:text-indigo-300 font-mono font-bold">courses.json</code>,{' '}
            <code className="text-indigo-600 dark:text-indigo-300 font-mono font-bold">documents.json</code>,{' '}
            <code className="text-indigo-600 dark:text-indigo-300 font-mono font-bold">exams.json</code>, và{' '}
            <code className="text-indigo-600 dark:text-indigo-300 font-mono font-bold">reviews.json</code>. Hệ thống không sử dụng AI text generation tự bịa số liệu.
          </p>
        </div>
      </div>
    </div>
  );
};
