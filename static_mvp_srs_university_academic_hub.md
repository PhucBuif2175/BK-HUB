# Static MVP Software Requirements Specification (SRS)

## University Academic Hub — MVP 0.1 → MVP 0.2

**Document version:** 1.0  
**Product stage:** Static MVP  
**Target scope:** Một trường đại học  
**Hosting target:** GitHub Pages  
**Frontend target:** React + Vite  
**Data source:** Static JSON / Markdown / external file URLs  

---

# 1. Introduction

## 1.1 Purpose

Tài liệu này mô tả yêu cầu phần mềm cho **University Academic Hub**, một website tĩnh dành cho sinh viên trong một trường đại học.

Mục tiêu của MVP là kiểm chứng nhanh nhu cầu thực tế của sinh viên đối với ba nhóm giá trị:

1. Tìm tài liệu học tập theo từng môn.
2. Tra cứu và so sánh đề thi các học kỳ trước.
3. Xem review và insight tổng hợp về môn học.

Phiên bản này ưu tiên:

- triển khai nhanh;
- chi phí vận hành gần như bằng 0;
- host bằng GitHub Pages;
- không cần backend;
- không cần database;
- không cần authentication;
- dễ cập nhật dữ liệu bằng Git.

---

## 1.2 Product Vision

> Một nơi duy nhất để sinh viên biết một môn học có tài liệu gì, các năm trước thi như thế nào, sinh viên khóa trước đánh giá ra sao và xu hướng đề thi thay đổi thế nào.

---

## 1.3 Product Positioning

Sản phẩm không phải:

- LMS;
- mạng xã hội sinh viên;
- AI Tutor;
- diễn đàn;
- hệ thống quản lý học tập;
- kho file không có cấu trúc.

Sản phẩm được định vị là:

> **Academic Information Hub theo từng môn học.**

---

# 2. Scope

## 2.1 MVP 0.1 — Core Static Platform

Bao gồm:

1. Course Discovery
2. Course Hub
3. Document Library
4. Past Exams
5. Reviews & Ratings

MVP 0.1 phải hỗ trợ flow:

> **Tìm môn → mở Course Hub → xem tài liệu → xem đề cũ → xem review.**

---

## 2.2 MVP 0.2 — Analytics Layer

Bao gồm toàn bộ MVP 0.1 và bổ sung:

1. Past Exam Comparison
2. Exam Analytics
3. Review Analytics
4. Course Insights

MVP 0.2 phải hỗ trợ flow:

> **Chọn nhiều đề → so sánh → xem xu hướng → xem insight tổng hợp của môn.**

---

## 2.3 Out of Scope

Không triển khai đến hết MVP 0.2:

- Authentication
- User account
- Direct file upload
- Direct review submission
- Backend API
- Database
- Admin dashboard
- Realtime features
- AI Tutor
- AI Quiz
- Personalized learning
- Notification
- Chat
- Forum
- Marketplace
- Payment
- Recommendation engine
- Native mobile app

---

# 3. Technical Constraints

## 3.1 Hosting

Website phải có thể deploy hoàn toàn bằng:

```text
GitHub Repository
        ↓
GitHub Actions
        ↓
GitHub Pages
```

Không yêu cầu server riêng.

---

## 3.2 Frontend Stack

Khuyến nghị:

```text
React
Vite
TypeScript
React Router
Static JSON
Markdown
```

Optional:

```text
Tailwind CSS
shadcn/ui
Recharts
Fuse.js
```

---

## 3.3 Data Architecture

```text
public/
├── data/
│   ├── courses.json
│   ├── documents.json
│   ├── exams.json
│   ├── reviews.json
│   └── topics.json
│
└── assets/
```

Tài liệu lớn nên sử dụng external URL.

Ví dụ:

```text
Google Drive
Cloudflare R2
Supabase Storage
OneDrive
```

Frontend chỉ lưu metadata + URL.

---

# 4. Information Architecture

```text
Home
 │
 ├── Search
 │
 └── Browse Faculty
       │
       ▼
    Course Hub
       │
       ├── Overview
       ├── Documents
       ├── Exams
       ├── Reviews
       └── Insights
```

