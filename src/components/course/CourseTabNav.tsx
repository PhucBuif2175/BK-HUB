import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { LayoutDashboard, FileText, GraduationCap, MessageSquare, BarChart3, Scale } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const CourseTabNav: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { getCourseStats } = useData();
  const stats = courseId ? getCourseStats(courseId) : null;

  if (!courseId) return null;

  const tabs = [
    {
      id: 'overview',
      label: 'Tổng quan',
      path: `/courses/${courseId}`,
      icon: LayoutDashboard,
      badge: null,
      end: true,
    },
    {
      id: 'documents',
      label: 'Tài liệu học tập',
      path: `/courses/${courseId}/documents`,
      icon: FileText,
      badge: stats ? stats.documentCount : null,
      end: false,
    },
    {
      id: 'exams',
      label: 'Đề thi quá khứ',
      path: `/courses/${courseId}/exams`,
      icon: GraduationCap,
      badge: stats ? stats.examCount : null,
      end: false,
    },
    {
      id: 'compare',
      label: 'So sánh đề thi',
      path: `/courses/${courseId}/exams/compare`,
      icon: Scale,
      badge: null,
      end: false,
    },
    {
      id: 'reviews',
      label: 'Đánh giá & Review',
      path: `/courses/${courseId}/reviews`,
      icon: MessageSquare,
      badge: stats ? stats.reviewCount : null,
      end: false,
    },
    {
      id: 'insights',
      label: 'Course Insights',
      path: `/courses/${courseId}/insights`,
      icon: BarChart3,
      badge: '0.2',
      end: false,
    },
  ];

  return (
    <div className="border-b border-slate-200 dark:border-slate-800/80 mb-8 overflow-x-auto no-scrollbar">
      <nav className="flex items-center gap-1 sm:gap-2 min-w-max pb-px">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.id}
              to={tab.path}
              end={tab.end}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all duration-200 rounded-t-xl ${
                  isActive
                    ? 'border-indigo-600 dark:border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-50/80 dark:bg-indigo-500/10 shadow-xs'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/60'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>

              {tab.badge !== null && (
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    tab.badge === '0.2'
                      ? 'bg-cyan-50 dark:bg-gradient-to-r dark:from-indigo-500/20 dark:to-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/30'
                      : 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
