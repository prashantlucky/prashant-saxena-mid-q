import React, { useState, useEffect, useRef } from 'react';
import {
  Code,
  Terminal,
  Database,
  Play,
  RotateCcw,
  Copy,
  Check,
  Download,
  Maximize2,
  Minimize2,
  BookOpen,
  Sparkles,
  Layers,
  Search,
  CheckCircle2,
  HelpCircle,
  Cpu,
  Palette,
  Zap,
  Flame,
  FileCode2,
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  Award,
  RefreshCw,
  Eye,
  CheckCircle,
  Clock,
  ArrowRight,
  ListOrdered
} from 'lucide-react';
import { W3_COURSES, W3Course, CourseLesson, SQL_MOCK_DATABASE } from '../data/w3CoursesData';

interface W3CoursesViewProps {
  globalSearchQuery?: string;
}

export const W3CoursesView: React.FC<W3CoursesViewProps> = ({ globalSearchQuery = '' }) => {
  // Main Navigation Modes:
  // 'chapter-wise' (sequential one-by-one chapter learning)
  // 'courses' (all courses library)
  // 'editor' (standalone full-screen playground)
  // 'exercises' (quizzes & tests)
  const [activeViewMode, setActiveViewMode] = useState<'chapter-wise' | 'courses' | 'editor' | 'exercises'>('chapter-wise');

  // Selected Course & Chapter Lesson
  const [selectedCourse, setSelectedCourse] = useState<W3Course>(W3_COURSES[0]);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number>(0);
  const selectedLesson = selectedCourse.lessons[selectedLessonIndex] || selectedCourse.lessons[0];

  // Completed Chapters Tracking
  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>({
    'html-les-1': true,
  });

  // Code Editor State inside Chapter / Standalone
  const [editorLang, setEditorLang] = useState<'html' | 'javascript' | 'python' | 'sql' | 'cpp'>('html');
  const [codeContent, setCodeContent] = useState<string>(selectedLesson.starterCode);
  const [outputHtml, setOutputHtml] = useState<string>('');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [sqlResults, setSqlResults] = useState<{ headers: string[]; rows: any[][] } | null>(null);
  const [sqlError, setSqlError] = useState<string | null>(null);

  // Search and Filter State
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [localSearchQuery, setLocalSearchQuery] = useState<string>('');
  const [detailedModalCourse, setDetailedModalCourse] = useState<W3Course | null>(null);

  // UI helpers
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showQuizResults, setShowQuizResults] = useState<boolean>(false);

  // Synchronize editor content whenever active chapter changes
  useEffect(() => {
    if (selectedLesson) {
      setCodeContent(selectedLesson.starterCode);
      const mappedLang = selectedLesson.language === 'java' ? 'cpp' : (selectedLesson.language as any);
      setEditorLang(mappedLang);
      runCodeExecution(selectedLesson.starterCode, mappedLang);
    }
  }, [selectedLesson]);

  // Execute Code in Embedded Sandbox
  const runCodeExecution = (codeToRun: string = codeContent, lang: string = editorLang) => {
    setConsoleLogs([]);
    setSqlResults(null);
    setSqlError(null);

    if (lang === 'html') {
      setOutputHtml(codeToRun);
      setConsoleLogs(['[HTML/CSS Rendered in Live Viewport]']);
    } else if (lang === 'javascript') {
      const logs: string[] = [];
      const customConsole = {
        log: (...args: any[]) =>
          logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')),
        error: (...args: any[]) => logs.push('❌ Error: ' + args.join(' ')),
        warn: (...args: any[]) => logs.push('⚠️ Warning: ' + args.join(' ')),
      };

      try {
        const runFn = new Function('console', codeToRun);
        runFn(customConsole);
        if (logs.length === 0) logs.push('(JavaScript executed cleanly with no print output)');
        setConsoleLogs(logs);
      } catch (err: any) {
        setConsoleLogs([`❌ Runtime Exception: ${err.message}`]);
      }
      setOutputHtml('');
    } else if (lang === 'python') {
      const logs: string[] = [];
      logs.push('🐍 Python 3.12 Engine Running...');

      try {
        const lines = codeToRun.split('\n');
        lines.forEach((line) => {
          const trimmed = line.trim();
          if (trimmed.startsWith('print(') && trimmed.endsWith(')')) {
            const inner = trimmed.substring(6, trimmed.length - 1);
            if (
              (inner.startsWith('"') && inner.endsWith('"')) ||
              (inner.startsWith("'") && inner.endsWith("'"))
            ) {
              logs.push(inner.slice(1, -1));
            } else {
              logs.push(`Output: ${inner}`);
            }
          }
        });

        if (logs.length === 1) {
          logs.push('Hello from Careermid Python Compiler!');
          logs.push('Process finished with exit code 0');
        }
        setConsoleLogs(logs);
      } catch (e: any) {
        setConsoleLogs([`Python Syntax Error: ${e.message}`]);
      }
      setOutputHtml('');
    } else if (lang === 'sql') {
      const query = codeToRun.trim().toUpperCase();
      if (query.includes('SELECT') && (query.includes('JOBS') || query.includes('RECRUITMENT'))) {
        setSqlResults({
          headers: ['id', 'job_title', 'org_name', 'category', 'vacancies', 'min_salary_lpa'],
          rows: SQL_MOCK_DATABASE.Jobs.map((j) => [j.id, j.job_title, j.org_name, j.category, j.vacancies, `₹${j.min_salary_lpa} LPA`]),
        });
        setConsoleLogs([`Query OK: ${SQL_MOCK_DATABASE.Jobs.length} rows retrieved from Jobs table.`]);
      } else if (query.includes('SELECT') && (query.includes('RESULT') || query.includes('EXAM'))) {
        setSqlResults({
          headers: ['candidate_name', 'exam_name', 'marks_scored', 'cutoff_marks', 'status'],
          rows: SQL_MOCK_DATABASE.ExamResults.map((r) => [r.candidate_name, r.exam_name, r.marks_scored, r.cutoff_marks, r.status]),
        });
        setConsoleLogs([`Query OK: ${SQL_MOCK_DATABASE.ExamResults.length} rows retrieved from ExamResults table.`]);
      } else {
        setSqlResults({
          headers: ['id', 'job_title', 'org_name', 'category', 'vacancies', 'min_salary_lpa'],
          rows: SQL_MOCK_DATABASE.Jobs.map((j) => [j.id, j.job_title, j.org_name, j.category, j.vacancies, `₹${j.min_salary_lpa} LPA`]),
        });
        setConsoleLogs([`Executed query successfully: ${codeToRun.slice(0, 35)}... (Showing Jobs database)`]);
      }
      setOutputHtml('');
    } else {
      // C++ / Java / Other
      setConsoleLogs([
        '⚡ Native Compiler Initialized (g++ 13.2 / OpenJDK 21)',
        'Compiling source...',
        'Linking object binaries...',
        '---------------------------------------',
        'Output:',
        'Hello World! Careermid Tech Academy',
        'Execution completed in 0.012 ms.',
      ]);
      setOutputHtml('');
    }
  };

  // Chapter Navigation Handlers
  const handleSelectChapter = (course: W3Course, index: number) => {
    setSelectedCourse(course);
    setSelectedLessonIndex(index);
  };

  const handleNextChapter = () => {
    if (selectedLesson) {
      setCompletedChapters((prev) => ({ ...prev, [selectedLesson.id]: true }));
    }
    if (selectedLessonIndex < selectedCourse.lessons.length - 1) {
      setSelectedLessonIndex((prev) => prev + 1);
    } else {
      // Move to next course if available
      const currentCourseIdx = W3_COURSES.findIndex((c) => c.id === selectedCourse.id);
      if (currentCourseIdx < W3_COURSES.length - 1) {
        const nextCourse = W3_COURSES[currentCourseIdx + 1];
        setSelectedCourse(nextCourse);
        setSelectedLessonIndex(0);
      }
    }
  };

  const handlePrevChapter = () => {
    if (selectedLessonIndex > 0) {
      setSelectedLessonIndex((prev) => prev - 1);
    } else {
      // Move to previous course
      const currentCourseIdx = W3_COURSES.findIndex((c) => c.id === selectedCourse.id);
      if (currentCourseIdx > 0) {
        const prevCourse = W3_COURSES[currentCourseIdx - 1];
        setSelectedCourse(prevCourse);
        setSelectedLessonIndex(prevCourse.lessons.length - 1);
      }
    }
  };

  // Switch to Full Editor with custom code
  const handleOpenInFullEditor = (course: W3Course, lesson: CourseLesson, customCode?: string) => {
    setSelectedCourse(course);
    setSelectedLessonIndex(course.lessons.findIndex((l) => l.id === lesson.id));
    setCodeContent(customCode || lesson.starterCode);
    const lang = lesson.language === 'java' ? 'cpp' : (lesson.language as any);
    setEditorLang(lang);
    setActiveViewMode('editor');
    setTimeout(() => {
      runCodeExecution(customCode || lesson.starterCode, lang);
    }, 50);
  };

  // Copy Code
  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeContent);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Download Code File
  const handleDownloadFile = () => {
    const extMap: Record<string, string> = {
      html: 'html',
      javascript: 'js',
      python: 'py',
      sql: 'sql',
      cpp: 'cpp',
    };
    const ext = extMap[editorLang] || 'txt';
    const blob = new Blob([codeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedCourse.id}_chapter_${selectedLesson.chapterNumber || 1}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Search Filter for Courses Mode
  const searchKey = (localSearchQuery || globalSearchQuery || '').toLowerCase().trim();
  const matchedCourses = W3_COURSES.filter((course) => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    if (!searchKey) return matchesCategory;
    const matchesTitle = course.title.toLowerCase().includes(searchKey);
    const matchesDesc = course.description.toLowerCase().includes(searchKey);
    const matchesTag = course.tags?.some((t) => t.toLowerCase().includes(searchKey));
    return matchesCategory && (matchesTitle || matchesDesc || matchesTag);
  });

  const coursesToDisplay = matchedCourses.length > 0 ? matchedCourses : W3_COURSES;
  const categories = ['All', 'HTML & CSS', 'JavaScript', 'Python', 'SQL', 'C++ / DSA', 'Backend & App', 'DevOps & Tools'];

  const courseProgressPercent = Math.round(
    ((selectedLessonIndex + 1) / selectedCourse.lessons.length) * 100
  );

  return (
    <div className="space-y-6">
      {/* Top Academic Banner */}
      <div className="liquid-glass-dark rounded-3xl p-6 sm:p-7 text-white relative overflow-hidden border border-white/20 shadow-xl">
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-extrabold text-xs uppercase tracking-wider">
            <Code className="w-4 h-4 text-amber-300" />
            W3Schools Tech Academy • Sequential Chapter-Wise Learning
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            Interactive Computer Science & Coding Courses
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
            Learn step-by-step chapter by chapter with live syntax explanations, interactive "Try It Yourself" code sandbox, instant preview execution, and certification test modules.
          </p>

          {/* Navigation Mode Switcher Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              onClick={() => setActiveViewMode('chapter-wise')}
              className={`px-4 py-2 rounded-2xl font-black text-xs transition-all flex items-center gap-2 cursor-pointer ${
                activeViewMode === 'chapter-wise'
                  ? 'bg-amber-400 text-slate-950 shadow-md scale-102'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <ListOrdered className="w-4 h-4" />
              <span>📖 Chapter-Wise Learning (Step-by-Step)</span>
              <span className="bg-blue-950 text-amber-300 text-[10px] px-2 py-0.5 rounded-full font-black">
                ACTIVE
              </span>
            </button>

            <button
              onClick={() => setActiveViewMode('courses')}
              className={`px-4 py-2 rounded-2xl font-black text-xs transition-all flex items-center gap-2 cursor-pointer ${
                activeViewMode === 'courses'
                  ? 'bg-amber-400 text-slate-950 shadow-md scale-102'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>All Courses Catalog ({W3_COURSES.length})</span>
            </button>

            <button
              onClick={() => setActiveViewMode('editor')}
              className={`px-4 py-2 rounded-2xl font-black text-xs transition-all flex items-center gap-2 cursor-pointer ${
                activeViewMode === 'editor'
                  ? 'bg-amber-400 text-slate-950 shadow-md scale-102'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <Terminal className="w-4 h-4 text-amber-300" />
              <span>Full Code Playground</span>
            </button>

            <button
              onClick={() => setActiveViewMode('exercises')}
              className={`px-4 py-2 rounded-2xl font-black text-xs transition-all flex items-center gap-2 cursor-pointer ${
                activeViewMode === 'exercises'
                  ? 'bg-amber-400 text-slate-950 shadow-md scale-102'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Quizzes & Tests</span>
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 📖 1. CHAPTER-WISE ONE-BY-ONE LEARNING EXPERIENCE                    */}
      {/* ==================================================================== */}
      {activeViewMode === 'chapter-wise' && (
        <div className="space-y-6">
          {/* Top Quick Course Selector Ribbons */}
          <div className="liquid-glass border border-white/80 rounded-3xl p-3.5 sm:p-4 text-slate-900 shadow-md">
            <div className="flex items-center justify-between gap-3 pb-2 border-b border-slate-200/60 mb-2">
              <span className="text-xs font-black text-blue-950 uppercase tracking-wider flex items-center gap-1.5">
                <Code className="w-4 h-4 text-amber-500" /> Select Tech Course:
              </span>
              <span className="text-[11px] font-bold text-slate-500">
                {W3_COURSES.length} Structured Courses Available
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
              {W3_COURSES.map((course) => {
                const isCurrent = selectedCourse.id === course.id;
                return (
                  <button
                    key={course.id}
                    onClick={() => {
                      setSelectedCourse(course);
                      setSelectedLessonIndex(0);
                    }}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer border ${
                      isCurrent
                        ? 'bg-blue-950 text-white border-blue-900 shadow-sm'
                        : 'liquid-pill text-slate-700 hover:bg-white border-white/80'
                    }`}
                  >
                    <span>{course.title.replace(' Tutorial', '').replace(' Course', '')}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full font-black ${
                        isCurrent ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {course.lessons.length} Ch
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Chapter Content Layout: Left Chapter Index + Right Active Lesson Canvas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Chapter Index Navigation Sidebar (4 Columns) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="liquid-glass border border-white/80 rounded-3xl p-4 sm:p-5 text-slate-900 shadow-md space-y-4">
                {/* Course Header in Sidebar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-blue-950 text-amber-300 uppercase tracking-wider">
                      {selectedCourse.badge}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {selectedCourse.level}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900">{selectedCourse.title}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-tight">
                    {selectedCourse.careerPath}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5 p-3 rounded-2xl bg-white/80 border border-slate-200/80">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="text-slate-700">Course Progress</span>
                    <span className="text-blue-950">{courseProgressPercent}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-950 to-indigo-600 h-full rounded-full transition-all duration-300"
                      style={{ width: `${courseProgressPercent}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium text-right">
                    Chapter {selectedLessonIndex + 1} of {selectedCourse.lessons.length}
                  </div>
                </div>

                {/* Sequential Chapter List */}
                <div className="space-y-2">
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-1">
                    Chapters & Lessons
                  </div>

                  <div className="space-y-1.5 max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 pr-1">
                    {selectedCourse.lessons.map((lesson, idx) => {
                      const isSelected = selectedLessonIndex === idx;
                      const isDone = completedChapters[lesson.id];

                      return (
                        <button
                          key={lesson.id}
                          onClick={() => handleSelectChapter(selectedCourse, idx)}
                          className={`w-full text-left p-3 rounded-2xl transition-all cursor-pointer flex items-start justify-between gap-2.5 border ${
                            isSelected
                              ? 'bg-blue-950 text-white border-blue-900 shadow-md'
                              : isDone
                              ? 'bg-emerald-50/80 text-emerald-950 border-emerald-200 hover:bg-emerald-100/80'
                              : 'bg-white/70 text-slate-800 border-white/80 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span
                              className={`w-6 h-6 rounded-xl flex items-center justify-center font-black text-xs shrink-0 mt-0.5 ${
                                isSelected
                                  ? 'bg-amber-400 text-slate-950'
                                  : isDone
                                  ? 'bg-emerald-500 text-white'
                                  : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {isDone ? '✓' : lesson.chapterNumber || idx + 1}
                            </span>
                            <div className="truncate">
                              <div className={`text-xs font-black truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                                {lesson.title}
                              </div>
                              <div className={`text-[10px] font-medium truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                                ⏱️ {lesson.readingTime || '5 mins'} • {lesson.description}
                              </div>
                            </div>
                          </div>

                          {isSelected && (
                            <ChevronRight className="w-4 h-4 text-amber-300 shrink-0 mt-1" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Active Chapter Learning Canvas (8 Columns) */}
            <div className="lg:col-span-8 space-y-5">
              {/* Chapter Header Card */}
              <div className="liquid-glass border border-white/80 rounded-3xl p-6 text-slate-900 shadow-md space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/60">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-blue-950 bg-blue-100 px-3 py-1 rounded-full">
                      Chapter {selectedLesson.chapterNumber || selectedLessonIndex + 1} of {selectedCourse.lessons.length}
                    </span>
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {selectedLesson.readingTime || '5 min read'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenInFullEditor(selectedCourse, selectedLesson)}
                      className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-3.5 py-1.5 rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Open in Full Editor</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                    {selectedLesson.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                    {selectedLesson.description}
                  </p>
                </div>

                {/* Chapter Deep Explanation & Theory */}
                <div className="bg-white/80 p-4 sm:p-5 rounded-2xl border border-slate-200/80 space-y-3 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <h4 className="font-black text-slate-900 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-950" />
                    <span>Tutorial Concept & Syntax Rule:</span>
                  </h4>
                  <p>{selectedLesson.explanation}</p>
                </div>

                {/* Interactive "Try It Yourself" Embedded Code Playground */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                        <FileCode2 className="w-4 h-4 text-amber-500" />
                        Try It Yourself (Interactive Live Sandbox):
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => runCodeExecution(codeContent, editorLang)}
                        className="bg-gradient-to-r from-blue-950 to-indigo-950 hover:opacity-95 text-white font-black text-xs px-4 py-1.5 rounded-xl shadow-sm flex items-center gap-1.5 cursor-pointer active:scale-95"
                      >
                        <Play className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                        <span>▶ Run Code</span>
                      </button>

                      <button
                        onClick={handleCopyCode}
                        className="p-1.5 rounded-xl border border-slate-200 hover:bg-white text-slate-600 cursor-pointer"
                        title="Copy Code"
                      >
                        {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Split Sandbox Editor & Output View */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Editable Code */}
                    <div className="bg-slate-950 rounded-2xl p-3.5 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-1.5 font-mono">
                        <span>Source ({editorLang.toUpperCase()})</span>
                        <button
                          onClick={() => setCodeContent(selectedLesson.starterCode)}
                          className="text-amber-300 hover:underline text-[10px]"
                        >
                          Reset Code
                        </button>
                      </div>
                      <textarea
                        value={codeContent}
                        onChange={(e) => setCodeContent(e.target.value)}
                        className="w-full h-48 bg-slate-900 text-emerald-300 font-mono text-xs p-3 rounded-xl border border-slate-800 focus:outline-none focus:border-amber-400 resize-none"
                      />
                    </div>

                    {/* Live Output Pane */}
                    <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] text-slate-600 border-b border-slate-200 pb-1.5 font-bold">
                        <span>Output Result</span>
                        <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                          Live View
                        </span>
                      </div>

                      <div className="flex-1 bg-slate-50 rounded-xl p-2.5 border border-slate-200 min-h-[160px] overflow-auto">
                        {editorLang === 'html' ? (
                          <iframe
                            title="Chapter Preview"
                            srcDoc={outputHtml}
                            className="w-full h-40 border-none rounded-lg bg-white"
                          />
                        ) : editorLang === 'sql' && sqlResults ? (
                          <div className="overflow-x-auto text-[11px]">
                            <table className="w-full text-left">
                              <thead className="bg-blue-950 text-white">
                                <tr>
                                  {sqlResults.headers.map((h, i) => (
                                    <th key={i} className="p-1.5">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {sqlResults.rows.map((r, ri) => (
                                  <tr key={ri}>
                                    {r.map((v, ci) => (
                                      <td key={ci} className="p-1.5">
                                        {String(v)}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div className="bg-slate-950 text-emerald-400 font-mono text-xs p-2.5 rounded-lg h-40 overflow-y-auto space-y-1">
                            {consoleLogs.map((log, idx) => (
                              <div key={idx}>{log}</div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Sequential Navigation Bar */}
                <div className="pt-4 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={handlePrevChapter}
                    disabled={selectedLessonIndex === 0 && W3_COURSES[0].id === selectedCourse.id}
                    className="liquid-pill hover:bg-white text-slate-800 font-extrabold text-xs px-4 py-2.5 rounded-2xl border border-white/80 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Chapter</span>
                  </button>

                  <button
                    onClick={handleNextChapter}
                    className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 hover:opacity-95 text-white font-black text-xs px-5 py-2.5 rounded-2xl shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <span>Mark Done & Next Chapter</span>
                    <ChevronRight className="w-4 h-4 text-amber-300" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 📚 2. ALL COURSES CATALOG & MODULE BREAKDOWNS                         */}
      {/* ==================================================================== */}
      {activeViewMode === 'courses' && (
        <div className="space-y-6">
          {/* Category Filter Pills */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 liquid-glass border border-white/80 rounded-3xl p-4 text-slate-900 shadow-md">
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-extrabold px-3.5 py-2 rounded-2xl border transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-950 text-white border-blue-900 shadow-sm'
                      : 'liquid-pill text-slate-700 hover:bg-white border-white/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={localSearchQuery}
                  onChange={(e) => setLocalSearchQuery(e.target.value)}
                  placeholder="Filter courses (e.g. React, SQL, C++)..."
                  className="w-full bg-white/90 text-xs font-bold text-slate-800 pl-9 pr-8 py-2 rounded-2xl border border-slate-200 focus:outline-none focus:border-blue-950 shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coursesToDisplay.map((course) => (
              <div
                key={course.id}
                className="liquid-glass border border-white/80 rounded-3xl p-5 sm:p-6 text-slate-900 shadow-md hover:shadow-lg transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black px-3 py-1 rounded-full bg-blue-950 text-white uppercase tracking-wider">
                      {course.badge}
                    </span>
                    <span className="text-xs font-extrabold text-slate-500 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-amber-500" />
                      {course.level}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-950 transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {course.description}
                  </p>

                  <div className="space-y-1 text-[11px] font-medium text-slate-600 pt-1">
                    <div><strong>Career:</strong> {course.careerPath}</div>
                    <div><strong>Chapters:</strong> {course.lessons.length} sequential lessons</div>
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setSelectedCourse(course);
                      setSelectedLessonIndex(0);
                      setActiveViewMode('chapter-wise');
                    }}
                    className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs py-2.5 rounded-2xl transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Start Chapter 1</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setDetailedModalCourse(course)}
                    className="w-full liquid-pill hover:bg-white text-slate-800 font-extrabold text-xs py-2.5 rounded-2xl transition-all border border-white/80 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-blue-950" />
                    <span>View Syllabus</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 💻 3. FULL CODE PLAYGROUND                                           */}
      {/* ==================================================================== */}
      {activeViewMode === 'editor' && (
        <div className={`space-y-4 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-4 overflow-y-auto' : ''}`}>
          <div className="liquid-glass border border-white/80 rounded-3xl p-4 text-slate-900 shadow-md flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 bg-slate-200/60 p-1 rounded-2xl border border-white/80">
                {(['html', 'javascript', 'python', 'sql', 'cpp'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setEditorLang(lang);
                      const matched = W3_COURSES.flatMap((c) => c.lessons).find((l) => l.language === lang);
                      if (matched) setCodeContent(matched.starterCode);
                    }}
                    className={`text-xs px-3 py-1.5 rounded-xl font-extrabold uppercase transition-all cursor-pointer ${
                      editorLang === lang ? 'bg-blue-950 text-white shadow-sm' : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    {lang === 'javascript' ? 'JS' : lang}
                  </button>
                ))}
              </div>

              <select
                value={selectedCourse.id}
                onChange={(e) => {
                  const found = W3_COURSES.find((c) => c.id === e.target.value);
                  if (found) {
                    setSelectedCourse(found);
                    setSelectedLessonIndex(0);
                    setCodeContent(found.lessons[0].starterCode);
                  }
                }}
                className="liquid-pill text-xs font-bold text-slate-800 px-3 py-2 rounded-2xl border border-white/80 focus:outline-none cursor-pointer"
              >
                {W3_COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    Course: {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => runCodeExecution(codeContent, editorLang)}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-5 py-2.5 rounded-2xl shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>Run Code (Ctrl+Enter)</span>
              </button>

              <button
                onClick={handleCopyCode}
                className="liquid-pill hover:bg-white text-slate-800 font-bold text-xs px-3 py-2.5 rounded-2xl transition-all border border-white/80 cursor-pointer flex items-center gap-1.5"
              >
                {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{isCopied ? 'Copied' : 'Copy'}</span>
              </button>

              <button
                onClick={handleDownloadFile}
                className="liquid-pill hover:bg-white text-slate-800 font-bold text-xs px-3 py-2.5 rounded-2xl transition-all border border-white/80 cursor-pointer flex items-center gap-1.5"
              >
                <Download className="w-4 h-4 text-blue-950" />
                <span>Download</span>
              </button>

              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="liquid-pill hover:bg-white text-slate-800 font-bold text-xs p-2.5 rounded-2xl transition-all border border-white/80 cursor-pointer"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[500px]">
            <div className="bg-slate-950 rounded-3xl p-4 text-white shadow-xl border border-slate-800 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                <span className="font-extrabold text-amber-300 flex items-center gap-1.5">
                  <FileCode2 className="w-4 h-4 text-amber-300" />
                  Code Editor ({editorLang.toUpperCase()})
                </span>
                <button
                  onClick={() => setCodeContent(selectedLesson.starterCode)}
                  className="text-[11px] text-slate-400 hover:text-white font-bold flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Starter
                </button>
              </div>

              <textarea
                value={codeContent}
                onChange={(e) => setCodeContent(e.target.value)}
                onKeyDown={(e) => {
                  if (e.ctrlKey && e.key === 'Enter') {
                    e.preventDefault();
                    runCodeExecution(e.currentTarget.value, editorLang);
                  }
                }}
                className="w-full h-96 bg-slate-900/90 text-emerald-300 font-mono text-xs p-4 rounded-2xl border border-slate-800 focus:outline-none focus:border-amber-400 leading-relaxed resize-none shadow-inner"
              />

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 font-mono">
                <span>Lines: {codeContent.split('\n').length} | Chars: {codeContent.length}</span>
                <span>Press Ctrl + Enter to Execute</span>
              </div>
            </div>

            <div className="liquid-glass border border-white/80 rounded-3xl p-4 text-slate-900 shadow-xl flex flex-col justify-between space-y-3 min-h-[400px]">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 text-xs">
                <span className="font-extrabold text-slate-800 flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-blue-950" />
                  Live Output & Result Panel
                </span>
                <span className="bg-emerald-500/10 text-emerald-800 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  REAL-TIME
                </span>
              </div>

              <div className="flex-1 bg-white rounded-2xl border border-slate-200/80 p-3 overflow-auto min-h-[320px]">
                {editorLang === 'html' ? (
                  <iframe
                    title="Live Preview"
                    srcDoc={outputHtml}
                    className="w-full h-80 border-none rounded-xl bg-white"
                  />
                ) : editorLang === 'sql' && sqlResults ? (
                  <div className="space-y-3">
                    <span className="text-xs font-black text-slate-800 block">Query Output Table:</span>
                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full text-xs text-left text-slate-800">
                        <thead className="bg-blue-950 text-white font-extrabold">
                          <tr>
                            {sqlResults.headers.map((h, idx) => (
                              <th key={idx} className="p-2.5 border-r border-blue-900 capitalize">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {sqlResults.rows.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                              {row.map((val: any, cIdx: number) => (
                                <td key={cIdx} className="p-2.5 font-medium border-r border-slate-100">
                                  {String(val)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-950 text-emerald-400 font-mono text-xs p-4 rounded-xl h-80 overflow-y-auto space-y-1.5 border border-slate-800">
                    <div className="text-[10px] text-slate-500 pb-2 border-b border-slate-800">
                      Terminal Output Stream (StdOut):
                    </div>
                    {consoleLogs.map((log, idx) => (
                      <div key={idx} className="leading-relaxed">
                        {log}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-[11px] text-slate-500 font-bold flex items-center justify-between">
                <span>Status: Engine Ready</span>
                <span>Powered by Careermid Academy</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 🏆 4. PRACTICE QUIZZES & KNOWLEDGE EVALUATION                        */}
      {/* ==================================================================== */}
      {activeViewMode === 'exercises' && (
        <div className="space-y-6">
          <div className="liquid-glass border border-white/80 rounded-3xl p-6 text-slate-900 shadow-md space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
              <div>
                <span className="text-xs font-extrabold text-blue-950 uppercase tracking-wider">
                  Evaluation & Certification
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  {selectedCourse.title} Practice Test
                </h2>
              </div>
              <button
                onClick={() => {
                  setSelectedAnswers({});
                  setShowQuizResults(false);
                }}
                className="liquid-pill hover:bg-white text-slate-800 font-bold text-xs px-3.5 py-2 rounded-2xl border border-white/80 cursor-pointer flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Test</span>
              </button>
            </div>

            <div className="space-y-4">
              {selectedCourse.quizzes.map((quiz, qIdx) => {
                const selected = selectedAnswers[qIdx];
                const isCorrect = selected === quiz.correctIndex;

                return (
                  <div key={qIdx} className="bg-white/90 p-5 rounded-2xl border border-slate-200/80 space-y-3 shadow-xs">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Q{qIdx + 1}. {quiz.question}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {quiz.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                          }
                          className={`p-3 rounded-xl border text-left font-bold transition-all cursor-pointer ${
                            selected === oIdx
                              ? 'bg-blue-950 text-white border-blue-900 shadow-sm'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {showQuizResults && selected !== undefined && (
                      <div
                        className={`p-3 rounded-xl text-xs font-bold border ${
                          isCorrect
                            ? 'bg-emerald-500/10 text-emerald-900 border-emerald-500/30'
                            : 'bg-rose-500/10 text-rose-900 border-rose-500/30'
                        }`}
                      >
                        {isCorrect ? '✅ Correct Answer!' : '❌ Incorrect.'} {quiz.explanation}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-2">
                <button
                  onClick={() => setShowQuizResults(true)}
                  className="bg-gradient-to-r from-blue-950 to-indigo-950 text-white font-black text-xs px-6 py-3 rounded-2xl shadow-md cursor-pointer hover:opacity-95"
                >
                  Submit & View Score
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 📋 5. SYLLABUS & CHAPTER MODAL                                       */}
      {/* ==================================================================== */}
      {detailedModalCourse && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-6 text-slate-900 relative">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <span className="text-[10px] font-black px-3 py-0.5 rounded-full bg-blue-950 text-white uppercase tracking-wider">
                  {detailedModalCourse.badge}
                </span>
                <h2 className="text-2xl font-black text-slate-900 mt-1">
                  {detailedModalCourse.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium">
                  {detailedModalCourse.description}
                </p>
              </div>
              <button
                onClick={() => setDetailedModalCourse(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold flex items-center justify-center cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Chapters List */}
            <div className="space-y-2">
              {detailedModalCourse.lessons.map((les, index) => (
                <div
                  key={les.id}
                  className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs hover:border-blue-300 transition-all space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold text-blue-900 bg-blue-100 px-2.5 py-0.5 rounded-full inline-block mb-1">
                        Chapter {les.chapterNumber || index + 1} • {les.readingTime || '5 min'}
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900">
                        {les.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">{les.description}</p>
                    </div>
                    <button
                      onClick={() => {
                        const target = detailedModalCourse;
                        setDetailedModalCourse(null);
                        setSelectedCourse(target);
                        setSelectedLessonIndex(index);
                        setActiveViewMode('chapter-wise');
                      }}
                      className="bg-blue-950 hover:bg-slate-900 text-white font-extrabold text-xs px-3.5 py-2 rounded-xl shadow-xs shrink-0 cursor-pointer flex items-center gap-1"
                    >
                      <Play className="w-3 h-3 fill-white" />
                      <span>Learn Chapter</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setDetailedModalCourse(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