---

# 5. Primary User Flow

```text
Landing Page
     │
     ▼
Search Course
     │
     ▼
Course Hub
     │
     ├──────── Documents
     │
     ├──────── Past Exams
     │             │
     │             ├── Exam Detail
     │             ├── Compare
     │             └── Analytics
     │
     ├──────── Reviews
     │             │
     │             └── Review Analytics
     │
     └──────── Course Insights
```

---

# 6. Data Model

# 6.1 Course

```json
{
  "id": "CO3057",
  "code": "CO3057",
  "name": "Digital Image Processing",
  "faculty": "Computer Science and Engineering",
  "credits": 3,
  "description": "..."
}
```

Required fields:

- id
- code
- name
- faculty

Optional:

- credits
- description
- prerequisite
- tags

---

# 6.2 Document

```json
{
  "id": "doc_co3057_001",
  "courseId": "CO3057",
  "title": "Lecture 05 - Image Enhancement",
  "type": "lecture",
  "semester": "HK251",
  "lecturer": "Nguyen Van A",
  "format": "pdf",
  "url": "https://...",
  "description": ""
}
```

Supported types:

```text
lecture
note
exercise
solution
syllabus
reference
other
```

---

# 6.3 Exam

```json
{
  "id": "exam_co3057_hk251_final",
  "courseId": "CO3057",
  "semester": "HK251",
  "type": "final",
  "durationMinutes": 90,
  "questionCount": 8,
  "openBook": false,
  "difficulty": 4.2,
  "url": "https://...",
  "topics": [
    {
      "name": "Fourier Transform",
      "weight": 30
    },
    {
      "name": "Image Filtering",
      "weight": 25
    }
  ]
}
```

---

# 6.4 Review

```json
{
  "id": "review_co3057_001",
  "courseId": "CO3057",
  "semester": "HK251",
  "overall": 4,
  "difficulty": 4,
  "workload": 3,
  "materialQuality": 5,
  "examDifficulty": 4,
  "comment": "..."
}
```

---

# 7. Functional Requirements — MVP 0.1

# 7.1 Course Discovery

## FR-CD-01 — Search Course

Người dùng có thể tìm course bằng:

- course code;
- course name;
- keyword.

Search phải:

- không phân biệt hoa thường;
- hỗ trợ partial match;
- phản hồi ngay trên client.

Ví dụ:

```text
CO3057
Digital Image Processing
image
processing
```

---

## FR-CD-02 — Search Result

Kết quả phải hiển thị:

- course code;
- course name;
- faculty;
- số document;
- số exam;
- số review.

---

## FR-CD-03 — Browse by Faculty

Người dùng có thể duyệt:

```text
Faculty
  ↓
Course list
```

---

## FR-CD-04 — Empty State

Nếu không có kết quả:

```text
Không tìm thấy môn học phù hợp.
```

Không render trang trắng.

---

# 7.2 Course Hub

## FR-CH-01 — Header

Hiển thị:

- code;
- name;
- faculty;
- credits nếu có;
- description nếu có.

---

## FR-CH-02 — Navigation

Các tab:

```text
Overview
Documents
Exams
Reviews
Insights
```

Trong MVP 0.1, Insights có thể bị ẩn.

---

## FR-CH-03 — Summary

Hiển thị:

- number of documents;
- number of exams;
- number of reviews;
- average overall rating;
- average difficulty.

Các số liệu phải tính trực tiếp từ static data.

---

# 7.3 Document Library

## FR-DOC-01 — Document List

Mỗi document hiển thị:

- title;
- type;
- semester;
- lecturer nếu có;
- format.

---

## FR-DOC-02 — Filter

Filter theo:

- document type;
- semester;
- lecturer.

---

## FR-DOC-03 — Sort

Hỗ trợ tối thiểu:

- newest metadata order;
- alphabetical.

Không yêu cầu view/download count ở Static MVP.

---

## FR-DOC-04 — Open Document

Người dùng có thể:

