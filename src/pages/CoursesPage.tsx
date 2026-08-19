import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { CourseCard } from '../components/course/CourseCard';
import { SearchBar } from '../components/search/SearchBar';
import { EmptyState } from '../components/search/EmptyState';
import { SkeletonCard } from '../components/common/LoadingSpinner';
import { useSearch } from '../hooks/useSearch';
import { Compass, Filter, RefreshCw } from 'lucide-react';

export const CoursesPage: React.FC = () => {
  const { courses, faculties, loading } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const facultyParam = searchParams.get('faculty') || '';
  const [selectedFaculty, setSelectedFaculty] = useState(facultyParam);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (facultyParam !== selectedFaculty) {
      setSelectedFaculty(facultyParam);
    }
  }, [facultyParam]);

  const handleFacultyChange = (fac: string) => {
    setSelectedFaculty(fac);
    if (fac) {
      setSearchParams({ faculty: fac });
    } else {
      setSearchParams({});
    }
  };

  // Filter courses by faculty
  const facultyFiltered = selectedFaculty
    ? courses.filter((c) => c.faculty === selectedFaculty)
    : courses;

  // Search filter
  const searchResults = useSearch(facultyFiltered, searchQuery);
  const displayedCourses = searchQuery.trim() ? searchResults : facultyFiltered;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
          <Compass className="w-4 h-4" />
          <span>Danh mục học phần</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Tất cả môn học ({courses.length})
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Tìm kiếm môn học theo mã môn, tên môn, giảng viên hoặc lọc theo từng Khoa / Viện đào tạo.
        </p>
      </div>

      {/* Filter and Search Bar controls */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-4 shadow-2xs">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <SearchBar
              placeholder="Lọc môn học (vd: CO3057, Cấu trúc dữ liệu, Giải tích)..."
              onSearchSubmit={(q) => setSearchQuery(q)}
            />
          </div>

          {/* Faculty select dropdown (FR-CD-03) */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500 shrink-0" />
            <span className="text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap font-medium">Khoa:</span>
            <select
              value={selectedFaculty}
              onChange={(e) => handleFacultyChange(e.target.value)}
              className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500 cursor-pointer max-w-xs truncate"
            >
              <option value="">Tất cả các Khoa ({faculties.length})</option>
              {faculties.map((fac) => (
                <option key={fac} value={fac}>
                  {fac}
                </option>
              ))}
            </select>

            {selectedFaculty && (
              <button
                type="button"
                onClick={() => handleFacultyChange('')}
                className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-2 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800"
                title="Xóa lọc khoa"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Quick faculty tags */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
          <button
            onClick={() => handleFacultyChange('')}
            className={`text-xs px-3 py-1 rounded-lg transition font-semibold whitespace-nowrap ${
              !selectedFaculty
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Tất cả
          </button>
          {faculties.map((fac) => (
            <button
              key={fac}
              onClick={() => handleFacultyChange(fac)}
              className={`text-xs px-3 py-1 rounded-lg transition font-semibold whitespace-nowrap ${
                selectedFaculty === fac
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {fac}
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid / Empty State (FR-CD-04) */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : displayedCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Không tìm thấy môn học phù hợp"
          description={`Không có môn học nào khớp với bộ lọc "${selectedFaculty || searchQuery}". Bạn có thể thử từ khóa khác hoặc đặt lại bộ lọc.`}
          actionText="Xem tất cả môn học"
          actionLink="/courses"
          icon="search"
        />
      )}
    </div>
  );
};
