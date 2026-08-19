import { useMemo } from 'react';
import Fuse from 'fuse.js';
import { Course } from '../types';

export interface SearchResultItem {
  course: Course;
  score?: number;
}

export function useSearch(courses: Course[], query: string): Course[] {
  const fuse = useMemo(() => {
    return new Fuse(courses, {
      keys: [
        { name: 'code', weight: 2.0 },
        { name: 'name', weight: 1.5 },
        { name: 'tags', weight: 1.0 },
        { name: 'faculty', weight: 0.8 },
        { name: 'description', weight: 0.5 },
      ],
      threshold: 0.35,
      ignoreLocation: true,
      minMatchCharLength: 1,
    });
  }, [courses]);

  return useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    
    // Direct code/name lowercase includes check first or fuse search
    const results = fuse.search(trimmed);
    return results.map(res => res.item);
  }, [fuse, query]);
}
