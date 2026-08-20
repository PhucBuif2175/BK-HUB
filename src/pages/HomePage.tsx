import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { SearchBar } from '../components/search/SearchBar';
import { CourseCard } from '../components/course/CourseCard';
import { SkeletonCard } from '../components/common/LoadingSpinner';
import {
  Sparkles,
  GraduationCap,
  Compass,
  ArrowRight,
  TrendingUp,
  ChevronRight,
  Cpu,
  FlaskConical,
  Factory,
  Zap,
  BookOpen,
} from 'lucide-react';
import { formatExamType } from '../utils/formatters';

export const HomePage: React.FC = () => {
  const { courses, exams, documents, reviews, loading, faculties } = useData();

  // Featured courses (flagged featured or first 4)
  const featuredCourses = courses.filter((c) => c.featured).slice(0, 4);
  const displayFeatured = featuredCourses.length > 0 ? featuredCourses : courses.slice(0, 4);

  // Recent Exams (last 4 exams)
  const recentExams = [...exams]
    .sort((a, b) => b.semester.localeCompare(a.semester, undefined, { numeric: true }))
    .slice(0, 4);

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Hero Section */}
      <section className="relative pt-6 sm:pt-12 pb-8 text-center space-y-8 max-w-4xl mx-auto">
        {/* Glow effect background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-cyan-500/10 dark:from-indigo-600/20 dark:via-purple-600/10 dark:to-cyan-500/20 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
          <span>Nền tảng tra cứu học tập sinh viên Đại học</span>
        </div>

        {/* Main Headline */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
            Mọi thứ về môn học,{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
              ở một nơi duy nhất.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Tra cứu tài liệu chính thống, tham khảo và so sánh đề thi các năm trước, xem review thực tế và phân tích xu hướng ra đề thi.
          </p>
        </div>

        {/* Large Prominent Search (FR-CD-01) */}
        <div className="max-w-2xl mx-auto pt-2">
          <SearchBar
            size="large"
            placeholder="Tìm theo mã môn (vd: CO3057, DSA), tên môn học, hoặc chủ đề..."
          />
          <div className="flex items-center justify-center gap-2 mt-3 text-xs text-slate-500 flex-wrap">
            <span className="font-medium">Gợi ý tìm kiếm nhanh:</span>
            {[
              { label: 'MT1003 - Giải tích 1', to: '/courses/MT1003' },
              { label: 'MT1005 - Giải tích 2', to: '/courses/MT1005' },
              { label: 'MT1007 - Đại số tuyến tính', to: '/courses/MT1007' },
              { label: 'MT2013 - Xác suất thống kê', to: '/courses/MT2013' },
              { label: 'CO2003 - DSA', to: '/courses/CO2003' },
              { label: 'CO3057 - Xử lý ảnh', to: '/courses/CO3057' },
              { label: 'CO2017 - Hệ điều hành', to: '/courses/CO2017' },
              { label: 'CO3109 - AI', to: '/courses/CO3109' },
            ].map((tag) => (
              <Link
                key={tag.label}
                to={tag.to}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900/80 hover:bg-indigo-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition border border-slate-200 dark:border-slate-800 font-medium text-[11px]"
              >
                {tag.label}
              </Link>
            ))}
          </div>
        </div>

        {/* High-level Platform Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 max-w-3xl mx-auto">
          <div className="p-4 rounded-2xl glass-panel border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white block">{courses.length}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5 block">Môn học chọn lọc</span>
          </div>
          <div className="p-4 rounded-2xl glass-panel border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
            <span className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 block">{documents.length}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5 block">Tài liệu & Bài giảng</span>
          </div>
          <div className="p-4 rounded-2xl glass-panel border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 block">{exams.length}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5 block">Đề thi quá khứ</span>
          </div>
          <div className="p-4 rounded-2xl glass-panel border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 block">{reviews.length}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5 block">Review từ sinh viên</span>
          </div>
        </div>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link
            to="/courses"
            id="hero-explore-btn"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all duration-200 active:scale-[0.98]"
          >
            <GraduationCap className="w-4 h-4" />
            Khám phá tất cả môn học
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/upload"
            id="hero-contribute-btn"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm transition-all duration-200 active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Đóng góp tài liệu
          </Link>
        </div>
      </section>


      {/* Featured Courses Section (13.1) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Môn học tiêu biểu</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Môn học được quan tâm nhiều nhất</h2>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition"
          >
            <span>Xem tất cả {courses.length} môn học</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          ) : (
            displayFeatured.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))
          )}
        </div>
      </section>

      {/* Recent Exams & Exam Analysis Preview Section (13.1) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
        {/* Recent Exams List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
                <GraduationCap className="w-4 h-4" />
                <span>Đề thi mới cập nhật</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Đề thi các học kỳ gần đây</h2>
            </div>
          </div>

          <div className="space-y-3">
            {recentExams.map((exam) => {
              const course = courses.find((c) => c.id === exam.courseId);
              return (
                <Link
                  key={exam.id}
                  to={`/courses/${exam.courseId}/exams`}
                  className="p-4 rounded-2xl glass-panel glass-panel-hover border border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-4 block group shadow-2xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-mono font-bold text-xs shrink-0 border border-amber-200 dark:border-amber-500/20">
                      {exam.semester}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-300">
                          {course ? course.code : exam.courseId}
                        </span>
                        <span className="text-xs px-2 py-0.2 rounded bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 font-medium">
                          {formatExamType(exam.type)}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition truncate mt-0.5">
                        {course ? course.name : exam.id}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-400 shrink-0">
                    {exam.topics && (
                      <span className="hidden sm:inline-block text-slate-500 dark:text-slate-400 font-medium">
                        {exam.topics.length} chủ đề phân tích
                      </span>
                    )}
                    <ChevronRight className="w-5 h-5 text-slate-400 dark:text-slate-600 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-1 transition" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Feature Highlight Callout: Past Exam Comparison & Insights */}
        <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-indigo-200 dark:border-indigo-500/30 relative overflow-hidden space-y-5 glow-indigo shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/25">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
              Tính năng MVP 0.2
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
              So sánh đề thi & Phân tích xu hướng ra đề
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Chọn từ 2 đến 4 đề thi của cùng một môn để xem bảng ma trận so sánh trực quan và phân bổ trọng số % xuất hiện của từng chủ đề qua các năm.
            </p>
          </div>

          <Link
            to="/courses/CO3057/insights"
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold transition shadow-md shadow-indigo-600/25 active:scale-95"
          >
            <span>Trải nghiệm Demo Insights môn CO3057</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Browse Faculty Section (FR-CD-03, 13.1) */}
      <section className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <Compass className="w-4 h-4" />
            <span>Khoa / Viện đào tạo</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Khám phá môn học theo Khoa</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {faculties.map((faculty) => {
            const facultyCourses = courses.filter((c) => c.faculty === faculty);
            const facultyMeta: Record<string, { icon: React.ReactNode; from: string; to: string; badge: string }> = {
              'Khoa Khoa học và Kỹ thuật Máy tính': { icon: <Cpu className="w-5 h-5" />, from: 'from-indigo-500', to: 'to-violet-600', badge: 'KHMT' },
              'Khoa Khoa học Ứng dụng': { icon: <FlaskConical className="w-5 h-5" />, from: 'from-cyan-500', to: 'to-blue-600', badge: 'KHUD' },
              'Khoa Quản lý Công nghiệp': { icon: <Factory className="w-5 h-5" />, from: 'from-emerald-500', to: 'to-teal-600', badge: 'QLCN' },
              'Khoa Điện - Điện tử': { icon: <Zap className="w-5 h-5" />, from: 'from-amber-500', to: 'to-orange-600', badge: 'ĐĐT' },
            };
            const meta = facultyMeta[faculty] ?? { icon: <BookOpen className="w-5 h-5" />, from: 'from-slate-500', to: 'to-slate-600', badge: '...' };
            return (
              <Link
                key={faculty}
                to={`/courses?faculty=${encodeURIComponent(faculty)}`}
                className="p-5 rounded-2xl glass-panel glass-panel-hover border border-slate-200/80 dark:border-slate-800/80 flex items-center gap-4 group shadow-2xs"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${meta.from} ${meta.to} flex items-center justify-center text-white shadow-md shrink-0`}>
                  {meta.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition leading-snug">
                    {faculty}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {facultyCourses.length} môn học
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold bg-gradient-to-r ${meta.from} ${meta.to} text-white`}>
                      {meta.badge}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-600 group-hover:text-indigo-600 dark:group-hover:text-cyan-300 group-hover:translate-x-1 transition shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