```text
View / Open
```

Link mở:

- external URL;
- hoặc static file trong repository.

---

# 7.4 Past Exams

## FR-EX-01 — Exam List

Hiển thị đề theo:

- semester;
- midterm/final;
- lecturer nếu có.

---

## FR-EX-02 — Exam Detail

Hiển thị:

- semester;
- exam type;
- duration;
- question count;
- open/closed book;
- difficulty;
- topics;
- exam URL.

---

## FR-EX-03 — Topics

Nếu exam có topic metadata, phải hiển thị:

```text
Fourier Transform       30%
Image Filtering         25%
Segmentation            25%
Morphology              20%
```

---

# 7.5 Reviews

## FR-REV-01 — Review Summary

Hiển thị average:

- overall;
- difficulty;
- workload;
- material quality;
- exam difficulty.

---

## FR-REV-02 — Review List

Mỗi review gồm:

- semester;
- ratings;
- comment.

---

## FR-REV-03 — Review Source

Static MVP không submit review trực tiếp.

Nút:

```text
Đóng góp review
```

có thể dẫn tới:

```text
Google Form
```

Dữ liệu sau đó được team kiểm tra và thêm vào `reviews.json`.

---

# 8. Functional Requirements — MVP 0.2

# 8.1 Past Exam Comparison

## FR-CMP-01 — Select Exams

Cho phép chọn từ 2 đến 4 đề cùng Course.

---

## FR-CMP-02 — Comparison Table

Ví dụ:

| Property | HK221 | HK231 | HK241 | HK251 |
|---|---:|---:|---:|---:|
| Duration | 90 | 90 | 90 | 90 |
| Questions | 8 | 10 | 8 | 8 |
| Difficulty | 3.6 | 3.9 | 4.0 | 4.2 |
| Fourier | 20% | 30% | 25% | 30% |
| Filtering | 20% | 20% | 25% | 25% |

---

## FR-CMP-03 — Missing Data

Nếu thiếu metadata:

```text
N/A
```

Không tự suy diễn.

---

# 8.2 Exam Analytics

## FR-EA-01 — Topic Frequency

Tính số exam xuất hiện từng topic.

Ví dụ:

```text
Fourier Transform      90%
Image Filtering       100%
Segmentation           80%
Morphology             60%
```

Công thức:

```text
topic_frequency =
exams_containing_topic / total_exams
```

---

## FR-EA-02 — Difficulty Trend

Nếu có difficulty:

```text
semester → difficulty
```

Hiển thị line chart.

---

## FR-EA-03 — Exam Structure

Hiển thị:

- average duration;
- average number of questions;
- average difficulty.

---

## FR-EA-04 — Topic Weight

Nếu có `weight`, tính trung bình:

```text
Average Topic Weight
```

chỉ trên những exam có topic đó.

---

# 8.3 Review Analytics

## FR-RA-01 — Average Ratings

Tính:

```text
overall
difficulty
workload
materialQuality
examDifficulty
```

---

## FR-RA-02 — Rating Distribution

Hiển thị distribution:

```text
1 star
2 star
3 star
4 star
5 star
```

---

## FR-RA-03 — Minimum Data Indicator

Nếu review ít hơn 3:

```text
Dữ liệu review còn hạn chế.
```

Phải tránh tạo cảm giác thống kê có độ tin cậy cao khi sample quá nhỏ.

---

# 8.4 Course Insights

## FR-CI-01 — Insight Summary

Course Insights phải tổng hợp:

- overall rating;
- difficulty;
- workload;
- exam difficulty;
- document count;
- exam count;
- review count.

---

## FR-CI-02 — Important Topics

Hiển thị top topic từ Exam Analytics.

Ví dụ:

```text
1. Image Filtering
2. Fourier Transform
3. Segmentation
```

---

## FR-CI-03 — Exam Trend

Hiển thị:

- exam difficulty trend;
- frequent topics;
- average duration.

---

## FR-CI-04 — Data Transparency

Mỗi insight phải được tính từ:

```text
exams.json
reviews.json
documents.json
```

