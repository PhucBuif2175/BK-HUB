import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { Course, DocumentItem, Exam, Review, CourseStats } from '../types';
import { calculateCourseStats } from '../utils/analytics';

interface DataContextType {
  courses: Course[];
  documents: DocumentItem[];
  exams: Exam[];
  reviews: Review[];
  loading: boolean;
  error: Error | null;
  getCourse: (courseId: string) => Course | undefined;
  getCourseDocuments: (courseId: string) => DocumentItem[];
  getCourseExams: (courseId: string) => Exam[];
  getCourseReviews: (courseId: string) => Review[];
  getCourseStats: (courseId: string) => CourseStats;
  faculties: string[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;
    
    // Resolve base relative path for GitHub Pages & local dev
    const baseUrl = import.meta.env.BASE_URL || './';
    const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

    Promise.all([
      fetch(`${cleanBase}data/courses.json`).then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status} while fetching courses.json`);
        return r.json();
      }),
      fetch(`${cleanBase}data/documents.json`).then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status} while fetching documents.json`);
        return r.json();
      }),
      fetch(`${cleanBase}data/exams.json`).then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status} while fetching exams.json`);
        return r.json();
      }),
      fetch(`${cleanBase}data/reviews.json`).then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status} while fetching reviews.json`);
        return r.json();
      }),
    ])
      .then(([c, d, e, r]) => {
        if (isMounted) {
          setCourses(c);
          setDocuments(d);
          setExams(e);
          setReviews(r);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error('Error loading academic hub static data:', err);
        if (isMounted) {
          setError(err);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const getCourse = useMemo(() => (courseId: string) => {
    const cleanId = courseId.trim().toUpperCase();
    return courses.find(c => c.id.toUpperCase() === cleanId || c.code.toUpperCase() === cleanId);
  }, [courses]);

  const getCourseDocuments = useMemo(() => (courseId: string) => {
    const cleanId = courseId.trim().toUpperCase();
    return documents.filter(d => d.courseId.toUpperCase() === cleanId);
  }, [documents]);

  const getCourseExams = useMemo(() => (courseId: string) => {
    const cleanId = courseId.trim().toUpperCase();
    return exams.filter(e => e.courseId.toUpperCase() === cleanId);
  }, [exams]);

  const getCourseReviews = useMemo(() => (courseId: string) => {
    const cleanId = courseId.trim().toUpperCase();
    return reviews.filter(r => r.courseId.toUpperCase() === cleanId);
  }, [reviews]);

  const getCourseStats = useMemo(() => (courseId: string) => {
    const docs = getCourseDocuments(courseId);
    const exms = getCourseExams(courseId);
    const revs = getCourseReviews(courseId);
    return calculateCourseStats(docs, exms, revs);
  }, [getCourseDocuments, getCourseExams, getCourseReviews]);

  const faculties = useMemo(() => {
    const set = new Set<string>();
    courses.forEach(c => {
      if (c.faculty) set.add(c.faculty);
    });
    return Array.from(set).sort();
  }, [courses]);

  return (
    <DataContext.Provider
      value={{
        courses,
        documents,
        exams,
        reviews,
        loading,
        error,
        getCourse,
        getCourseDocuments,
        getCourseExams,
        getCourseReviews,
        getCourseStats,
        faculties,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
