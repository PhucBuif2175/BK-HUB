import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRating(val: number | null | undefined): string {
  if (val === null || val === undefined || isNaN(val)) return 'N/A';
  return val.toFixed(1);
}

export function formatDocType(type: string): string {
  const map: Record<string, string> = {
    lecture: 'Slide bài giảng',
    note: 'Ghi chú / Tóm tắt',
    exercise: 'Bài tập',
    solution: 'Lời giải',
    syllabus: 'Đề cương',
    reference: 'Tài liệu tham khảo',
    other: 'Khác',
  };
  return map[type] || type;
}

export function getDocTypeBadgeColor(type: string): string {
  const map: Record<string, string> = {
    lecture: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    note: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    exercise: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    solution: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    syllabus: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    reference: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    other: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };
  return map[type] || 'bg-slate-500/10 text-slate-400 border-slate-500/20';
}

export function formatExamType(type: string): string {
  return type === 'final' ? 'Thi Cuối Kỳ' : 'Thi Giữa Kỳ';
}

export function getDifficultyColor(val: number | null | undefined): string {
  if (val === null || val === undefined) return 'text-slate-400';
  if (val >= 4.0) return 'text-rose-400';
  if (val >= 3.0) return 'text-amber-400';
  return 'text-emerald-400';
}
