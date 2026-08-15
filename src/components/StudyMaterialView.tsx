import React, { useState } from 'react';
import {
  BookOpen,
  Download,
  FileText,
  Search,
  Star,
  CheckCircle2,
  Bookmark,
  Eye,
  X,
  Sparkles,
  Share2,
  Award,
  Filter,
  FileCheck2,
  Zap,
  Tag,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Copy,
  Check,
  Lightbulb,
  SlidersHorizontal,
  Flame
} from 'lucide-react';
import { StudyMaterial, StudyMaterialType } from '../types';

interface StudyMaterialViewProps {
  materials: StudyMaterial[];
  globalSearchQuery: string;
}

interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const SAMPLE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    category: 'General Aptitude (Quant)',
    question: 'A train 240 m long passes a pole in 24 seconds. How long will it take to pass a platform 650 m long?',
    options: ['89 seconds', '100 seconds', '72 seconds', '65 seconds'],
    correctIndex: 0,
    explanation: 'Speed of train = 240 / 24 = 10 m/s. Total distance to cross platform = 240 + 650 = 890 m. Time = 890 / 10 = 89 seconds.'
  },
  {
    id: 'q-2',
    category: 'Indian Polity & Constitution',
    question: 'Which Constitutional Amendment Act is known as the "Mini-Constitution" of India?',
    options: ['44th Amendment Act 1978', '42nd Amendment Act 1976', '86th Amendment Act 2002', '73rd Amendment Act 1992'],
    correctIndex: 1,
    explanation: 'The 42nd Constitutional Amendment Act of 1976 made extensive changes to the Indian Constitution, including adding Socialist, Secular, and Integrity to the Preamble.'
  },
  {
    id: 'q-3',
    category: 'Software & Tech (DSA)',
    question: 'What is the average and worst-case time complexity of searching in a balanced Binary Search Tree (AVL / Red-Black Tree)?',
    options: ['O(1) average, O(n) worst', 'O(log n) average and worst', 'O(n) average and worst', 'O(n log n)'],
    correctIndex: 1,
    explanation: 'Balanced BSTs maintain height O(log n) through rotations, guaranteeing O(log n) search, insert, and delete in both average and worst cases.'
  },
  {
    id: 'q-4',
    category: 'Current Affairs & Govt Policies',
    question: 'Which organisation in India periodically determines the policy Repo Rate and Reverse Repo Rate under the Monetary Policy Framework?',
    options: ['NITI Aayog', 'Securities and Exchange Board of India (SEBI)', 'Monetary Policy Committee (MPC) of RBI', 'Finance Commission of India'],
    correctIndex: 2,
    explanation: 'The Monetary Policy Committee (MPC) of the Reserve Bank of India (RBI) is the statutory body entrusted with fixing the benchmark repo rate to contain inflation.'
  },
  {
    id: 'q-5',
    category: 'Banking & Financial Awareness',
    question: 'Under the Deposit Insurance and Credit Guarantee Corporation (DICGC) Act, each depositor in a bank is insured up to what maximum amount?',
    options: ['₹1,00,000', '₹2,50,000', '₹5,00,000', '₹10,00,000'],
    correctIndex: 2,
    explanation: 'DICGC provides insurance cover up to a maximum of ₹5 Lakh (Principal + Interest) per depositor per bank in case of bank liquidation or moratorium.'
  }
];

