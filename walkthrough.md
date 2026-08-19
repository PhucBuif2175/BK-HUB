# Walkthrough — University Academic Hub (Static MVP)

Chúng tôi đã hoàn thành hiện thực toàn diện (End-to-End) nền tảng **University Academic Hub** theo đúng yêu cầu tài liệu SRS ([static_mvp_srs_university_academic_hub.md](file:///c:/My_data/Work_spaces/253/KN2026/static_mvp_srs_university_academic_hub.md)) và bản kế hoạch ([implementation_plan.md](file:///c:/My_data/Work_spaces/253/KN2026/implementation_plan.md)).

---

## 🎯 Các tính năng đã hoàn thành

### 1. MVP 0.1 — Core Static Platform
- **Course Discovery (FR-CD-01 → FR-CD-04)**:
  - Tìm kiếm thời gian thực (Fuse.js) theo mã môn (vd: `CO3057`, `DSA`), tên môn, giảng viên, từ khóa/tags.
  - Dropdown kết quả hiển thị mã môn, tên khoa, số lượng tài liệu, đề thi, review và điểm đánh giá.
  - Duyệt môn theo Khoa/Viện đào tạo.
  - Empty state thân thiện, không bao giờ render trang trắng.
- **Course Hub (FR-CH-01 → FR-CH-03)**:
  - Header hiển thị mã môn, tên môn, khoa, số tín chỉ, môn tiên quyết, thẻ chủ đề.
  - Thẻ thống kê tổng hợp số tài liệu, đề thi, review, điểm đánh giá TB và độ khó TB tính trực tiếp từ dữ liệu tĩnh.
  - Điều hướng tab mượt mà: *Tổng quan*, *Tài liệu học tập*, *Đề thi quá khứ*, *So sánh đề thi*, *Đánh giá & Review*, *Course Insights*.
- **Kho tài liệu (FR-DOC-01 → FR-DOC-04)**:
  - Phân loại tài liệu: Slide bài giảng, Ghi chú, Bài tập, Lời giải, Đề cương, Tài liệu tham khảo.
  - Bộ lọc đa chiều theo loại tài liệu, học kỳ, giảng viên và ô tìm kiếm nội bộ.
  - Sắp xếp theo học kỳ mới nhất hoặc thứ tự bảng chữ cái A-Z.
  - Nút mở tài liệu trực tiếp kèm định dạng (PDF, DOCX, ZIP, Python, v.v.).
- **Đề thi quá khứ (FR-EX-01 → FR-EX-03)**:
  - Danh sách đề thi phân loại theo Giữa kỳ / Cuối kỳ, học kỳ, giảng viên ra đề.
  - Chi tiết đề thi: Thời lượng làm bài, số câu hỏi, hình thức sử dụng tài liệu, độ khó ước lượng.
  - Bảng phân bổ trọng số chủ đề câu hỏi (%) với thanh tiến trình trực quan.
- **Đánh giá & Review (FR-REV-01 → FR-REV-03)**:
  - Tổng hợp điểm trung bình 5 tiêu chí: *Tổng quan*, *Độ khó môn*, *Khối lượng (Workload)*, *Chất lượng tài liệu*, *Độ khó đề thi*.
  - Biểu đồ phân bổ số sao đánh giá (1–5 sao).
  - Danh sách nhận xét chi tiết của sinh viên các khóa.
  - Nút liên kết đóng góp review qua Google Form bảo mật và ẩn danh.

---

### 2. MVP 0.2 — Analytics & Comparison Layer
- **So sánh đề thi (FR-CMP-01 → FR-CMP-03)**:
  - Cho phép người dùng chọn từ 2 đến 4 đề thi cùng môn học để so sánh.
  - Bảng ma trận so sánh đối chiếu từng tiêu chí: Giảng viên, thời lượng, số câu, độ khó, tài liệu và trọng số % của từng chủ đề câu hỏi qua các năm.
  - Xử lý dữ liệu bị khuyết hiển thị `N/A`, không tự suy diễn.
- **Exam Analytics (FR-EA-01 → FR-EA-04)**:
  - Biểu đồ tần suất xuất hiện chủ đề (Topic Frequency %) dạng thanh ngang (Recharts).
  - Biểu đồ đường biến thiên độ khó đề thi qua các học kỳ (Difficulty Trend LineChart).
  - Bảng trọng số điểm trung bình của từng chủ đề câu hỏi (Average Topic Weight %).
  - Chỉ số cấu trúc đề thi trung bình (thời gian TB, số câu TB, độ khó TB).
- **Review Analytics (FR-RA-01 → FR-RA-03)**:
  - Tính toán trung bình tự động bỏ qua các trường null/undefined.
  - Cảnh báo mẫu số liệu hạn chế (Minimum Data Warning) khi số review < 3 mẫu (FR-RA-03).
- **Course Insights (FR-CI-01 → FR-CI-04)**:
  - Dashboard tổng hợp toàn diện chỉ số môn học.
  - Danh mục các chủ đề trọng tâm hay ra thi nhất (Top Important Topics).
  - Tuyên bố minh bạch dữ liệu (Data Transparency note), khẳng định 100% dữ liệu tính toán từ file JSON, không dùng AI bịa số liệu.

---

## 🛠️ Kiến trúc kỹ thuật & Cấu trúc mã nguồn

```text
university-academic-hub/
├── src/
│   ├── components/
│   │   ├── analytics/        ← TopicFrequencyChart, DifficultyTrendChart, TopicWeightChart, ...
│   │   ├── common/           ← StarRating, Badge, LoadingSpinner, ErrorBoundary
│   │   ├── course/           ← CourseCard, CourseHeader, CourseTabNav
│   │   ├── document/         ← DocumentCard, DocumentFilter
│   │   ├── exam/             ← ExamCard, ExamTopics, ExamCompare
│   │   ├── layout/           ← Header, Footer, Layout, MobileNav
│   │   ├── review/           ← ReviewCard, ReviewSummary
│   │   └── search/           ← SearchBar, SearchResults, EmptyState
│   ├── context/
│   │   └── DataContext.tsx   ← Quản lý nạp và cache static data
│   ├── hooks/
│   │   └── useSearch.ts      ← Client-side search với Fuse.js
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── CoursesPage.tsx
│   │   ├── CourseHubPage.tsx
│   │   ├── CourseOverview.tsx
│   │   ├── CourseDocuments.tsx
│   │   ├── CourseExams.tsx
│   │   ├── CourseExamCompare.tsx
│   │   ├── CourseReviews.tsx
│   │   ├── CourseInsights.tsx
│   │   └── NotFoundPage.tsx
│   ├── types/
│   │   └── index.ts          ← TypeScript interfaces theo SRS Section 6
│   ├── utils/
│   │   ├── analytics.ts      ← Thuật toán phân tích theo SRS Section 16
│   │   └── formatters.ts     ← Format tiền tệ, số, nhãn, màu sắc
│   ├── App.tsx               ← HashRouter cho GitHub Pages
│   └── index.css             ← Tailwind CSS + Glassmorphism tokens
├── public/
│   └── data/                 ← courses.json, documents.json, exams.json, reviews.json
├── scripts/
│   ├── validate-data.js      ← Script kiểm tra tính toàn vẹn dữ liệu
│   └── test-analytics.js     ← Unit tests cho các thuật toán phân tích
└── .github/
    └── workflows/
        └── deploy.yml        ← CI/CD deploy tự động lên GitHub Pages
```

---

## ✅ Kết quả Kiểm thử & Xác minh

1. **Kiểm tra tính toàn vẹn dữ liệu (`validate-data.js`)**:
   - Kiểm tra 12 courses, 21 documents, 12 exams, 15 reviews.
   - Kết quả: **PASS 100%** (Toàn bộ ID duy nhất, quan hệ khóa ngoại hợp lệ, điểm 1-5).
2. **Kiểm tra thuật toán Analytics (`test-analytics.js`)**:
   - `calculateAverage`, `calculateTopicFrequency`, `calculateAverageTopicWeight`, xử lý null/undefined, làm tròn 1 chữ số thập phân.
   - Kết quả: **PASS 100%**.
3. **Kiểm tra Build Bundle (`npm run build`)**:
   - TypeScript compilation không có lỗi (`tsc -b`).
   - Vite bundling hoàn thành thành công trong ~5 giây.
4. **Kiểm thử giao diện & luồng người dùng thực tế trong Browser**:
   - Xác nhận tất cả các trang, tìm kiếm dropdown, bộ lọc tài liệu, chọn và so sánh ma trận 2-4 đề thi, và toàn bộ biểu đồ Recharts trong Course Insights đều hoạt động mượt mà và trực quan.
