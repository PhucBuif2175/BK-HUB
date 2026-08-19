import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Course } from '../types';
import { useData } from '../context/DataContext';
import { ReviewSummary } from '../components/review/ReviewSummary';
import { ReviewCard } from '../components/review/ReviewCard';
import { RatingDistributionChart } from '../components/analytics/RatingDistributionChart';
import { MinimumDataIndicator } from '../components/analytics/MinimumDataIndicator';
import { EmptyState } from '../components/search/EmptyState';
import { calculateRatingDistribution } from '../utils/analytics';
import { MessageSquare } from 'lucide-react';

export const CourseReviews: React.FC = () => {
  const { course } = useOutletContext<{ course: Course }>();
  const { getCourseReviews, getCourseStats } = useData();

  const reviews = getCourseReviews(course.id);
  const stats = getCourseStats(course.id);

  const distribution = calculateRatingDistribution(reviews, 'overall');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
          <MessageSquare className="w-4 h-4" />
          <span>Trải nghiệm & Góc nhìn sinh viên</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          Đánh giá & Review môn {course.name} ({reviews.length})
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Các nhận xét thực tế về phương pháp giảng dạy, bài tập lớn, độ khó và kinh nghiệm ôn thi.
        </p>
      </div>

      {/* Minimum Data Warning (FR-RA-03) */}
      <MinimumDataIndicator count={reviews.length} minThreshold={3} type="review" />

      {reviews.length > 0 ? (
        <>
          {/* Review Summary (FR-REV-01, FR-REV-03) */}
          <ReviewSummary stats={stats} reviews={reviews} />

          {/* Rating Distribution (FR-RA-02) */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 max-w-xl shadow-xs">
            <RatingDistributionChart data={distribution} title="Phân bổ số sao đánh giá tổng quan" />
          </div>

          {/* Reviews List (FR-REV-02) */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
              Tất cả nhận xét chi tiết ({reviews.length})
            </h3>
            <div className="space-y-4">
              {reviews.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <EmptyState
          title="Chưa có đánh giá nào cho môn học này"
          description="Hãy là người đầu tiên chia sẻ cảm nhận và kinh nghiệm học môn này cho các khóa sau!"
          actionText="Đóng góp review qua Google Form"
          actionLink="https://forms.google.com"
          icon="sparkles"
        />
      )}
    </div>
  );
};