export const StudyMaterialView: React.FC<StudyMaterialViewProps> = ({
  materials,
  globalSearchQuery
}) => {
  const [activeTabMode, setActiveTabMode] = useState<'materials' | 'quiz'>('materials');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'newest'>('popular');
  const [localQuery, setLocalQuery] = useState<string>('');
  const [previewMaterial, setPreviewMaterial] = useState<StudyMaterial | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadSuccessMsg, setDownloadSuccessMsg] = useState<string | null>(null);
  const [copiedNote, setCopiedNote] = useState<boolean>(false);

  // Quiz State
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showQuizResult, setShowQuizResult] = useState<boolean>(false);

  const materialTypes: string[] = [
    'All',
    'Notes & E-Books',
    'Previous Year Papers',
    'Formula Cheat Sheets',
    'Current Affairs Capsule',
    'Mock Practice Sets'
  ];

  const categories: string[] = [
    'All',
    'Govt Exam',
    'UPSC & Civil Services',
    'Software & Tech',
    'Banking',
    'General Aptitude',
    'Engineering & Entrance'
  ];

  const effectiveQuery = (localQuery || globalSearchQuery).toLowerCase().trim();

  let filteredMaterials = materials.filter((item) => {
    if (selectedType !== 'All' && item.materialType !== selectedType) {
      return false;
    }

    if (selectedCategory !== 'All' && item.category !== selectedCategory) {
      return false;
    }

    if (effectiveQuery) {
      const matchTitle = item.title.toLowerCase().includes(effectiveQuery);
      const matchExam = item.examName.toLowerCase().includes(effectiveQuery);
      const matchAuthor = item.authorOrSource.toLowerCase().includes(effectiveQuery);
      const matchTopics = item.keyTopics.some((t) => t.toLowerCase().includes(effectiveQuery));
      return matchTitle || matchExam || matchAuthor || matchTopics;
    }

    return true;
  });

  // Sorting
  filteredMaterials = [...filteredMaterials].sort((a, b) => {
    if (sortBy === 'popular') return b.downloadCount - a.downloadCount;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'newest') return parseInt(b.publishedYear) - parseInt(a.publishedYear);
    return 0;
  });

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleDownload = (material: StudyMaterial) => {
    setDownloadingId(material.id);

    setTimeout(() => {
      // Trigger actual file download blob
      const fileContent = `
============================================================
CAREERMID.COM - 100% FREE OFFICIAL STUDY MATERIAL
============================================================
Title       : ${material.title}
Target Exam : ${material.examName}
Category    : ${material.category}
Source      : ${material.authorOrSource}
File Size   : ${material.fileSize}
Downloads   : ${material.downloadCount.toLocaleString()} Students
Rating      : ${material.rating} / 5.0

KEY SYLLABUS MODULES & TOPICS:
------------------------------------------------------------
${material.keyTopics.map((topic, i) => `${i + 1}. ${topic}`).join('\n')}

COMPREHENSIVE OVERVIEW & HIGH-YIELD CHEAT SHEET:
------------------------------------------------------------
${material.description}

RECOMMENDED STUDY STRATEGY:
------------------------------------------------------------
1. Daily Revise High-Yield Formulae & Mind Maps.
2. Solve at least 30 Previous Year Questions topic-wise.
3. Take timed mock tests and maintain an error tracking log.
4. Access interactive live classes and video bootcamps on Careermid.com.

============================================================
CAREERMID.COM • India's Verified Jobs, Exams & Career Platform
============================================================
      `.trim();

      const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${material.title.replace(/[^a-zA-Z0-9]/g, '_')}_Study_Notes.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setDownloadingId(null);
      setDownloadSuccessMsg(`Downloaded "${material.title}" (${material.fileSize})`);

      // Auto dismiss success toast after 3.5 seconds
      setTimeout(() => setDownloadSuccessMsg(null), 3500);
    }, 600);
  };

  const handleAnswerSelect = (qIndex: number, optionIndex: number) => {
    if (selectedAnswers[qIndex] !== undefined) return; // Answer already selected
    setSelectedAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setCurrentQuizIndex(0);
    setShowQuizResult(false);
  };

  const calculateQuizScore = () => {
    let score = 0;
    SAMPLE_QUIZ_QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        score += 1;
      }
    });
    return score;
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {downloadSuccessMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-bold">{downloadSuccessMsg}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-[#1e293b] rounded-2xl p-6 text-white shadow-sm border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest">
            <BookOpen className="w-4 h-4 text-blue-400" />
            100% Free Study Material, Formula Sheets & Solved PYQs
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Comprehensive PDF Notes, Mind Maps & Instant Practice Quizzes
          </h1>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-normal">
            Download verified high-yield notes, 10-year previous year question papers (PYQs), current affairs monthly capsules, and solve interactive quick quizzes for UPSC, SSC, Banking, JEE/NEET, and Tech interviews.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold">
            <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              {materials.length} Verified PDF Handbooks
            </span>

            <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              Instant Free Downloads & Offline Access
            </span>

            <span className="bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full border border-amber-500/30 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Interactive Practice Flashcards
            </span>
          </div>
        </div>
      </div>

      {/* Mode Selector Tabs (Study Materials vs Instant Quiz) */}
      <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        <button
          onClick={() => setActiveTabMode('materials')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
            activeTabMode === 'materials'
              ? 'bg-blue-950 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>E-Books, Solved PYQs & Formula Sheets ({materials.length})</span>
        </button>

        <button
          onClick={() => setActiveTabMode('quiz')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
            activeTabMode === 'quiz'
              ? 'bg-blue-950 text-amber-300 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Flame className="w-4 h-4 text-amber-500" />
          <span>⚡ Instant Speed Quiz & Practice Mode ({SAMPLE_QUIZ_QUESTIONS.length} High-Yield Qs)</span>
        </button>
      </div>

      {/* Mode 1: Study Materials PDF Catalog */}
      {activeTabMode === 'materials' && (
        <div className="space-y-6">
          {/* Filter & Search Bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 text-slate-900 shadow-sm space-y-4">
            {/* Material Type Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
              {materialTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                    selectedType === type
                      ? 'bg-blue-950 text-white border-blue-950 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-blue-950 hover:bg-slate-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Category, Sort & Search Filter */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder="Search notes, PYQs, subjects (e.g. Polity, Quant, DSA, NEET)..."
                  className="w-full bg-slate-50 text-slate-900 text-xs pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-slate-50 text-slate-700 text-xs px-3 py-2 rounded-xl border border-slate-200 font-bold focus:outline-none focus:border-blue-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat === 'All' ? 'All Exam Domains' : cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-slate-50 text-slate-700 text-xs px-3 py-2 rounded-xl border border-slate-200 font-bold focus:outline-none focus:border-blue-500"
                  >
                    <option value="popular">🔥 Most Downloaded</option>
                    <option value="rating">⭐ Highest Rated</option>
                    <option value="newest">📅 Newest 2026</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Material Grid */}
          {filteredMaterials.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-2 shadow-sm">
              <FileText className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">No study material found</h3>
              <p className="text-xs text-slate-500">Try adjusting your keyword search or category filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMaterials.map((material) => {
                const isBookmarked = bookmarkedIds.includes(material.id);
                const isDownloading = downloadingId === material.id;

                return (
                  <div
                    key={material.id}
                    className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 text-slate-900 shadow-sm transition-all flex flex-col justify-between space-y-4"
                  >
                    {/* Header Metadata */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                            {material.materialType}
                          </span>
                          <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                            {material.category}
                          </span>
                        </div>

                        <button
                          onClick={() => toggleBookmark(material.id)}
                          className={`p-1.5 rounded-lg border transition-all ${
                            isBookmarked
                              ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                              : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-600'
                          }`}
                          title={isBookmarked ? 'Saved to Bookmarks' : 'Bookmark PDF'}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-white' : ''}`} />
                        </button>
                      </div>

                      <h3 className="font-bold text-base text-slate-900 leading-snug">
                        {material.title}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed font-medium line-clamp-2">
                        {material.description}
                      </p>
                    </div>

                    {/* Key Topic Chips */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">
                        Key Syllabus Topics Covered
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {material.keyTopics.map((topic, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] bg-slate-50 text-slate-700 font-semibold px-2 py-0.5 rounded border border-slate-200"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* File Specs Ribbon */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 font-medium">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-slate-800 flex items-center gap-1">
                          <FileCheck2 className="w-3.5 h-3.5 text-blue-600" />
                          {material.format} ({material.fileSize})
                        </span>

                        {material.pagesCount && (
                          <span className="text-slate-500">
                            {material.pagesCount} Pages
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-amber-600 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{material.rating}</span>
                        <span className="text-[10px] text-slate-400">({material.downloadCount.toLocaleString()} DLs)</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => setPreviewMaterial(material)}
                        className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all border border-slate-200 flex items-center justify-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5 text-slate-600" />
                        <span>Quick Reader</span>
                      </button>

                      <button
                        onClick={() => handleDownload(material)}
                        disabled={isDownloading}
                        className="flex-1 bg-blue-950 hover:bg-slate-900 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isDownloading ? 'Preparing PDF...' : 'Download Free PDF'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Mode 2: Instant Practice Speed Quiz & Flashcards */}
      {activeTabMode === 'quiz' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                Daily Exam Readiness Challenge
              </span>
              <h2 className="text-xl font-bold text-slate-900">
                Speed Practice Questions & Answer Explanations
              </h2>
            </div>

            <button
              onClick={resetQuiz}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl border border-slate-200 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Quiz</span>
            </button>
          </div>

          {/* Quiz Score Summary Banner if all answered */}
          {Object.keys(selectedAnswers).length === SAMPLE_QUIZ_QUESTIONS.length && (
            <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 rounded-2xl p-5 text-white flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs text-amber-300 font-bold uppercase tracking-wider">
                  Quiz Completed!
                </span>
                <h3 className="text-lg font-bold text-white">
                  Your Score: {calculateQuizScore()} / {SAMPLE_QUIZ_QUESTIONS.length} (
                  {Math.round((calculateQuizScore() / SAMPLE_QUIZ_QUESTIONS.length) * 100)}%)
                </h3>
                <p className="text-xs text-slate-300">
                  {calculateQuizScore() >= 4
                    ? 'Outstanding! Your concept clarity is strong for competitive examinations.'
                    : 'Good attempt! Review the answer explanations below to strengthen weak areas.'}
                </p>
              </div>

              <button
                onClick={resetQuiz}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-5 py-2.5 rounded-xl transition-all shadow-md"
              >
                Retake Quiz
              </button>
            </div>
          )}

          {/* Question List */}
          <div className="space-y-6">
            {SAMPLE_QUIZ_QUESTIONS.map((q, qIndex) => {
              const selectedOpt = selectedAnswers[qIndex];
              const isAnswered = selectedOpt !== undefined;

              return (
                <div
                  key={q.id}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full">
                      Question {qIndex + 1} of {SAMPLE_QUIZ_QUESTIONS.length} • {q.category}
                    </span>

                    {isAnswered && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          selectedOpt === q.correctIndex
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-rose-100 text-rose-800 border border-rose-300'
                        }`}
                      >
                        {selectedOpt === q.correctIndex ? '✓ Correct' : '✗ Incorrect'}
                      </span>
                    )}
                  </div>

                  <p className="font-bold text-sm text-slate-900 leading-relaxed">
                    {q.question}
                  </p>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIndex) => {
                      let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50/30';

                      if (isAnswered) {
                        if (optIndex === q.correctIndex) {
                          btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-500/20 font-bold';
                        } else if (selectedOpt === optIndex) {
                          btnStyle = 'bg-rose-50 border-rose-500 text-rose-900 ring-2 ring-rose-500/20 font-bold';
                        } else {
                          btnStyle = 'bg-white border-slate-200 text-slate-400 opacity-60';
                        }
                      }

                      return (
                        <button
                          key={optIndex}
                          onClick={() => handleAnswerSelect(qIndex, optIndex)}
                          disabled={isAnswered}
                          className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && optIndex === q.correctIndex && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Box */}
                  {isAnswered && (
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 text-blue-700 font-bold">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                        <span>Explanation & Concept Note:</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PDF Quick Reader & Mind Map Modal */}
      {previewMaterial && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full text-slate-900 shadow-2xl relative flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-950 text-white shadow-sm">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{previewMaterial.title}</h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Target Exam: {previewMaterial.examName} • Format: {previewMaterial.format} ({previewMaterial.fileSize}) • {previewMaterial.pagesCount} Pages
                  </p>
                </div>
              </div>

              <button
                onClick={() => setPreviewMaterial(null)}
                className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-xl transition-all border border-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Preview Page */}
            <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-700 text-xs flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    Verified Educational Document Summary
                  </span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-200">
                    100% Free Access
                  </span>
                </div>
                <p className="text-slate-700 leading-relaxed font-medium">
                  {previewMaterial.description}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Tag className="w-4 h-4 text-blue-600" />
                  Key Modules & Chapter Breakdown
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {previewMaterial.keyTopics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-3 rounded-xl border border-slate-200 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-semibold text-slate-800">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Copy Cheat Sheet Content */}
              <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-950 text-xs flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    High-Yield Formula & Exam Rule Highlights
                  </span>

                  <button
                    onClick={() => {
                      if (navigator.clipboard) {
                        navigator.clipboard.writeText(
                          `${previewMaterial.title}\nKey Topics: ${previewMaterial.keyTopics.join(', ')}\n${previewMaterial.description}`
                        );
                        setCopiedNote(true);
                        setTimeout(() => setCopiedNote(false), 2000);
                      }
                    }}
                    className="flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:text-blue-900 bg-white px-2.5 py-1 rounded-lg border border-blue-200 shadow-sm"
                  >
                    {copiedNote ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Focus heavily on previous 5-year repeated questions, timed mock tests, and error logs. This verified PDF contains complete step-by-step solved formulas, diagrams, and model answer keys.
                </p>
              </div>

              {/* Publisher Credits */}
              <div className="text-slate-500 pt-2 border-t border-slate-100 text-[11px] font-medium flex items-center justify-between">
                <span>Source / Author: {previewMaterial.authorOrSource}</span>
                <span>Published Year: {previewMaterial.publishedYear}</span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex items-center justify-end gap-3">
              <button
                onClick={() => setPreviewMaterial(null)}
                className="px-4 py-2 bg-white text-slate-700 font-bold text-xs rounded-xl border border-slate-200 hover:bg-slate-100 transition-all"
              >
                Close Reader
              </button>

              <button
                onClick={() => {
                  handleDownload(previewMaterial);
                  setPreviewMaterial(null);
                }}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Printable PDF ({previewMaterial.fileSize})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
