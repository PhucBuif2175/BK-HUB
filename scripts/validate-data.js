import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '../public/data');

console.log('🔍 Bắt đầu kiểm tra tính hợp lệ của dữ liệu tĩnh (Static Data Validation)...\n');

let hasErrors = false;

function loadJson(filename) {
  const filePath = path.join(dataDir, filename);
  if (!fs.existsSync(filePath)) {
    console.error(`❌ LỖI: Không tìm thấy file ${filename}`);
    hasErrors = true;
    return [];
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`❌ LỖI: Lỗi cú pháp JSON trong file ${filename}:`, err.message);
    hasErrors = true;
    return [];
  }
}

const courses = loadJson('courses.json');
const documents = loadJson('documents.json');
const exams = loadJson('exams.json');
const reviews = loadJson('reviews.json');

const courseIdSet = new Set();
const seenIds = new Set();

// 1. Validate Courses
console.log(`Kiểm tra ${courses.length} courses...`);
for (const course of courses) {
  if (!course.id || !course.code || !course.name || !course.faculty) {
    console.error(`❌ Course thiếu required fields:`, course);
    hasErrors = true;
  }
  if (seenIds.has(course.id)) {
    console.error(`❌ Trùng lặp ID Course: ${course.id}`);
    hasErrors = true;
  }
  seenIds.add(course.id);
  courseIdSet.add(course.id);
}

// 2. Validate Documents
console.log(`Kiểm tra ${documents.length} documents...`);
const validDocTypes = ['lecture', 'note', 'exercise', 'solution', 'syllabus', 'reference', 'other'];
for (const doc of documents) {
  if (!doc.id || !doc.courseId || !doc.title || !doc.type || !doc.url) {
    console.error(`❌ Document thiếu required fields:`, doc);
    hasErrors = true;
  }
  if (seenIds.has(doc.id)) {
    console.error(`❌ Trùng lặp ID Document: ${doc.id}`);
    hasErrors = true;
  }
  seenIds.add(doc.id);
  if (!courseIdSet.has(doc.courseId)) {
    console.error(`❌ Document ${doc.id} tham chiếu courseId không tồn tại: ${doc.courseId}`);
    hasErrors = true;
  }
  if (!validDocTypes.includes(doc.type)) {
    console.error(`❌ Document ${doc.id} có type không hợp lệ: ${doc.type}`);
    hasErrors = true;
  }
}

// 3. Validate Exams
console.log(`Kiểm tra ${exams.length} exams...`);
const validExamTypes = ['midterm', 'final'];
for (const exam of exams) {
  if (!exam.id || !exam.courseId || !exam.semester || !exam.type) {
    console.error(`❌ Exam thiếu required fields:`, exam);
    hasErrors = true;
  }
  if (seenIds.has(exam.id)) {
    console.error(`❌ Trùng lặp ID Exam: ${exam.id}`);
    hasErrors = true;
  }
  seenIds.add(exam.id);
  if (!courseIdSet.has(exam.courseId)) {
    console.error(`❌ Exam ${exam.id} tham chiếu courseId không tồn tại: ${exam.courseId}`);
    hasErrors = true;
  }
  if (!validExamTypes.includes(exam.type)) {
    console.error(`❌ Exam ${exam.id} có type không hợp lệ: ${exam.type}`);
    hasErrors = true;
  }
}

// 4. Validate Reviews
console.log(`Kiểm tra ${reviews.length} reviews...`);
for (const review of reviews) {
  if (!review.id || !review.courseId || typeof review.overall !== 'number') {
    console.error(`❌ Review thiếu required fields:`, review);
    hasErrors = true;
  }
  if (seenIds.has(review.id)) {
    console.error(`❌ Trùng lặp ID Review: ${review.id}`);
    hasErrors = true;
  }
  seenIds.add(review.id);
  if (!courseIdSet.has(review.courseId)) {
    console.error(`❌ Review ${review.id} tham chiếu courseId không tồn tại: ${review.courseId}`);
    hasErrors = true;
  }
  if (review.overall < 1 || review.overall > 5) {
    console.error(`❌ Review ${review.id} có overall rating ngoài khoảng 1-5: ${review.overall}`);
    hasErrors = true;
  }
}

if (hasErrors) {
  console.error('\n❌ VALIDATION THẤT BẠI: Vui lòng sửa các lỗi dữ liệu bên trên.');
  process.exit(1);
} else {
  console.log('\n✅ VALIDATION THÀNH CÔNG: Toàn bộ dữ liệu JSON hợp lệ!');
  process.exit(0);
}