Không sử dụng text generation.

---

# 9. Static Data Update Workflow

Không có CMS.

Workflow:

```text
Contributor
    ↓
Collect data
    ↓
Update JSON
    ↓
Pull Request
    ↓
Review
    ↓
Merge
    ↓
GitHub Actions
    ↓
GitHub Pages
```

---

# 10. Review Collection Workflow

```text
Student
   ↓
Google Form
   ↓
Google Sheet
   ↓
Team moderation
   ↓
reviews.json
   ↓
Deploy
```

MVP không yêu cầu tự động sync Google Sheet.

---

# 11. Exam Metadata Workflow

```text
Past Exam PDF
      ↓
Team reads exam
      ↓
Extract metadata
      ↓
Semester
Duration
Question count
Topics
Weights
Difficulty
      ↓
exams.json
```

Difficulty có thể đến từ:

- review sinh viên;
- team annotation;
- hoặc để null nếu chưa có nguồn.

Phải ghi rõ nguồn nội bộ khi nhập dữ liệu.

---

# 12. Search Requirements

Search phải chạy hoàn toàn client-side.

Có thể dùng:

```text
Array.filter()
```

cho dataset nhỏ.

Nếu số course lớn hơn:

```text
Fuse.js
```

Search index được build từ:

```text
course code
course name
faculty
tags
```

---

# 13. UI Requirements

## 13.1 Homepage

Phải có:

```text
Search
Popular / Featured Courses
Recent Exams
Course categories
```

Không yêu cầu personalized content.

---

## 13.2 Course Page

Recommended structure:

```text
Course Header

Overview | Documents | Exams | Reviews | Insights
```

---

## 13.3 Responsive

Phải sử dụng được ở:

- desktop;
- tablet;
- mobile browser.

Không cần native app.

---

# 14. Non-Functional Requirements

# 14.1 Performance

Target:

- initial page load hợp lý trên mạng di động;
- JSON không quá lớn;
- lazy-load routes nếu cần;
- ảnh được tối ưu.

---

# 14.2 Reliability

Nếu một JSON file lỗi:

- phải có fallback UI;
- không làm crash toàn website nếu có thể.

---

# 14.3 Data Integrity

Mỗi:

```text
Document
Exam
Review
```

phải tham chiếu tới Course tồn tại.

---

# 14.4 Accessibility

Tối thiểu:

- semantic HTML;
- usable keyboard navigation;
- đủ contrast;
- alt text cho ảnh quan trọng.

---

# 14.5 SEO

Các course page nên có:

- title;
- description;
- meaningful URL.

Ví dụ:

```text
/courses/CO3057
```

Nếu routing GitHub Pages gây vấn đề, có thể dùng hash routing:

```text
/#/courses/CO3057
```

---

# 15. Validation Rules

## Course

Required:

```text
id
code
name
faculty
```

---

## Document

Required:

```text
id
courseId
title
type
url
```

---

## Exam

Required:

```text
id
courseId
semester
type
```

---

## Review

Required:

```text
id
courseId
overall
```

Rating phải nằm trong:

```text
1 → 5
```

---

# 16. Analytics Rules

## 16.1 Average Rating

```text
average =
sum(valid ratings) / number of valid ratings
```

Ignore null.

---

## 16.2 Topic Frequency

```text
frequency =
number of exams containing topic
/
total comparable exams
```

---

## 16.3 Topic Weight

```text
average weight =
sum(topic weights)
/
number of exams where topic exists
```

---

## 16.4 Rounding

Display tối đa:

```text
1 decimal place
```

---

# 17. Suggested Repository Structure

```text
university-hub/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── features/
│   │   ├── courses/
│   │   ├── documents/
│   │   ├── exams/
│   │   ├── reviews/
│   │   └── analytics/
│   ├── utils/
│   ├── types/
│   └── App.tsx
│
├── public/
│   ├── data/
│   │   ├── courses.json
│   │   ├── documents.json
│   │   ├── exams.json
│   │   └── reviews.json
│   └── assets/
│
├── scripts/
│   └── validate-data.js
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── package.json
└── vite.config.ts
```

