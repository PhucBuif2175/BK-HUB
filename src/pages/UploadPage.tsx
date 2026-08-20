import React, { useState, useRef, useCallback } from 'react';
import {
  Upload, FileText, ClipboardList, MessageSquare,
  CheckCircle2, Copy, ChevronDown, X,
  BookOpen, Star, Info,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { DocumentType } from '../types';

// ─── Types ────────────────────────────────────────────────────────────────────
type UploadTab = 'document' | 'exam' | 'review';

interface DropzoneProps {
  onFile: (file: File) => void;
  accept: string;
  file: File | null;
  onClear: () => void;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const genId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const DOCUMENT_TYPES: { value: DocumentType; label: string }[] = [
  { value: 'lecture', label: 'Slide bài giảng' },
  { value: 'note', label: 'Ghi chú / Notes' },
  { value: 'exercise', label: 'Bài tập' },
  { value: 'solution', label: 'Lời giải' },
  { value: 'syllabus', label: 'Đề cương' },
  { value: 'reference', label: 'Tài liệu tham khảo' },
  { value: 'other', label: 'Khác' },
];

const SEMESTER_EXAMPLES = ['HK231', 'HK232', 'HK241', 'HK242', 'HK251'];

// ─── Dropzone ─────────────────────────────────────────────────────────────────
const Dropzone: React.FC<DropzoneProps> = ({ onFile, accept, file, onClear }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) onFile(dropped);
    },
    [onFile],
  );

  if (file) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl border border-indigo-300 dark:border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40">
        <FileText className="w-8 h-8 text-indigo-500 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{file.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="p-1.5 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors"
          aria-label="Xóa file"
        >
          <X className="w-4 h-4 text-slate-500" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200 p-8 flex flex-col items-center gap-3
        ${dragging
          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 scale-[1.01]'
          : 'border-slate-300 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-800/40'
        }`}
    >
      <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
        <Upload className="w-6 h-6 text-indigo-500" />
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Kéo thả file vào đây
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
          hoặc click để chọn · {accept.replace(/\./g, '').toUpperCase()}
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(e) => { if (e.target.files?.[0]) onFile(e.target.files[0]); }}
      />
    </div>
  );
};

// ─── JSON Preview Box ─────────────────────────────────────────────────────────
const JsonPreview: React.FC<{ data: object }> = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const json = JSON.stringify(data, null, 2);

  const copy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-emerald-300 dark:border-emerald-700 shadow-sm">
      <div className="flex items-center justify-between px-4 py-2.5 bg-emerald-50 dark:bg-emerald-950/50 border-b border-emerald-200 dark:border-emerald-800">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
            JSON Preview — gửi cho admin
          </span>
        </div>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
        >
          {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Đã copy!' : 'Copy JSON'}
        </button>
      </div>
      <pre className="p-4 text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 overflow-auto max-h-72">
        {json}
      </pre>
    </div>
  );
};

// ─── MVP Callout ──────────────────────────────────────────────────────────────
const MvpCallout: React.FC = () => (
  <div className="flex gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
    <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
    <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
      <span className="font-bold">MVP Mode:</span> Dữ liệu chưa được lưu tự động. Sau khi điền form, copy JSON và gửi cho admin để thêm vào hệ thống.
      File thực tế có thể đăng lên Google Drive / OneDrive rồi paste link vào trường <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">URL</code>.
    </p>
  </div>
);

// ─── Field helpers ────────────────────────────────────────────────────────────
const Label: React.FC<{ children: React.ReactNode; required?: boolean }> = ({ children, required }) => (
  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
    {children} {required && <span className="text-red-500">*</span>}
  </label>
);

const baseInput =
  'w-full px-3 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-slate-100 transition-all';

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className={`${baseInput} ${props.className ?? ''}`} />
);

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ children, ...props }) => (
  <div className="relative">
    <select {...props} className={`${baseInput} appearance-none pr-9 ${props.className ?? ''}`}>
      {children}
    </select>
    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
  </div>
);

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea {...props} className={`${baseInput} resize-none ${props.className ?? ''}`} />
);

// ─── Star Rating ──────────────────────────────────────────────────────────────
const StarRating: React.FC<{ value: number; onChange: (v: number) => void; label: string }> = ({ value, onChange, label }) => (
  <div className="flex items-center gap-3">
    <span className="text-xs text-slate-600 dark:text-slate-400 w-36 shrink-0">{label}</span>
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button key={star} type="button" onClick={() => onChange(star)} className="transition-transform hover:scale-110" aria-label={`${star} sao`}>
          <Star className={`w-6 h-6 ${star <= value ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
        </button>
      ))}
      {value > 0 && <span className="ml-1 text-xs font-bold text-amber-500 self-center">{value}/5</span>}
    </div>
  </div>
);

