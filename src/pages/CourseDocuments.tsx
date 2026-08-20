import React, { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Course, DocumentType } from '../types';
import { useData } from '../context/DataContext';
import { DocumentCard } from '../components/document/DocumentCard';
import { DocumentFilter } from '../components/document/DocumentFilter';
import { EmptyState } from '../components/search/EmptyState';
import { FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CourseDocuments: React.FC = () => {
  const { course } = useOutletContext<{ course: Course }>();
  const { getCourseDocuments } = useData();

  const documents = getCourseDocuments(course.id);

  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedSemester, setSelectedSemester] = useState<string>('');
  const [selectedLecturer, setSelectedLecturer] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'newest' | 'alphabetical'>('newest');

  // Extract filter options dynamically from data
  const availableTypes = useMemo(() => {
    const set = new Set<DocumentType>();
    documents.forEach((d) => set.add(d.type));
    return Array.from(set);
  }, [documents]);

  const availableSemesters = useMemo(() => {
    const set = new Set<string>();
    documents.forEach((d) => {
      if (d.semester) set.add(d.semester);
    });
    return Array.from(set).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  }, [documents]);

  const availableLecturers = useMemo(() => {
    const set = new Set<string>();
    documents.forEach((d) => {
      if (d.lecturer) set.add(d.lecturer);
    });
    return Array.from(set).sort();
  }, [documents]);

  // Apply filters
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      if (selectedType && doc.type !== selectedType) return false;
      if (selectedSemester && doc.semester !== selectedSemester) return false;
      if (selectedLecturer && doc.lecturer !== selectedLecturer) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = doc.title.toLowerCase().includes(q);
        const matchDesc = doc.description?.toLowerCase().includes(q) || false;
        const matchLec = doc.lecturer?.toLowerCase().includes(q) || false;
        if (!matchTitle && !matchDesc && !matchLec) return false;
      }
      return true;
    });
  }, [documents, selectedType, selectedSemester, selectedLecturer, searchQuery]);

  // Apply sort
  const sortedDocuments = useMemo(() => {
    return [...filteredDocuments].sort((a, b) => {
      if (sortBy === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }
      // 'newest' sort
      const semA = a.semester || '';
      const semB = b.semester || '';
      return semB.localeCompare(semA, undefined, { numeric: true });
    });
  }, [filteredDocuments, sortBy]);

  const handleReset = () => {
    setSelectedType('');
    setSelectedSemester('');
    setSelectedLecturer('');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
            <FileText className="w-4 h-4" />
            <span>Kho tư liệu học tập</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Tài liệu & Slide môn {course.name} ({documents.length})
          </h2>
        </div>
      </div>

      {documents.length > 0 ? (
        <>
          {/* Document Filter Component (FR-DOC-02, FR-DOC-03) */}
          <DocumentFilter
            types={availableTypes}
            semesters={availableSemesters}
            lecturers={availableLecturers}
            selectedType={selectedType}
            selectedSemester={selectedSemester}
            selectedLecturer={selectedLecturer}
            searchQuery={searchQuery}
            sortBy={sortBy}
            onTypeChange={setSelectedType}
            onSemesterChange={setSelectedSemester}
            onLecturerChange={setSelectedLecturer}
            onSearchChange={setSearchQuery}
            onSortChange={setSortBy}
            onReset={handleReset}
          />

          {/* Document Grid (FR-DOC-01, FR-DOC-04) */}
          {sortedDocuments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {sortedDocuments.map((doc) => (
                <DocumentCard key={doc.id} document={doc} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Không tìm thấy tài liệu phù hợp"
              description="Không có tài liệu nào khớp với các tiêu chí lọc hiện tại."
              actionText="Xóa bộ lọc"
              actionLink={`/courses/${course.id}/documents`}
              icon="search"
            />
          )}
        </>
      ) : (
        <div className="glass-panel rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-10 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto">
            <FileText className="w-8 h-8 text-blue-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
              Chưa có tài liệu cho môn học này
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              Hãy là người đầu tiên đóng góp slide, ghi chú hoặc lời giải cho các khóa sau!
            </p>
          </div>
          <Link
            to="/upload"
            id="doc-empty-contribute-btn"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white shadow-md shadow-indigo-500/20 transition-all active:scale-[0.98]"
          >
            <FileText className="w-4 h-4" />
            Đóng góp tài liệu đầu tiên
          </Link>
        </div>
      )}
    </div>
  );
};