---

# 18. Suggested Routes

```text
/
 /courses
 /courses/:courseId
 /courses/:courseId/documents
 /courses/:courseId/exams
 /courses/:courseId/reviews
 /courses/:courseId/insights
 /courses/:courseId/exams/compare
```

Nếu sử dụng HashRouter:

```text
/#/courses/CO3057
```

---

# 19. MVP 0.1 Acceptance Criteria

MVP 0.1 được xem là hoàn thành khi:

1. Website deploy thành công trên GitHub Pages.
2. Người dùng tìm được course bằng code hoặc name.
3. Có thể mở Course Hub.
4. Có thể xem Documents.
5. Có thể mở document URL.
6. Có thể xem Past Exams.
7. Có thể xem Exam Detail.
8. Có thể xem Reviews.
9. Course summary được tính từ static data.
10. Website hoạt động tốt trên mobile browser.
11. Không cần backend để sử dụng toàn bộ feature MVP 0.1.

---

# 20. MVP 0.2 Acceptance Criteria

MVP 0.2 được xem là hoàn thành khi:

1. Đáp ứng toàn bộ MVP 0.1.
2. Người dùng chọn được từ 2–4 đề để so sánh.
3. Comparison table hiển thị metadata tương ứng.
4. Topic frequency được tính tự động.
5. Difficulty trend hiển thị được nếu có dữ liệu.
6. Review averages được tính tự động.
7. Rating distribution hiển thị được.
8. Course Insights tổng hợp được exam + review + document data.
9. Missing data hiển thị `N/A`.
10. Analytics không yêu cầu backend.

---

# 21. Definition of Done

Một feature chỉ được xem là Done khi:

- chạy được trên production GitHub Pages;
- không phụ thuộc local backend;
- responsive;
- không crash khi dataset thiếu optional fields;
- có empty state;
- có test tối thiểu cho hàm analytics quan trọng;
- dữ liệu JSON pass validation script;
- không hard-code course-specific logic trong component.

---

# 22. Seed Data Recommendation

Để MVP có giá trị ngay, không nên nhập toàn trường.

Khuyến nghị ban đầu:

```text
10–20 courses
```

ưu tiên:

- môn nhiều sinh viên;
- môn có nhiều tài liệu;
- môn có nhiều đề thi cũ;
- môn sinh viên thường hỏi review.

Mỗi course nên cố gắng có tối thiểu:

```text
5+ documents
3+ past exams
3+ reviews
```

Course thiếu dữ liệu vẫn có thể publish nhưng nên hiển thị empty state rõ ràng.

---

# 23. MVP Success Metrics

Do chưa có authentication, analytics sản phẩm có thể dùng privacy-friendly web analytics.

Các chỉ số cần theo dõi:

```text
Page views
Course page views
Document clicks
Exam clicks
Compare Exam usage
Insight page views
External review form clicks
```

Không cần user-level tracking ở MVP.

---

# 24. Migration Path After Validation

## Phase 1 — Static MVP

```text
GitHub Pages
React
JSON
External file URLs
Google Form
```

---

## Phase 2 — Lightweight Backend

Chỉ chuyển khi có nhu cầu thật:

```text
React
   ↓
Supabase
   ├── Postgres
   ├── Storage
   └── Auth
```

Có thể thêm:

- direct review submission;
- document contribution;
- moderation;
- user profile.

---

## Phase 3 — Production Platform

Chỉ khi product đã có traction:

```text
Frontend
API
Database
Storage
Search
Moderation
Analytics
```

---

# 25. Final MVP Principle

Static MVP phải ưu tiên:

```text
Useful Data
    >
Complex Architecture
```

Mục tiêu không phải chứng minh khả năng xây backend.

Mục tiêu là kiểm chứng:

> **Sinh viên có thực sự sử dụng một Course Hub để tìm tài liệu, xem đề cũ, đọc review và phân tích xu hướng đề thi hay không?**

Nếu câu trả lời là có, architecture có thể mở rộng sau.
