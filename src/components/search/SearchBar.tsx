import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useSearch } from '../../hooks/useSearch';
import { SearchResults } from './SearchResults';

interface SearchBarProps {
  placeholder?: string;
  size?: 'normal' | 'large';
  autoFocus?: boolean;
  className?: string;
  onSearchSubmit?: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Tìm mã môn (CO3057), tên môn học, hoặc từ khóa (fourier, dsa)...',
  size = 'normal',
  autoFocus = false,
  className = '',
  onSearchSubmit,
}) => {
  const { courses } = useData();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const searchResults = useSearch(courses, query);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'Enter') {
      if (onSearchSubmit) {
        onSearchSubmit(query);
      }
    }
  };

  const isLarge = size === 'large';

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div
        className={`relative flex items-center rounded-2xl transition-all duration-300 ${
          isLarge
            ? 'glass-panel p-2 shadow-xl ring-1 ring-slate-200/80 dark:ring-white/10 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:shadow-indigo-500/15'
            : 'bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500'
        }`}
      >
        <div className={`flex items-center justify-center ${isLarge ? 'pl-4 pr-2' : 'pl-3 pr-2'}`}>
          <Search className={`${isLarge ? 'w-6 h-6 text-indigo-600 dark:text-indigo-400' : 'w-4 h-4 text-slate-400'}`} />
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          autoFocus={autoFocus}
          placeholder={placeholder}
          className={`w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none ${
            isLarge ? 'py-3.5 text-base md:text-lg font-medium' : 'py-2 text-sm'
          }`}
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
            }}
            className="p-1.5 mr-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition"
            aria-label="Xóa tìm kiếm"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {isLarge && (
          <div className="hidden sm:flex items-center pr-3">
            <kbd className="px-2.5 py-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg shadow-2xs">
              ESC
            </kbd>
          </div>
        )}
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {searchResults.length > 0 ? (
            <SearchResults
              results={searchResults}
              onSelect={() => setIsOpen(false)}
            />
          ) : (
            <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Không tìm thấy môn học phù hợp với từ khóa &ldquo;<span className="text-slate-900 dark:text-white font-bold">{query}</span>&rdquo;.
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Thử tìm theo mã môn (vd: CO3057, DSA, MT1003) hoặc tên môn.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
