import React from 'react';
import { useParams, Outlet, Navigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { CourseHeader } from '../components/course/CourseHeader';
import { CourseTabNav } from '../components/course/CourseTabNav';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/search/EmptyState';

export const CourseHubPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { getCourse, loading } = useData();

  if (loading) {
    return <LoadingSpinner message="Đang tải dữ liệu Course Hub..." />;
  }

  if (!courseId) {
    return <Navigate to="/courses" replace />;
  }

  const course = getCourse(courseId);

  if (!course) {
    return (
      <EmptyState
        title="Không tìm thấy môn học"
        description={`Môn học với mã "${courseId}" không tồn tại trong hệ thống hoặc đã bị gỡ bỏ.`}
        actionText="Quay lại danh mục môn học"
        actionLink="/courses"
        icon="search"
      />
    );
  }

  return (
    <div className="space-y-2">
      {/* Course Header (FR-CH-01, FR-CH-03) */}
      <CourseHeader course={course} />

      {/* Tab Navigation (FR-CH-02) */}
      <CourseTabNav />

      {/* Tab Content Routed Outlet */}
      <div className="pt-2">
        <Outlet context={{ course }} />
      </div>
    </div>
  );
};
