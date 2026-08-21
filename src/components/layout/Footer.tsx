import React from 'react';
import { BookOpen, ShieldCheck, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-slate-950/60 text-slate-500 dark:text-slate-400 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand & Purpose */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white text-base">University Academic Hub</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
            Nền tảng tĩnh phi lợi nhuận dành cho sinh viên tra cứu tài liệu học tập, so sánh đề thi các học kỳ trước và phân tích xu hướng ra đề.
          </p>
          <div className="flex items-center gap-3 text-xs text-slate-500 pt-2">
            <span className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-400">
              <Database className="w-3.5 h-3.5 text-indigo-500" />
              100% Static Data (JSON)
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              Zero Tracking / Privacy First
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Liên kết nhanh</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Trang chủ</Link>
            </li>
            <li>
              <Link to="/courses" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Danh mục môn học</Link>
            </li>
            <li>
              <Link to="/upload" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                Đóng góp tài liệu / review
              </Link>
            </li>
            <li>
              <Link to="/wireframe" className="text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1 transition">
                <span>Mô hình thô (Wireframe Slide)</span>
              </Link>
            </li>
            <li>
              <Link to="/poc" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-1 transition">
                <span>Bản mẫu POC Interactive (Demo)</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Technical Stack */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Kiến trúc</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Deploy trên <strong className="text-slate-700 dark:text-slate-300">GitHub Pages</strong> với Vite, React, TypeScript và Tailwind CSS.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-[11px] px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-medium">
              React + Vite
            </span>
            <span className="text-[11px] px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-medium">
              Recharts
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 dark:text-slate-500 gap-4">
        <p>© 2026 University Academic Hub — Xây dựng vì cộng đồng sinh viên.</p>
        <p className="flex items-center gap-1 font-medium">
          Static MVP 0.1 → MVP 0.2
        </p>
      </div>
    </footer>
  );
};
