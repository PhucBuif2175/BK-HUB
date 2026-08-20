import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/layout/Layout';
import { LoadingSpinner } from './components/common/LoadingSpinner';

// Lazy loaded page components for optimal static bundle loading
const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const CoursesPage = lazy(() => import('./pages/CoursesPage').then(m => ({ default: m.CoursesPage })));
const CourseHubPage = lazy(() => import('./pages/CourseHubPage').then(m => ({ default: m.CourseHubPage })));
const CourseOverview = lazy(() => import('./pages/CourseOverview').then(m => ({ default: m.CourseOverview })));
const CourseDocuments = lazy(() => import('./pages/CourseDocuments').then(m => ({ default: m.CourseDocuments })));
const CourseExams = lazy(() => import('./pages/CourseExams').then(m => ({ default: m.CourseExams })));
const CourseExamCompare = lazy(() => import('./pages/CourseExamCompare').then(m => ({ default: m.CourseExamCompare })));
const CourseReviews = lazy(() => import('./pages/CourseReviews').then(m => ({ default: m.CourseReviews })));
const CourseInsights = lazy(() => import('./pages/CourseInsights').then(m => ({ default: m.CourseInsights })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));
const UploadPage = lazy(() => import('./pages/UploadPage').then(m => ({ default: m.UploadPage })));

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <DataProvider>
        <HashRouter>
          <Layout>
            <Suspense fallback={<LoadingSpinner message="Đang tải trang..." />}>
              <Routes>
                {/* Home */}
                <Route path="/" element={<HomePage />} />

                {/* Courses list */}
                <Route path="/courses" element={<CoursesPage />} />

                {/* Course Hub with nested tabs */}
                <Route path="/courses/:courseId" element={<CourseHubPage />}>
                  <Route index element={<CourseOverview />} />
                  <Route path="documents" element={<CourseDocuments />} />
                  <Route path="exams" element={<CourseExams />} />
                  <Route path="exams/compare" element={<CourseExamCompare />} />
                  <Route path="reviews" element={<CourseReviews />} />
                  <Route path="insights" element={<CourseInsights />} />
                </Route>

                {/* Upload / Contribute */}
                <Route path="/upload" element={<UploadPage />} />

                {/* 404 Fallback */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </HashRouter>
      </DataProvider>
    </ThemeProvider>
  );
};

export default App;
