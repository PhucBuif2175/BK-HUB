# University Academic Hub (Static MVP)

> **Nền tảng thông tin học thuật dành cho sinh viên đại học** — Tra cứu tài liệu theo môn, xem và so sánh đề thi các học kỳ trước, xem review thực tế và phân tích xu hướng ra đề thi.

[![Deploy to GitHub Pages](https://github.com/your-username/university-academic-hub/actions/workflows/deploy.yml/badge.svg)](https://github.com/your-username/university-academic-hub/actions/workflows/deploy.yml)

---

## 📖 Mục lục

- [Giới thiệu](#-giới-thiệu)
- [Tính năng chính](#-tính-năng-chính)
- [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
- [Cài đặt & Hướng dẫn chạy](#-cài-đặt--hướng-dẫn-chạy)
- [Kiểm tra dữ liệu & Unit Tests](#-kiểm-tra-dữ-liệu--unit-tests)
- [Cấu trúc thư mục](#-cấu-trúc-thư-mục)
- [Cập nhật dữ liệu mới](#-cập-nhật-dữ-liệu-mới)
- [Triển khai lên GitHub Pages](#-triển-khai-lên-github-pages)

---

## 🎯 Giới thiệu

University Academic Hub là một website tĩnh (Static Web Application) tối ưu hóa cho tốc độ, chi phí vận hành bằng 0, không cần backend database phức tạp, dễ dàng bảo trì và cập nhật dữ liệu thông qua Git và GitHub Pages.

---

## ✨ Tính năng chính

### 1. MVP 0.1 — Core Static Platform
- **Course Discovery**: Tìm kiếm môn học tức thời (Client-side Search với Fuse.js) theo mã môn (`CO3057`, `DSA`), tên môn, giảng viên hoặc lọc theo Khoa / Viện.
- **Course Hub**: Trang tổng quan từng môn học với các thẻ thống kê tổng số tài liệu, đề thi, review, độ khó trung bình.
- **Kho tài liệu (Document Library)**: Phân loại slide bài giảng, bài tập, lời giải, ghi chú; lọc đa chiều theo loại tài liệu, học kỳ, giảng viên và mở file trực tiếp.
- **Đề thi quá khứ (Past Exams)**: Ngân hàng đề thi giữa kỳ & cuối kỳ, thông tin thời lượng, số câu, hình thức tài liệu và phân bổ % trọng số các chủ đề.
- **Đánh giá & Review**: Điểm đánh giá trung bình 5 tiêu chí (*Tổng quan, Độ khó, Khối lượng, Tài liệu, Đề thi*), nhận xét sinh viên và liên kết Google Form đóng góp review.

### 2. MVP 0.2 — Analytics & Comparison Layer
- **So sánh đề thi (Past Exam Comparison)**: Cho phép chọn từ 2 đến 4 đề thi cùng môn học để xem bảng ma trận so sánh đối chiếu thời lượng, độ khó, và trọng số % từng chủ đề qua các năm (hỗ trợ xử lý `N/A`).
- **Exam Analytics & Course Insights**:
  - Biểu đồ tần suất xuất hiện chủ đề (Topic Frequency %) dạng thanh ngang (Recharts).
  - Biểu đồ đường biến thiên độ khó đề thi theo học kỳ (Difficulty Trend LineChart).
  - Bảng trọng số trung bình từng chủ đề (Average Topic Weight %).
  - Biểu đồ phân bổ số sao đánh giá (Rating Distribution 1–5 sao).
- **Tính minh bạch dữ liệu**: Cảnh báo số lượng mẫu hạn chế khi review < 3 mẫu (Minimum Data Warning) và công bố nguồn số liệu tính toán thuần từ static JSON.
- **Giao diện linh hoạt (Light & Dark Theme)**: Thiết kế hiện đại, hỗ trợ chuyển đổi nhanh giữa giao diện Sáng và Tối.

---

## 🛠 Công nghệ sử dụng

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Glassmorphism design tokens
- **Icons**: Lucide React
- **Định tuyến**: React Router v7 (`HashRouter` tối ưu cho GitHub Pages)
- **Tìm kiếm**: Fuse.js (Fuzzy search client-side)
- **Biểu đồ**: Recharts
- **Hosting**: GitHub Pages (triển khai tự động qua GitHub Actions)

---

## 🚀 Cài đặt & Hướng dẫn chạy

### Yêu cầu môi trường
- **Node.js**: Phiên bản 18 trở lên (khuyến nghị Node.js 20 LTS)
- **NPM**: Phiên bản 9 trở lên

### 1. Cài đặt thư viện dependencies

```bash
npm install
```

### 2. Chạy môi trường phát triển (Local Development)

```bash
npm run dev
```

Sau khi chạy lệnh, truy cập trình duyệt tại địa chỉ:
```
http://localhost:5173/
```

### 3. Build mã nguồn cho môi trường Production

```bash
npm run build
```

Bundle tĩnh sẽ được tạo ra tại thư mục `dist/`.

### 4. Chạy thử bản build production trên máy cục bộ

```bash
npm run preview
```

---

## 🧪 Kiểm tra dữ liệu & Unit Tests

### 1. Kiểm tra tính hợp lệ của dữ liệu tĩnh (Data Validation)
Kiểm tra các ràng buộc dữ liệu trong `public/data/` (khóa ngoại `courseId`, trường bắt buộc, điểm 1-5, không trùng lặp ID):

```bash
npm run validate
# Hoặc: node scripts/validate-data.js
```

### 2. Chạy Unit Tests thuật toán Analytics
Kiểm tra các hàm tính trung bình, tần suất chủ đề, trọng số điểm, làm tròn:

```bash
npm test
# Hoặc: node scripts/test-analytics.js
```

---

## 📂 Cấu trúc thư mục

```text
KN2026/
├── .github/workflows/
│   └── deploy.yml            # CI/CD tự động deploy lên GitHub Pages
├── public/
│   └── data/                 # Dữ liệu tĩnh JSON
│       ├── courses.json      # Danh sách môn học
│       ├── documents.json    # Kho tài liệu & bài giảng
│       ├── exams.json        # Ngân hàng đề thi cũ & topics
│       └── reviews.json      # Đánh giá từ sinh viên
├── scripts/
│   ├── validate-data.js      # Script kiểm tra tính toàn vẹn dữ liệu
│   └── test-analytics.js     # Unit tests cho các thuật toán phân tích
├── src/
│   ├── components/
│   │   ├── analytics/        # Các biểu đồ & thống kê (Recharts)
│   │   ├── common/           # StarRating, Badge, Spinner, ErrorBoundary
│   │   ├── course/           # CourseCard, CourseHeader, CourseTabNav
│   │   ├── document/         # DocumentCard, DocumentFilter
│   │   ├── exam/             # ExamCard, ExamTopics, ExamCompare
│   │   ├── layout/           # Header, Footer, Layout (hỗ trợ Light/Dark)
│   │   ├── review/           # ReviewCard, ReviewSummary
│   │   └── search/           # SearchBar, SearchResults, EmptyState
│   ├── context/
│   │   ├── DataContext.tsx   # Cache và phân phối static data
│   │   └── ThemeContext.tsx  # Quản lý Light / Dark theme
│   ├── hooks/
│   │   └── useSearch.ts      # Hook tìm kiếm môn học với Fuse.js
│   ├── pages/
│   │   ├── HomePage.tsx      # Trang chủ
│   │   ├── CoursesPage.tsx   # Danh mục tất cả môn học
│   │   ├── CourseHubPage.tsx # Course Hub wrapper
│   │   ├── CourseOverview.tsx# Tab tổng quan
│   │   ├── CourseDocuments.tsx# Tab tài liệu
│   │   ├── CourseExams.tsx   # Tab đề thi
│   │   ├── CourseExamCompare.tsx # Tab so sánh 2-4 đề thi
│   │   ├── CourseReviews.tsx # Tab đánh giá sinh viên
│   │   ├── CourseInsights.tsx# Tab phân tích biểu đồ
│   │   └── NotFoundPage.tsx  # Trang 404
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces
│   ├── utils/
│   │   ├── analytics.ts      # Thuật toán tính toán chỉ số
│   │   └── formatters.ts     # Helpers định dạng hiển thị
│   ├── App.tsx               # Cấu hình routing
│   ├── index.css             # CSS tokens & Glassmorphism
│   └── main.tsx              # Entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts            # Cấu hình base path & alias
```

---

## 📝 Cập nhật dữ liệu mới

Để bổ sung thêm môn học, tài liệu hoặc đề thi mới:

1. Chỉnh sửa các file tương ứng trong `public/data/`:
   - `courses.json`: Thêm thông tin môn học mới.
   - `documents.json`: Thêm liên kết tài liệu (Google Drive, Cloudflare R2, v.v.).
   - `exams.json`: Thêm đề thi kèm danh sách `topics` và `weight` (%).
   - `reviews.json`: Thêm đánh giá từ sinh viên qua Google Form đã duyệt.
2. Chạy kiểm tra dữ liệu:
   ```bash
   npm run validate
   ```
3. Commit và đẩy lên GitHub (`git push`), GitHub Actions sẽ tự động kiểm tra và cập nhật website.

---

## 🌐 Triển khai lên GitHub Pages

Dự án đã được cấu hình sẵn GitHub Actions trong [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

1. Đẩy mã nguồn lên repository GitHub của bạn trên nhánh `main` hoặc `master`.
2. Vào **Settings** của repository trên GitHub -> mục **Pages**.
3. Tại phần **Build and deployment** -> **Source**, chọn **GitHub Actions**.
4. Mỗi khi có commit mới được push, workflow sẽ tự động chạy validation, build và deploy website.

---

## 📄 Bản quyền & Đóng góp

Dự án được xây dựng vì cộng đồng học tập của sinh viên đại học. Mọi đóng góp và phản hồi vui lòng gửi pull request hoặc tạo issue trên GitHub!