// ─── Document Upload Form ─────────────────────────────────────────────────────
const DocumentForm: React.FC<{ courses: { id: string; code: string; name: string }[] }> = ({ courses }) => {
  const [courseId, setCourseId] = useState('');
  const [title, setTitle] = useState('');
  const [type, setType] = useState<DocumentType>('lecture');
  const [url, setUrl] = useState('');
  const [semester, setSemester] = useState('');
  const [lecturer, setLecturer] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!courseId) errs.courseId = 'Vui lòng chọn môn học';
    if (!title.trim()) errs.title = 'Vui lòng nhập tiêu đề';
    if (!url.trim()) errs.url = 'Vui lòng nhập URL tài liệu';
    return errs;
  };

  const payload = {
    id: `doc-${genId()}`,
    courseId,
    title: title.trim(),
    type,
    url: url.trim(),
    ...(semester && { semester }),
    ...(lecturer && { lecturer }),
    ...(description && { description }),
    format: file ? file.name.split('.').pop()?.toUpperCase() : undefined,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setCourseId(''); setTitle(''); setType('lecture'); setUrl('');
    setSemester(''); setLecturer(''); setDescription(''); setFile(null);
    setSubmitted(false); setErrors({});
  };

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">Đã tạo JSON thành công!</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Copy JSON bên dưới và gửi cho admin để cập nhật dữ liệu.</p>
        </div>
        <JsonPreview data={payload} />
        <button type="button" onClick={handleReset}
          className="w-full py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          Đóng góp tài liệu khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <Label required>Môn học</Label>
        <Select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
          <option value="">-- Chọn môn học --</option>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.code} — {c.name}</option>)}
        </Select>
        {errors.courseId && <p className="text-xs text-red-500 mt-1">{errors.courseId}</p>}
      </div>

      <div>
        <Label required>Tiêu đề tài liệu</Label>
        <Input placeholder="VD: Slide Chương 3 - Cấu trúc dữ liệu cây" value={title} onChange={(e) => setTitle(e.target.value)} />
        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label required>Loại tài liệu</Label>
          <Select value={type} onChange={(e) => setType(e.target.value as DocumentType)}>
            {DOCUMENT_TYPES.map((dt) => <option key={dt.value} value={dt.value}>{dt.label}</option>)}
          </Select>
        </div>
        <div>
          <Label>Học kỳ</Label>
          <Input placeholder={`VD: ${SEMESTER_EXAMPLES[SEMESTER_EXAMPLES.length - 1]}`} list="semester-list" value={semester} onChange={(e) => setSemester(e.target.value)} />
          <datalist id="semester-list">{SEMESTER_EXAMPLES.map((s) => <option key={s} value={s} />)}</datalist>
        </div>
      </div>

      <div>
        <Label required>URL tài liệu</Label>
        <Input type="url" placeholder="https://drive.google.com/file/d/..." value={url} onChange={(e) => setUrl(e.target.value)} />
        {errors.url && <p className="text-xs text-red-500 mt-1">{errors.url}</p>}
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          Upload lên Google Drive → chia sẻ công khai → paste link vào đây.
        </p>
      </div>

      <div>
        <Label>File đính kèm <span className="font-normal text-slate-400">(tuỳ chọn — để nhận dạng định dạng)</span></Label>
        <Dropzone accept=".pdf,.docx,.pptx,.xlsx,.doc,.ppt" file={file} onFile={setFile} onClear={() => setFile(null)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label>Giảng viên</Label>
          <Input placeholder="VD: TS. Nguyễn Văn A" value={lecturer} onChange={(e) => setLecturer(e.target.value)} />
        </div>
        <div>
          <Label>Mô tả ngắn</Label>
          <Input placeholder="VD: Slide chính thức từ trang web môn" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
      </div>

      <button type="submit"
        className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all active:scale-[0.98]">
        Tạo JSON đóng góp
      </button>
    </form>
  );
};

