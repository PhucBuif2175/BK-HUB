# Implementation Plan — University Academic Hub (Static MVP)

**Nguồn SRS:** [static_mvp_srs_university_academic_hub.md](file:///c:/My_data/Work_spaces/253/KN2026/static_mvp_srs_university_academic_hub.md)
**Mục tiêu:** Hiện thực đầy đủ MVP 0.1 + MVP 0.2 trong một lần, deploy được lên GitHub Pages.

---

## Tổng quan kiến trúc

```text
React + TypeScript + Vite
├── Tailwind CSS + shadcn/ui (styling)
├── React Router (HashRouter cho GitHub Pages)
├── Recharts (charts cho MVP 0.2)
├── Fuse.js (client-side search)
└── Static JSON data (public/data/)
```

---

## Phase 0 — Project Setup & Foundation

### 0.1 Khởi tạo project

- Chạy `npx -y create-vite@latest ./ --template react-ts` (non-interactive).
- Cài dependencies:
  ```bash
  npm install react-router-dom fuse.js recharts
  npm install -D tailwindcss @tailwindcss/vite
  ```
- Cài shadcn/ui theo hướng dẫn chính thức (https://ui.shadcn.com/docs/installation/vite).
- Cấu hình `vite.config.ts`:
  - `base: './'` (cho GitHub Pages).

### 0.2 Cấu hình Tailwind CSS

- Cấu hình `tailwind.config.ts` với dark mode support.
- Thiết lập design tokens (colors, spacing, typography).
- Import Google Font: **Inter** (hoặc Outfit).

### 0.3 Cấu trúc thư mục

```text
src/
├── components/
│   ├── ui/                  ← shadcn/ui components
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Layout.tsx
│   │   └── MobileNav.tsx
│   ├── course/
│   │   ├── CourseCard.tsx
│   │   ├── CourseHeader.tsx
│   │   ├── CourseTabNav.tsx
│   │   └── CourseSummary.tsx
│   ├── document/
│   │   ├── DocumentCard.tsx
│   │   ├── DocumentFilter.tsx
│   │   └── DocumentList.tsx
│   ├── exam/
│   │   ├── ExamCard.tsx
│   │   ├── ExamDetail.tsx
│   │   ├── ExamTopics.tsx
│   │   ├── ExamCompare.tsx
│   │   └── ExamCompareSelector.tsx
│   ├── review/
│   │   ├── ReviewCard.tsx
│   │   ├── ReviewSummary.tsx
│   │   └── ReviewDistribution.tsx
│   ├── analytics/
│   │   ├── TopicFrequencyChart.tsx
│   │   ├── DifficultyTrendChart.tsx
│   │   ├── ExamStructureSummary.tsx
│   │   ├── TopicWeightChart.tsx
│   │   ├── RatingDistributionChart.tsx
│   │   └── MinimumDataIndicator.tsx
│   ├── search/
│   │   ├── SearchBar.tsx
│   │   ├── SearchResults.tsx
│   │   └── EmptyState.tsx
│   └── common/
│       ├── StarRating.tsx
│       ├── Badge.tsx
│       ├── LoadingSpinner.tsx
│       └── ErrorBoundary.tsx
│
├── pages/
│   ├── HomePage.tsx
│   ├── CoursesPage.tsx
│   ├── CourseHubPage.tsx       ← wrapper với tab routing
│   ├── CourseOverview.tsx
│   ├── CourseDocuments.tsx
│   ├── CourseExams.tsx
│   ├── CourseExamDetail.tsx
│   ├── CourseExamCompare.tsx
│   ├── CourseReviews.tsx
│   ├── CourseInsights.tsx
│   └── NotFoundPage.tsx
│
├── hooks/
│   ├── useCoursesData.ts
│   ├── useDocumentsData.ts
│   ├── useExamsData.ts
│   ├── useReviewsData.ts
│   ├── useSearch.ts
│   └── useCourseStats.ts
│
├── utils/
│   ├── analytics.ts           ← tất cả hàm tính toán analytics
│   ├── formatters.ts          ← format số, ngày, rating
│   └── validators.ts          ← validate JSON data
│
├── types/
│   └── index.ts               ← Course, Document, Exam, Review interfaces
│
├── App.tsx
├── main.tsx
└── index.css

public/
├── data/
│   ├── courses.json
│   ├── documents.json
│   ├── exams.json
│   └── reviews.json
└── assets/
```

---

## Phase 1 — Data Layer

### 1.1 TypeScript Interfaces (`src/types/index.ts`)

Định nghĩa chính xác theo SRS Section 6:

```typescript
interface Course {
  id: string;            // required
  code: string;          // required
  name: string;          // required
  faculty: string;       // required
  credits?: number;
  description?: string;
  prerequisite?: string;
  tags?: string[];
}

interface Document {
  id: string;            // required
  courseId: string;       // required
  title: string;         // required
  type: DocumentType;    // required
  url: string;           // required
  semester?: string;
  lecturer?: string;
  format?: string;
  description?: string;
}

type DocumentType = 'lecture' | 'note' | 'exercise' | 'solution' | 'syllabus' | 'reference' | 'other';

interface ExamTopic {
  name: string;
  weight: number;
}

interface Exam {
  id: string;            // required
  courseId: string;       // required
  semester: string;      // required
  type: 'midterm' | 'final';  // required
  durationMinutes?: number;
  questionCount?: number;
  openBook?: boolean;
  difficulty?: number;
  url?: string;
  topics?: ExamTopic[];
}

interface Review {
  id: string;            // required
  courseId: string;       // required
  overall: number;       // required, 1-5
  semester?: string;
  difficulty?: number;   // 1-5
  workload?: number;     // 1-5
  materialQuality?: number; // 1-5
  examDifficulty?: number;  // 1-5
  comment?: string;
}
```

### 1.2 Seed Data (`public/data/`)

Tạo dữ liệu mẫu cho **10–15 courses** thuộc 3–4 khoa khác nhau, mỗi course cố gắng có:
- 5+ documents
- 3+ exams (nhiều semester)
- 3+ reviews

Dữ liệu phải đa dạng để test được tất cả edge cases:
- Course có đầy đủ fields vs course chỉ có required fields.
- Exam có topics vs exam không có topics.
- Review có comment vs review không có comment.
- Course có nhiều dữ liệu vs course gần như trống (test empty state).

### 1.3 Data Fetching Hooks (`src/hooks/`)

Mỗi hook fetch JSON từ `public/data/`:

```typescript
// Pattern chung
function useCoursesData() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch('./data/courses.json')
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { courses, loading, error };
}
```

- `useCoursesData()` → tất cả courses
- `useDocumentsData(courseId?)` → documents, có thể filter theo courseId
- `useExamsData(courseId?)` → exams
- `useReviewsData(courseId?)` → reviews
- `useCourseStats(courseId)` → tổng hợp số document/exam/review, average rating, average difficulty
- `useSearch(query)` → kết quả search dùng Fuse.js

---

## Phase 2 — MVP 0.1 Core Features

### 2.1 Layout & Navigation

#### `Layout.tsx`
- Header cố định (sticky top) với logo/title, navigation links, search bar mini.
- Footer với credits, link GitHub.
- Responsive: hamburger menu trên mobile.
- Dark mode toggle (optional nhưng recommended cho aesthetics).

#### `Header.tsx`
- Logo: "University Academic Hub" hoặc tên trường.
- Nav links: Home, Courses.
- Search bar nhỏ (icon + expand on click trên mobile).

#### `MobileNav.tsx`
- Slide-out drawer cho mobile.
- Links + search.

### 2.2 Homepage (`HomePage.tsx`) — FR-CD-01 đến FR-CD-04

#### Hero Section
- Headline: slogan sản phẩm.
- Search bar lớn, nổi bật (focus chính).
- Subtle animation khi load.

#### Search (`SearchBar.tsx`, `SearchResults.tsx`)
- Dùng **Fuse.js** với keys: `code`, `name`, `faculty`, `tags`.
- Options: `threshold: 0.3`, `ignoreLocation: true`, case insensitive.
- Hiển thị dropdown results ngay khi gõ (debounce 200ms).
- Mỗi result hiển thị: code, name, faculty, số document/exam/review (FR-CD-02).

#### Empty State (`EmptyState.tsx`)
- Khi không có kết quả: "Không tìm thấy môn học phù hợp." (FR-CD-04).
- Icon minh họa + suggestion text.

#### Featured Courses Section
- Grid 3–4 course cards, lấy courses có nhiều data nhất hoặc đánh flag `featured` trong JSON.

#### Recent Exams Section
- List 5 exams gần nhất (sort theo semester descending).

#### Browse by Faculty Section (FR-CD-03)
- Grid/list các faculty.
- Click → filter courses page theo faculty.

### 2.3 Courses Listing Page (`CoursesPage.tsx`)

- Hiển thị tất cả courses, grouped by faculty.
- Filter sidebar: faculty dropdown.
- Search bar tại đầu trang.
- Course cards dạng grid responsive.

### 2.4 Course Card (`CourseCard.tsx`)

- Code + Name (title).
- Faculty badge.
- Stats row: 📄 X docs | 📝 Y exams | ⭐ Z reviews.
- Average rating nếu có.
- Hover effect: subtle elevation/glow.
- Click → navigate to Course Hub.

### 2.5 Course Hub Page (`CourseHubPage.tsx`) — FR-CH-01 đến FR-CH-03

Wrapper page chứa:

#### Course Header (`CourseHeader.tsx`) — FR-CH-01
- Code lớn + Name.
- Faculty, credits (nếu có), description (nếu có).
- Summary stats cards (FR-CH-03): documents count, exams count, reviews count, avg overall, avg difficulty.

#### Tab Navigation (`CourseTabNav.tsx`) — FR-CH-02
- Tabs: `Overview` | `Documents` | `Exams` | `Reviews` | `Insights`
- Routing: mỗi tab là nested route.
- Active tab styling.
- Responsive: horizontal scroll trên mobile.

### 2.6 Course Overview (`CourseOverview.tsx`)

- Description đầy đủ.
- Summary stats (lặp lại ngắn gọn).
- Quick links đến Documents, Exams, Reviews.
- Prerequisites nếu có.

### 2.7 Document Library (`CourseDocuments.tsx`) — FR-DOC-01 đến FR-DOC-04

#### Document List
- Card/list view cho mỗi document.
- Hiển thị: title, type badge, semester, lecturer, format icon (FR-DOC-01).

#### Document Filter (`DocumentFilter.tsx`) — FR-DOC-02
- Filter chips/dropdowns cho:
  - Type: lecture, note, exercise, solution, syllabus, reference, other.
  - Semester: dynamic từ data.
  - Lecturer: dynamic từ data.
- Nhiều filter có thể kết hợp.

#### Sort — FR-DOC-03
- Dropdown: "Mới nhất" (semester desc) | "A-Z" (title alphabetical).

#### Open Document — FR-DOC-04
- Button "Xem tài liệu" → `window.open(url, '_blank')`.
- Icon theo format (PDF, DOCX, v.v.).

#### Empty State
- Khi không có document: "Chưa có tài liệu cho môn này."

### 2.8 Past Exams (`CourseExams.tsx`) — FR-EX-01 đến FR-EX-03

#### Exam List — FR-EX-01
- Cards grouped by semester.
- Mỗi card: semester, type badge (midterm/final), lecturer.
- Click → Exam Detail.

#### Exam Detail (`CourseExamDetail.tsx`) — FR-EX-02
- Full page hoặc expandable panel.
- Hiển thị tất cả metadata: semester, type, duration, question count, open/closed book, difficulty, URL.

#### Topics Display (`ExamTopics.tsx`) — FR-EX-03
- Bar chart hoặc horizontal bars hiển thị topic + weight %.
- Ví dụ: "Fourier Transform — 30%".

#### Empty State
- "Chưa có đề thi cho môn này."

### 2.9 Reviews (`CourseReviews.tsx`) — FR-REV-01 đến FR-REV-03

#### Review Summary (`ReviewSummary.tsx`) — FR-REV-01
- Average ratings display (5 metrics): overall, difficulty, workload, materialQuality, examDifficulty.
- Star rating component cho mỗi metric.
- Tổng số reviews.

#### Review List — FR-REV-02
- Cards với: semester, 5 ratings, comment (nếu có).
- Sort: mới nhất trước.

#### Review Source — FR-REV-03
- Button "Đóng góp review" → link tới Google Form (URL configurable trong config/constants).

#### Empty State
- "Chưa có review cho môn này."

---

## Phase 3 — MVP 0.2 Analytics Features

### 3.1 Analytics Utilities (`src/utils/analytics.ts`)

Implement **tất cả** công thức tính toán (SRS Section 16):

```typescript
// FR-RA-01: Average Ratings
function calculateAverageRatings(reviews: Review[]): AverageRatings;

// FR-EA-01: Topic Frequency
function calculateTopicFrequency(exams: Exam[]): TopicFrequency[];

// FR-EA-02: Difficulty Trend
function calculateDifficultyTrend(exams: Exam[]): DifficultyTrend[];

// FR-EA-03: Exam Structure Averages
function calculateExamStructure(exams: Exam[]): ExamStructure;

// FR-EA-04: Average Topic Weight
function calculateAverageTopicWeight(exams: Exam[]): TopicWeight[];

// FR-RA-02: Rating Distribution
function calculateRatingDistribution(reviews: Review[], field: string): Distribution;

// Rounding: toFixed(1) cho tất cả kết quả (SRS 16.4)
```

Quy tắc:
- Ignore `null`/`undefined` khi tính average (SRS 16.1).
- Topic frequency = exams chứa topic / total exams (SRS 16.2).
- Topic weight chỉ tính trên exams có topic đó (SRS 16.3).
- Hiển thị tối đa 1 decimal place (SRS 16.4).

### 3.2 Past Exam Comparison (`CourseExamCompare.tsx`) — FR-CMP-01 đến FR-CMP-03

#### Exam Selector (`ExamCompareSelector.tsx`) — FR-CMP-01
- Checkboxes trên exam list, cho phép chọn 2–4 đề cùng course.
- Button "So sánh" enable khi >= 2 đề được chọn.
- Disable khi > 4.

#### Comparison Table (`ExamCompare.tsx`) — FR-CMP-02
- Table với columns = selected exams (theo semester).
- Rows: Duration, Questions, Difficulty, Open Book, mỗi topic weight.
- Responsive: horizontal scroll trên mobile.

#### Missing Data — FR-CMP-03
- Hiển thị "N/A" cho fields thiếu. Không tự suy diễn.

### 3.3 Exam Analytics (trong `CourseInsights.tsx` hoặc tab riêng)

#### Topic Frequency Chart (`TopicFrequencyChart.tsx`) — FR-EA-01
- Bar chart (horizontal) hiển thị tần suất xuất hiện của mỗi topic.
- Dùng Recharts `BarChart`.

#### Difficulty Trend (`DifficultyTrendChart.tsx`) — FR-EA-02
- Line chart: x = semester, y = difficulty.
- Chỉ render nếu có data difficulty.
- Dùng Recharts `LineChart`.

#### Exam Structure Summary (`ExamStructureSummary.tsx`) — FR-EA-03
- Cards hiển thị: avg duration, avg questions, avg difficulty.

#### Topic Weight Chart (`TopicWeightChart.tsx`) — FR-EA-04
- Bar chart hiển thị average weight per topic.

### 3.4 Review Analytics (trong `CourseReviews.tsx` hoặc `CourseInsights.tsx`)

#### Average Ratings — FR-RA-01
- Đã có trong Review Summary, nhưng bổ sung vào Insights page.

#### Rating Distribution Chart (`RatingDistributionChart.tsx`) — FR-RA-02
- Horizontal bar chart cho mỗi rating metric.
- 5 bars (1–5 star), hiển thị count hoặc percentage.
- Dùng Recharts.

#### Minimum Data Indicator (`MinimumDataIndicator.tsx`) — FR-RA-03
- Nếu reviews < 3: hiển thị warning banner "Dữ liệu review còn hạn chế."
- Vẫn hiển thị data nhưng kèm disclaimer.

### 3.5 Course Insights (`CourseInsights.tsx`) — FR-CI-01 đến FR-CI-04

Trang tổng hợp mọi analytics:

#### Insight Summary — FR-CI-01
- Dashboard cards: overall rating, difficulty, workload, exam difficulty, document count, exam count, review count.

#### Important Topics — FR-CI-02
- Top topics sorted by frequency descending.
- List hoặc badge display.

#### Exam Trend — FR-CI-03
- Difficulty trend chart (reuse `DifficultyTrendChart`).
- Frequent topics list.
- Average duration stat.

#### Data Transparency — FR-CI-04
- Footer note: "Dữ liệu được tổng hợp từ X đề thi, Y review, Z tài liệu."
- Không sử dụng AI text generation.

---

## Phase 4 — UI/UX Polish & Non-Functional Requirements

### 4.1 Responsive Design (SRS 13.3)

- Breakpoints: mobile (< 640px), tablet (640–1024px), desktop (> 1024px).
- Test flow chính trên cả 3 breakpoints.
- Touch-friendly: tap targets >= 44px.
- Tab navigation horizontal scroll trên mobile.

### 4.2 Error Handling (SRS 14.2)

- `ErrorBoundary` component wrap mỗi section.
- Nếu JSON fetch fail → hiển thị fallback UI, không crash toàn app.
- Mỗi page/component phải xử lý loading state + error state.

### 4.3 Performance (SRS 14.1)

- Lazy load routes bằng `React.lazy()` + `Suspense`.
- JSON files giữ nhỏ (chỉ metadata, file thật ở external URL).
- Optimize images nếu có.

### 4.4 Accessibility (SRS 14.4)

- Semantic HTML: `<main>`, `<nav>`, `<article>`, `<section>`, `<header>`, `<footer>`.
- Keyboard navigation: tất cả interactive elements focusable.
- Đủ contrast ratio (WCAG AA).
- Alt text cho images.
- ARIA labels cho icons-only buttons.

### 4.5 SEO (SRS 14.5)

- Mỗi page có `<title>` và `<meta description>` dynamic (dùng `react-helmet-async` hoặc tương đương).
- Meaningful URLs: `/#/courses/CO3057`.
- Single `<h1>` per page.

### 4.6 Visual Design

- Color palette: gradient-based, modern dark/light theme.
- Glassmorphism cards.
- Smooth transitions (300ms ease).
- Hover effects trên tất cả interactive elements.
- Micro-animations: fade-in khi scroll, skeleton loading.
- Typography: Inter font, proper hierarchy (h1 → h6, body, caption).

---

## Phase 5 — Data Validation & Deployment

### 5.1 Data Validation Script (`scripts/validate-data.js`)

Script Node.js kiểm tra:

- Mỗi Document/Exam/Review có `courseId` tham chiếu tới Course tồn tại (SRS 14.3).
- Required fields không thiếu (SRS Section 15).
- Rating values trong range 1–5.
- Không có duplicate IDs.
- Type values hợp lệ (document types, exam types).

Chạy bằng: `node scripts/validate-data.js`.
Exit code 0 = pass, 1 = fail.

### 5.2 GitHub Actions Deploy (`.github/workflows/deploy.yml`)

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: node scripts/validate-data.js
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
    permissions:
      pages: write
      id-token: write
```

### 5.3 Vite Config cho GitHub Pages

```typescript
// vite.config.ts
export default defineConfig({
  base: './',
  plugins: [react()],
  // ...
});
```

---

## Phase 6 — Testing & Verification

### 6.1 Unit Tests cho Analytics

Viết tests (Vitest) cho tất cả hàm trong `utils/analytics.ts`:

- `calculateAverageRatings` — với data đủ, data thiếu fields, data rỗng.
- `calculateTopicFrequency` — topics đa dạng, exams không có topics.
- `calculateDifficultyTrend` — nhiều semesters, semester thiếu difficulty.
- `calculateRatingDistribution` — full range, single value.
- `calculateAverageTopicWeight` — mixed exams.
- Verify rounding to 1 decimal place.

### 6.2 Acceptance Testing Checklist

#### MVP 0.1 (SRS Section 19)
- [ ] Website build thành công (npm run build không lỗi).
- [ ] Search tìm được course bằng code và name.
- [ ] Course Hub mở được, hiển thị header + stats.
- [ ] Documents tab hiển thị list + filter + sort.
- [ ] Document URL mở được.
- [ ] Exams tab hiển thị list.
- [ ] Exam Detail hiển thị đủ metadata + topics.
- [ ] Reviews tab hiển thị summary + list.
- [ ] Course summary tính từ static data.
- [ ] Responsive trên mobile.
- [ ] Không cần backend.

#### MVP 0.2 (SRS Section 20)
- [ ] Chọn 2–4 đề để so sánh.
- [ ] Comparison table hiển thị đúng.
- [ ] Topic frequency tính tự động.
- [ ] Difficulty trend chart hiển thị.
- [ ] Review averages tính tự động.
- [ ] Rating distribution chart hiển thị.
- [ ] Course Insights tổng hợp exam + review + document.
- [ ] Missing data hiển thị "N/A".
- [ ] Analytics không cần backend.

---

## Routing Map

```text
Route                                    Page Component
──────────────────────────────────────── ──────────────────────
/                                        HomePage
/courses                                 CoursesPage
/courses/:courseId                       CourseHubPage → CourseOverview
/courses/:courseId/documents             CourseHubPage → CourseDocuments
/courses/:courseId/exams                 CourseHubPage → CourseExams
/courses/:courseId/exams/:examId         CourseHubPage → CourseExamDetail
/courses/:courseId/exams/compare         CourseHubPage → CourseExamCompare
/courses/:courseId/reviews               CourseHubPage → CourseReviews
/courses/:courseId/insights              CourseHubPage → CourseInsights
*                                        NotFoundPage
```

Sử dụng `HashRouter` để tương thích GitHub Pages.

---

## Thứ tự hiện thực khuyến nghị

| Bước | Nội dung | Dependencies |
|------|----------|-------------|
| 1 | Project setup (Vite + React + TS + Tailwind + shadcn) | Không |
| 2 | Types + Seed Data JSON | Không |
| 3 | Data fetching hooks | Types |
| 4 | Layout (Header, Footer, MobileNav) | Setup |
| 5 | Routing (App.tsx với HashRouter) | Layout |
| 6 | HomePage + SearchBar + EmptyState | Hooks, Layout |
| 7 | CoursesPage + CourseCard | Hooks |
| 8 | CourseHubPage + CourseHeader + TabNav | Hooks |
| 9 | CourseOverview | CourseHub |
| 10 | CourseDocuments + DocumentFilter | CourseHub |
| 11 | CourseExams + ExamDetail + ExamTopics | CourseHub |
| 12 | CourseReviews + ReviewSummary | CourseHub |
| 13 | **Checkpoint: MVP 0.1 hoàn thành** | — |
| 14 | utils/analytics.ts (tất cả hàm tính toán) | Types |
| 15 | ExamCompare + ExamCompareSelector | Analytics, Exams |
| 16 | TopicFrequencyChart + DifficultyTrendChart | Analytics, Recharts |
| 17 | ExamStructureSummary + TopicWeightChart | Analytics, Recharts |
| 18 | RatingDistributionChart + MinimumDataIndicator | Analytics, Recharts |
| 19 | CourseInsights (tổng hợp tất cả analytics) | All analytics components |
| 20 | **Checkpoint: MVP 0.2 hoàn thành** | — |
| 21 | UI Polish: animations, transitions, dark mode | All |
| 22 | Error handling + ErrorBoundary | All |
| 23 | Data validation script | Data JSON |
| 24 | GitHub Actions workflow | All |
| 25 | Unit tests cho analytics | Analytics utils |
| 26 | Final review + acceptance testing | All |

---

## Lưu ý quan trọng cho Agent hiện thực

> [!IMPORTANT]
> 1. **Không hard-code course-specific logic** trong component (SRS Section 21).
> 2. **Mọi số liệu analytics phải tính từ data**, không dùng text generation (SRS FR-CI-04).
> 3. **Empty state phải có cho mọi list** — không bao giờ render trang trắng (SRS FR-CD-04).
> 4. **Rating range 1–5**, validate khi hiển thị.
> 5. **Missing data = "N/A"**, không suy diễn (SRS FR-CMP-03).
> 6. **Reviews < 3 → hiển thị warning** (SRS FR-RA-03).
> 7. **Rounding: 1 decimal place** cho tất cả metrics (SRS 16.4).
> 8. **HashRouter** cho GitHub Pages compatibility.
> 9. **base: './'** trong vite.config.ts.
> 10. **Fetch data từ `./data/*.json`** (relative path, không absolute).

> [!WARNING]
> - Không tạo backend, API, database, authentication.
> - Không tạo admin dashboard.
> - Không implement real-time features.
> - Đây là **static site** thuần túy.

> [!TIP]
> - Seed data nên đa dạng đủ để demo được tất cả features, kể cả edge cases (missing fields, empty lists).
> - Aesthetic là ưu tiên cao — website phải trông premium, không phải prototype đơn giản.
> - Dùng skeleton loading thay vì spinner đơn giản.
