import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Course } from '../types';
import { useData } from '../context/DataContext';
import { ReviewSummary } from '../components/review/ReviewSummary';
import { ReviewCard } from '../components/review/ReviewCard';
import { ReviewModal } from '../components/review/ReviewModal';
import { RatingDistributionChart } from '../components/analytics/RatingDistributionChart';
import { MinimumDataIndicator } from '../components/analytics/MinimumDataIndicator';
import { EmptyState } from '../components/search/EmptyState';
import { calculateRatingDistribution } from '../utils/analytics';
import { MessageSquare, PenLine } from 'lucide-react';

export const CourseReviews: React.FC = () => {
  const { course } = useOutletContext<{ course: Course }>();
  const { getCourseReviews, getCourseStats } = useData();

  const reviews = getCourseReviews(course.id);
  const stats = getCourseStats(course.id);

  const distribution = calculateRatingDistribution(reviews, 'overall');

  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* Review Modal */}
      <ReviewModal
        course={course}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />

      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
              <MessageSquare className="w-4 h-4" />
              <span>Trải nghiệm &amp; Góc nhìn sinh viên</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Đánh giá &amp; Review môn {course.name} ({reviews.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Các nhận xét thực tế về phương pháp giảng dạy, bài tập lớn, độ khó và kinh nghiệm ôn thi.
            </p>
          </div>

          {/* Write review button — always visible */}
          <button
            type="button"
            id="write-review-btn"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shrink-0
              bg-gradient-to-r from-amber-500 to-orange-500
              hover:from-amber-600 hover:to-orange-600
              text-white shadow-md shadow-amber-500/20
              transition-all active:scale-[0.98]"
          >
            <PenLine className="w-4 h-4" />
            Viết review
          </button>
        </div>

        {/* Minimum Data Warning (FR-RA-03) */}
        <MinimumDataIndicator count={reviews.length} minThreshold={3} type="review" />

        {reviews.length > 0 ? (
          <>
            {/* Review Summary (FR-REV-01, FR-REV-03) */}
            <ReviewSummary stats={stats} reviews={reviews} onContributeClick={() => setModalOpen(true)} />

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
          /* Empty state — custom action to open modal */
          <div className="glass-panel rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto">
              <MessageSquare className="w-8 h-8 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                Chưa có đánh giá nào cho môn học này
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                Hãy là người đầu tiên chia sẻ cảm nhận và kinh nghiệm học môn này cho các khóa sau!
              </p>
            </div>
            <button
              type="button"
              id="write-first-review-btn"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold
                bg-gradient-to-r from-amber-500 to-orange-500
                hover:from-amber-600 hover:to-orange-600
                text-white shadow-md shadow-amber-500/20
                transition-all active:scale-[0.98]"
            >
              <PenLine className="w-4 h-4" />
              Viết review đầu tiên
            </button>
          </div>
        )}
      </div>
    </>
  );
};
