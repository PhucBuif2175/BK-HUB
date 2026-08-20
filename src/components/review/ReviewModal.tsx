import React, { useState, useEffect, useCallback } from 'react';
import {
  X, Star, CheckCircle2, Copy, Info, MessageSquare, ChevronDown,
} from 'lucide-react';
import { Course } from '../../types';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const genId = () => `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

const SEMESTER_SUGGESTIONS = ['HK231', 'HK232', 'HK241', 'HK242', 'HK251'];

// ─── Sub-components ───────────────────────────────────────────────────────────
const baseInput =
  'w-full px-3 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-slate-100 transition-all';

const Label: React.FC<{ children: React.ReactNode; required?: boolean }> = ({ children, required }) => (
  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
    {children}{required && <span className="text-red-500 ml-0.5">*</span>}
  </label>
);

const StarRow: React.FC<{
  value: number;
  onChange: (v: number) => void;
  label: string;
  hoverValue: number;
  onHover: (v: number) => void;
  onLeave: () => void;
}> = ({ value, onChange, label, hoverValue, onHover, onLeave }) => {
  const display = hoverValue || value;
  return (
    <div className="flex items-center justify-between gap-2 py-1.5">
      <span className="text-sm text-slate-600 dark:text-slate-400 min-w-0 flex-1">{label}</span>
      <div className="flex gap-0.5 shrink-0">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            onMouseEnter={() => onHover(star)}
            onMouseLeave={onLeave}
            className="transition-transform hover:scale-110 focus:outline-none p-0.5"
            aria-label={`${star} sao`}
          >
            <Star
              className={`w-6 h-6 transition-colors ${
                star <= display
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-slate-200 dark:text-slate-700'
              }`}
            />
          </button>
        ))}
        <span className={`ml-1.5 text-xs font-bold w-6 self-center transition-colors ${value > 0 ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600'}`}>
          {value > 0 ? `${value}/5` : ''}
        </span>
      </div>
    </div>
  );
};

// ─── JSON Preview ─────────────────────────────────────────────────────────────
const JsonPreview: React.FC<{ data: object }> = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const json = JSON.stringify(data, null, 2);
  const copy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="rounded-xl overflow-hidden border border-emerald-300 dark:border-emerald-700">
      <div className="flex items-center justify-between px-4 py-2.5 bg-emerald-50 dark:bg-emerald-950/50 border-b border-emerald-200 dark:border-emerald-800">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
            Gửi JSON này cho admin
          </span>
        </div>
        <button type="button" onClick={copy}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors">
          {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Đã copy!' : 'Copy JSON'}
        </button>
      </div>
      <pre className="p-4 text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 overflow-auto max-h-56 leading-relaxed">
        {json}
      </pre>
    </div>
  );
};

// ─── Props ────────────────────────────────────────────────────────────────────
interface ReviewModalProps {
  course: Course;
  open: boolean;
  onClose: () => void;
}

