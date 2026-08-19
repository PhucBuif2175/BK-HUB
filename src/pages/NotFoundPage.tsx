import React from 'react';
import { EmptyState } from '../components/search/EmptyState';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="py-16">
      <EmptyState
        title="404 — Không tìm thấy trang"
        description="Đường dẫn bạn yêu cầu không tồn tại hoặc đã được di chuyển."
        actionText="Quay về Trang chủ"
        actionLink="/"
        icon="search"
      />
    </div>
  );
};
