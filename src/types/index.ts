export type DocumentType = 
  | 'lecture' 
  | 'note' 
  | 'exercise' 
  | 'solution' 
  | 'syllabus' 
  | 'reference' 
  | 'other';

export interface Course {
  id: string;            // required
  code: string;          // required
  name: string;          // required
  faculty: string;       // required
  credits?: number;
  description?: string;
  prerequisite?: string;
  tags?: string[];
  featured?: boolean;
}

export interface DocumentItem {
  id: string;            // required
  courseId: string;      // required
  title: string;         // required
  type: DocumentType;    // required
  url: string;           // required
  semester?: string;
  lecturer?: string;
  format?: string;
  description?: string;
}

export interface ExamTopic {
  name: string;
  weight: number;        // percentage e.g. 30 for 30%
}

export interface Exam {
  id: string;            // required
  courseId: string;      // required
  semester: string;      // required
  type: 'midterm' | 'final';  // required
  durationMinutes?: number;
  questionCount?: number;
  openBook?: boolean;
  difficulty?: number;   // 1 - 5
  url?: string;
  lecturer?: string;
  topics?: ExamTopic[];
}

export interface Review {
  id: string;            // required
  courseId: string;      // required
  overall: number;       // required, 1-5
  semester?: string;
  difficulty?: number;   // 1-5
  workload?: number;     // 1-5
  materialQuality?: number; // 1-5
  examDifficulty?: number;  // 1-5
  comment?: string;
  authorTag?: string;    // e.g. "K21 - Đạt A", "Khóa 2022"
  createdAt?: string;
}

// Analytics Types
export interface CourseStats {
  documentCount: number;
  examCount: number;
  reviewCount: number;
  avgOverall: number | null;
  avgDifficulty: number | null;
  avgWorkload: number | null;
  avgMaterialQuality: number | null;
  avgExamDifficulty: number | null;
}

export interface TopicFrequency {
  name: string;
  frequency: number;     // e.g. 80 (%)
  count: number;
  totalExams: number;
}

export interface TopicWeight {
  name: string;
  avgWeight: number;     // e.g. 25.5 (%)
  count: number;
}

export interface DifficultyTrendPoint {
  semester: string;
  difficulty: number;
  examType: string;
}

export interface RatingDistribution {
  star: number;          // 1, 2, 3, 4, 5
  count: number;
  percentage: number;
}

export interface ExamStructure {
  avgDuration: number | null;
  avgQuestions: number | null;
  avgDifficulty: number | null;
}