// ─── Main Modal ───────────────────────────────────────────────────────────────
export const ReviewModal: React.FC<ReviewModalProps> = ({ course, open, onClose }) => {
  // form state
  const [semester, setSemester] = useState('');
  const [overall, setOverall] = useState(0);
  const [difficulty, setDifficulty] = useState(0);
  const [workload, setWorkload] = useState(0);
  const [materialQuality, setMaterialQuality] = useState(0);
  const [examDifficulty, setExamDifficulty] = useState(0);
  const [comment, setComment] = useState('');
  // anonymous by default — authorTag empty = ẩn danh
  const [showAuthor, setShowAuthor] = useState(false);
  const [authorTag, setAuthorTag] = useState('');

  // hover state per rating row
  const [hoverMap, setHoverMap] = useState<Record<string, number>>({});
  const hover = (key: string, v: number) => setHoverMap((m) => ({ ...m, [key]: v }));
  const leave = (key: string) => setHoverMap((m) => ({ ...m, [key]: 0 }));

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // close on Escape
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, handleKeyDown]);

  const reset = () => {
    setSemester(''); setOverall(0); setDifficulty(0); setWorkload(0);
    setMaterialQuality(0); setExamDifficulty(0); setComment('');
    setAuthorTag(''); setShowAuthor(false); setErrors({}); setSubmitted(false);
  };

  const handleClose = () => { reset(); onClose(); };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!overall) errs.overall = 'Vui lòng chọn điểm đánh giá tổng quan';
    return errs;
  };

  const payload = {
    id: genId(),
    courseId: course.id,
    overall,
    ...(semester && { semester }),
    ...(difficulty > 0 && { difficulty }),
    ...(workload > 0 && { workload }),
    ...(materialQuality > 0 && { materialQuality }),
    ...(examDifficulty > 0 && { examDifficulty }),
    ...(comment.trim() && { comment: comment.trim() }),
    authorTag: showAuthor && authorTag.trim() ? authorTag.trim() : 'Ẩn danh',
    createdAt: new Date().toISOString().split('T')[0],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Viết đánh giá môn học"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative w-full sm:max-w-xl max-h-[92dvh] sm:max-h-[88dvh] flex flex-col
        bg-white dark:bg-slate-950
        rounded-t-3xl sm:rounded-2xl
        border border-slate-200/80 dark:border-slate-800
        shadow-2xl shadow-slate-900/20
        overflow-hidden
        animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200">

        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                Đánh giá môn học
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {course.code} — {course.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            id="review-modal-close"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {submitted ? (
            /* ── Success state ── */
            <div className="space-y-5 py-2">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Cảm ơn bạn đã đánh giá!</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Copy JSON bên dưới và gửi admin qua Telegram / email để cập nhật lên hệ thống.
                  </p>
                </div>
              </div>
              <JsonPreview data={payload} />
              <div className="flex gap-3">
                <button type="button" onClick={reset}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  Viết review khác
                </button>
                <button type="button" onClick={handleClose}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity">
                  Đóng
                </button>
              </div>
            </div>
          ) : (
            /* ── Form ── */
            <form id="review-modal-form" onSubmit={handleSubmit} className="space-y-5">
              {/* Semester */}
              <div>
                <Label>Học kỳ đã học</Label>
                <div className="relative">
                  <input
                    className={baseInput}
                    placeholder="VD: HK241"
                    list="modal-semester-list"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                  />
                  <datalist id="modal-semester-list">
                    {SEMESTER_SUGGESTIONS.map((s) => <option key={s} value={s} />)}
                  </datalist>
                </div>
              </div>

              {/* Star Ratings */}
              <div>
                <Label required>Đánh giá</Label>
                <div className="glass-panel rounded-2xl px-4 py-2 divide-y divide-slate-100 dark:divide-slate-800">
                  {[
                    { key: 'overall', label: '⭐ Tổng quan', value: overall, set: setOverall },
                    { key: 'difficulty', label: '🧠 Độ khó môn học', value: difficulty, set: setDifficulty },
                    { key: 'workload', label: '📚 Khối lượng bài tập', value: workload, set: setWorkload },
                    { key: 'material', label: '📄 Chất lượng tài liệu', value: materialQuality, set: setMaterialQuality },
                    { key: 'exam', label: '📝 Độ khó kỳ thi', value: examDifficulty, set: setExamDifficulty },
                  ].map(({ key, label, value, set }) => (
                    <StarRow
                      key={key}
                      label={label}
                      value={value}
                      onChange={set}
                      hoverValue={hoverMap[key] || 0}
                      onHover={(v) => hover(key, v)}
                      onLeave={() => leave(key)}
                    />
                  ))}
                </div>
                {errors.overall && (
                  <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5" />{errors.overall}
                  </p>
                )}
              </div>

              {/* Comment */}
              <div>
                <Label>Nhận xét</Label>
                <textarea
                  className={`${baseInput} resize-none`}
                  rows={4}
                  placeholder="Chia sẻ kinh nghiệm: cách dạy, bài tập lớn, mẹo ôn thi, lưu ý cho khoá sau..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <p className="text-xs text-slate-400 dark:text-slate-600 mt-1">{comment.length} ký tự</p>
              </div>

              {/* Anonymous toggle */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <label className="flex items-center justify-between gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                  <div>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Đăng ẩn danh</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Tên hiển thị sẽ là "Ẩn danh"</p>
                  </div>
                  <div className="relative shrink-0">
                    <input type="checkbox" className="sr-only peer" checked={!showAuthor} onChange={(e) => setShowAuthor(!e.target.checked)} />
                    <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded-full peer-checked:bg-indigo-500 transition-colors" />
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4" />
                  </div>
                </label>

                {showAuthor && (
                  <div className="px-4 pb-4 pt-1 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40">
                    <input
                      className={baseInput}
                      placeholder='VD: "K21 - Đạt A", "Khóa 2022 - Qua môn"'
                      value={authorTag}
                      onChange={(e) => setAuthorTag(e.target.value)}
                    />
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Không nhập tên thật.</p>
                  </div>
                )}
              </div>

              {/* MVP callout */}
              <div className="flex gap-2.5 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                  <span className="font-bold">MVP:</span> Review sẽ được tạo thành JSON để admin duyệt và thêm vào hệ thống.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Sticky footer — only show when not submitted */}
        {!submitted && (
          <div className="shrink-0 px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950">
            <button
              type="submit"
              form="review-modal-form"
              className="w-full py-3 rounded-xl text-sm font-bold text-white
                bg-gradient-to-r from-amber-500 to-orange-500
                hover:from-amber-600 hover:to-orange-600
                shadow-lg shadow-amber-500/20
                transition-all active:scale-[0.98]"
            >
              Gửi đánh giá
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