// ─── Exam Upload Form ─────────────────────────────────────────────────────────
const ExamForm: React.FC<{ courses: { id: string; code: string; name: string }[] }> = ({ courses }) => {
  const [courseId, setCourseId] = useState('');
  const [semester, setSemester] = useState('');
  const [type, setType] = useState<'midterm' | 'final'>('final');
  const [url, setUrl] = useState('');
  const [duration, setDuration] = useState('');
  const [questionCount, setQuestionCount] = useState('');
  const [difficulty, setDifficulty] = useState(0);
  const [openBook, setOpenBook] = useState(false);
  const [lecturer, setLecturer] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!courseId) errs.courseId = 'Vui lòng chọn môn học';
    if (!semester.trim()) errs.semester = 'Vui lòng nhập học kỳ';
    return errs;
  };

  const payload = {
    id: `exam-${genId()}`,
    courseId,
    semester: semester.trim(),
    type,
    ...(url.trim() && { url: url.trim() }),
    ...(duration && { durationMinutes: Number(duration) }),
    ...(questionCount && { questionCount: Number(questionCount) }),
    ...(difficulty > 0 && { difficulty }),
    openBook,
    ...(lecturer && { lecturer }),
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setCourseId(''); setSemester(''); setType('final'); setUrl('');
    setDuration(''); setQuestionCount(''); setDifficulty(0);
    setOpenBook(false); setLecturer(''); setFile(null);
    setSubmitted(false); setErrors({});
  };

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/40 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-violet-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">Đã tạo JSON thành công!</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Copy JSON bên dưới và gửi cho admin.</p>
        </div>
        <JsonPreview data={payload} />
        <button type="button" onClick={handleReset}
          className="w-full py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          Đóng góp đề thi khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <Label required>Môn học</Label>
        <Select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
          <option value="">-- Chọn môn học --</option>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.code} — {c.name}</option>)}
        </Select>
        {errors.courseId && <p className="text-xs text-red-500 mt-1">{errors.courseId}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label required>Học kỳ</Label>
          <Input placeholder="VD: HK241" list="exam-semester-list" value={semester} onChange={(e) => setSemester(e.target.value)} />
          <datalist id="exam-semester-list">{SEMESTER_EXAMPLES.map((s) => <option key={s} value={s} />)}</datalist>
          {errors.semester && <p className="text-xs text-red-500 mt-1">{errors.semester}</p>}
        </div>
        <div>
          <Label required>Loại đề</Label>
          <Select value={type} onChange={(e) => setType(e.target.value as 'midterm' | 'final')}>
            <option value="final">Cuối kỳ (Final)</option>
            <option value="midterm">Giữa kỳ (Midterm)</option>
          </Select>
        </div>
      </div>

      <div>
        <Label>URL đề thi</Label>
        <Input type="url" placeholder="https://drive.google.com/..." value={url} onChange={(e) => setUrl(e.target.value)} />
      </div>

      <div>
        <Label>File đề thi <span className="font-normal text-slate-400">(tuỳ chọn)</span></Label>
        <Dropzone accept=".pdf,.jpg,.jpeg,.png" file={file} onFile={setFile} onClear={() => setFile(null)} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div>
          <Label>Thời gian (phút)</Label>
          <Input type="number" placeholder="90" min="0" max="300" value={duration} onChange={(e) => setDuration(e.target.value)} />
        </div>
        <div>
          <Label>Số câu hỏi</Label>
          <Input type="number" placeholder="30" min="0" max="200" value={questionCount} onChange={(e) => setQuestionCount(e.target.value)} />
        </div>
        <div>
          <Label>Giảng viên</Label>
          <Input placeholder="TS. Nguyễn A" value={lecturer} onChange={(e) => setLecturer(e.target.value)} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Độ khó</Label>
        <StarRating value={difficulty} onChange={setDifficulty} label="Mức độ khó (1–5)" />
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <div className="relative">
          <input type="checkbox" className="sr-only peer" checked={openBook} onChange={(e) => setOpenBook(e.target.checked)} />
          <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded-full peer-checked:bg-indigo-500 transition-colors" />
          <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4" />
        </div>
        <span className="text-sm text-slate-700 dark:text-slate-300">Đề thi mở sách / tài liệu</span>
      </label>

      <button type="submit"
        className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 shadow-lg shadow-violet-500/20 transition-all active:scale-[0.98]">
        Tạo JSON đóng góp
      </button>
    </form>
  );
};

