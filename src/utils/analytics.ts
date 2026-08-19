import { Exam, Review, TopicFrequency, TopicWeight, DifficultyTrendPoint, RatingDistribution, ExamStructure, CourseStats, DocumentItem } from '../types';

/**
 * Format number to 1 decimal place max (SRS 16.4)
 */
export function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

/**
 * Calculate average ignoring null/undefined
 */
export function calculateAverage(values: (number | undefined | null)[]): number | null {
  const valid = values.filter((v): v is number => typeof v === 'number' && !isNaN(v));
  if (valid.length === 0) return null;
  const sum = valid.reduce((acc, curr) => acc + curr, 0);
  return round1(sum / valid.length);
}

/**
 * Calculate overall stats for a course (documents, exams, reviews, averages)
 */
export function calculateCourseStats(
  documents: DocumentItem[],
  exams: Exam[],
  reviews: Review[]
): CourseStats {
  return {
    documentCount: documents.length,
    examCount: exams.length,
    reviewCount: reviews.length,
    avgOverall: calculateAverage(reviews.map(r => r.overall)),
    avgDifficulty: calculateAverage(reviews.map(r => r.difficulty)),
    avgWorkload: calculateAverage(reviews.map(r => r.workload)),
    avgMaterialQuality: calculateAverage(reviews.map(r => r.materialQuality)),
    avgExamDifficulty: calculateAverage(reviews.map(r => r.examDifficulty)),
  };
}

/**
 * FR-EA-01: Calculate Topic Frequency
 * topic_frequency = exams_containing_topic / total_exams * 100%
 */
export function calculateTopicFrequency(exams: Exam[]): TopicFrequency[] {
  if (exams.length === 0) return [];
  
  const totalExams = exams.length;
  const topicCounts: Record<string, number> = {};

  for (const exam of exams) {
    if (exam.topics && exam.topics.length > 0) {
      // Use Set to avoid counting duplicate topics within the same exam
      const seenTopics = new Set<string>();
      for (const t of exam.topics) {
        if (t.name && !seenTopics.has(t.name)) {
          seenTopics.add(t.name);
          topicCounts[t.name] = (topicCounts[t.name] || 0) + 1;
        }
      }
    }
  }

  const results: TopicFrequency[] = Object.entries(topicCounts).map(([name, count]) => ({
    name,
    count,
    totalExams,
    frequency: round1((count / totalExams) * 100),
  }));

  // Sort descending by frequency
  return results.sort((a, b) => b.frequency - a.frequency);
}

/**
 * FR-EA-02: Calculate Difficulty Trend over Semesters
 */
export function calculateDifficultyTrend(exams: Exam[]): DifficultyTrendPoint[] {
  const points: DifficultyTrendPoint[] = [];

  for (const exam of exams) {
    if (typeof exam.difficulty === 'number' && !isNaN(exam.difficulty)) {
      points.push({
        semester: exam.semester,
        difficulty: round1(exam.difficulty),
        examType: exam.type === 'final' ? 'Cuối kỳ' : 'Giữa kỳ',
      });
    }
  }

  // Sort logically if semester string follows HK format e.g. HK221, HK231, HK241, HK251
  return points.sort((a, b) => a.semester.localeCompare(b.semester, undefined, { numeric: true }));
}

/**
 * FR-EA-03: Exam Structure Averages
 */
export function calculateExamStructure(exams: Exam[]): ExamStructure {
  return {
    avgDuration: calculateAverage(exams.map(e => e.durationMinutes)),
    avgQuestions: calculateAverage(exams.map(e => e.questionCount)),
    avgDifficulty: calculateAverage(exams.map(e => e.difficulty)),
  };
}

/**
 * FR-EA-04: Average Topic Weight
 * Chỉ tính trên những exam có topic đó
 */
export function calculateAverageTopicWeight(exams: Exam[]): TopicWeight[] {
  const topicWeights: Record<string, { sum: number; count: number }> = {};

  for (const exam of exams) {
    if (exam.topics && exam.topics.length > 0) {
      for (const t of exam.topics) {
        if (t.name && typeof t.weight === 'number' && !isNaN(t.weight)) {
          if (!topicWeights[t.name]) {
            topicWeights[t.name] = { sum: 0, count: 0 };
          }
          topicWeights[t.name].sum += t.weight;
          topicWeights[t.name].count += 1;
        }
      }
    }
  }

  const results: TopicWeight[] = Object.entries(topicWeights).map(([name, data]) => ({
    name,
    count: data.count,
    avgWeight: round1(data.sum / data.count),
  }));

  // Sort descending by avg weight
  return results.sort((a, b) => b.avgWeight - a.avgWeight);
}

/**
 * FR-RA-02: Rating Distribution (1 to 5 stars)
 */
export function calculateRatingDistribution(
  reviews: Review[],
  field: 'overall' | 'difficulty' | 'workload' | 'materialQuality' | 'examDifficulty' = 'overall'
): RatingDistribution[] {
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let totalValid = 0;

  for (const r of reviews) {
    const val = r[field];
    if (typeof val === 'number' && val >= 1 && val <= 5) {
      const roundedVal = Math.round(val);
      counts[roundedVal] = (counts[roundedVal] || 0) + 1;
      totalValid += 1;
    }
  }

  const distribution: RatingDistribution[] = [5, 4, 3, 2, 1].map(star => {
    const count = counts[star] || 0;
    const percentage = totalValid > 0 ? round1((count / totalValid) * 100) : 0;
    return { star, count, percentage };
  });

  return distribution;
}