// ─── Review Form ──────────────────────────────────────────────────────────────
const ReviewForm: React.FC<{ courses: { id: string; code: string; name: string }[] }> = ({ courses }) => {
  const [courseId, setCourseId] = useState('');
  const [semester, setSemester] = useState('');
  const [overall, setOverall] = useState(0);
  const [difficulty, setDifficulty] = useState(0);
  const [workload, setWorkload] = useState(0);
  const [materialQuality, setMaterialQuality] = useState(0);
  const [examDifficulty, setExamDifficulty] = useState(0);
  const [comment, setComment] = useState('');
  const [authorTag, setAuthorTag] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!courseId) errs.courseId = 'Vui lòng chọn môn học';
    if (!overall) errs.overall = 'Vui lòng chọn số sao đánh giá tổng quan';
    return errs;
  };

  const payload = {
    id: `rev-${genId()}`,
    courseId,
    overall,
    ...(semester && { semester }),
    ...(difficulty > 0 && { difficulty }),
    ...(workload > 0 && { workload }),
    ...(materialQuality > 0 && { materialQuality }),
    ...(examDifficulty > 0 && { examDifficulty }),
    ...(comment.trim() && { comment: comment.trim() }),
    ...(authorTag.trim() && { authorTag: authorTag.trim() }),
    createdAt: new Date().toISOString().split('T')[0],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setCourseId(''); setSemester(''); setOverall(0); setDifficulty(0);
    setWorkload(0); setMaterialQuality(0); setExamDifficulty(0);
    setComment(''); setAuthorTag('');
    setSubmitted(false); setErrors({});
  };

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/40 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-amber-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">Cảm ơn bạn đã đánh giá!</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Copy JSON bên dưới và gửi cho admin.</p>
        </div>
        <JsonPreview data={payload} />
        <button type="button" onClick={handleReset}
          className="w-full py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          Viết review khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label required>Môn học</Label>
          <Select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
            <option value="">-- Chọn môn học --</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.code} — {c.name}</option>)}
          </Select>
          {errors.courseId && <p className="text-xs text-red-500 mt-1">{errors.courseId}</p>}
        </div>
        <div>
          <Label>Học kỳ đã học</Label>
          <Input placeholder="VD: HK231" list="review-semester-list" value={semester} onChange={(e) => setSemester(e.target.value)} />
          <datalist id="review-semester-list">{SEMESTER_EXAMPLES.map((s) => <option key={s} value={s} />)}</datalist>
        </div>
      </div>

      <div className="glass-panel p-5 rounded-2xl space-y-4">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Đánh giá chi tiết</p>
        <div className="space-y-3.5">
          <StarRating value={overall} onChange={setOverall} label="Tổng quan *" />
          {errors.overall && <p className="text-xs text-red-500 -mt-2">{errors.overall}</p>}
          <StarRating value={difficulty} onChange={setDifficulty} label="Độ khó môn học" />
          <StarRating value={workload} onChange={setWorkload} label="Khối lượng bài tập" />
          <StarRating value={materialQuality} onChange={setMaterialQuality} label="Chất lượng tài liệu" />
          <StarRating value={examDifficulty} onChange={setExamDifficulty} label="Độ khó kỳ thi" />
        </div>
      </div>

      <div>
        <Label>Nhận xét chi tiết</Label>
        <Textarea
          rows={5}
          placeholder="Chia sẻ kinh nghiệm học môn này: cách giảng viên dạy, bài tập lớn, mẹo ôn thi, lưu ý cho các bạn khoá sau..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{comment.length} ký tự</p>
      </div>

      <div>
        <Label>Thông tin người review <span className="font-normal text-slate-400">(tuỳ chọn, ẩn danh)</span></Label>
        <Input placeholder='VD: "K21 - Đạt A", "Khóa 2022"' value={authorTag} onChange={(e) => setAuthorTag(e.target.value)} />
      </div>

      <button type="submit"
        className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-lg shadow-amber-500/20 transition-all active:scale-[0.98]">
        Tạo JSON đóng góp
      </button>
    </form>
  );
};

// ─── Main Page ─────────────────────────────────────────────────────────────────
const TABS: { id: UploadTab; label: string; icon: React.ReactNode; color: string }[] = [
  { id: 'document', label: 'Tài liệu', icon: <FileText className="w-4 h-4" />, color: 'text-indigo-500' },
  { id: 'exam', label: 'Đề thi', icon: <ClipboardList className="w-4 h-4" />, color: 'text-violet-500' },
  { id: 'review', label: 'Review', icon: <MessageSquare className="w-4 h-4" />, color: 'text-amber-500' },
];

export const UploadPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<UploadTab>('document');
  const { courses } = useData();

  const courseOptions = courses.map((c) => ({ id: c.id, code: c.code, name: c.name }));

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-8">
      {/* Hero */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-700">
          <Upload className="w-4 h-4 text-indigo-500" />
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
            Đóng góp cộng đồng
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Chia sẻ tài nguyên học tập
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          Đóng góp tài liệu, đề thi cũ và review môn học để giúp các bạn sinh viên khoá sau.
        </p>
      </div>

      <MvpCallout />

      {/* Tabs */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="flex border-b border-slate-200 dark:border-slate-800">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              id={`upload-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-all
                ${activeTab === tab.id
                  ? `${tab.color} border-b-2 border-current bg-slate-50 dark:bg-slate-800/60`
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/30'
                }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
        <div className="p-6">
          {activeTab === 'document' && <DocumentForm courses={courseOptions} />}
          {activeTab === 'exam' && <ExamForm courses={courseOptions} />}
          {activeTab === 'review' && <ReviewForm courses={courseOptions} />}
        </div>
      </div>

      {/* How it works */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-slate-500" />
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Quy trình đóng góp</p>
        </div>
        <ol className="space-y-3">
          {[
            'Điền form bên trên với thông tin tài liệu / đề thi / review của bạn.',
            'Upload file lên Google Drive và đặt quyền "Bất kỳ ai có link" có thể xem.',
            'Paste link Google Drive vào trường URL.',
            'Bấm "Tạo JSON", copy JSON và gửi cho admin qua nhóm Telegram / email.',
            'Admin kiểm duyệt và cập nhật lên hệ thống trong vòng 1–2 ngày.',
          ].map((text, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-indigo-500 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-400">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default UploadPage;
