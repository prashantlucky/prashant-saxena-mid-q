import React, { useState } from 'react';
import { CompetitiveExam } from '../types';
import {
  Calendar,
  Clock,
  BookOpen,
  Award,
  ExternalLink,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Download,
  Bell,
  Sparkles,
  ChevronRight,
  X,
  Layers,
  GraduationCap,
  Briefcase,
  Users,
  Target,
  FileText,
  ShieldAlert,
  Flame
} from 'lucide-react';

interface CompetitiveExamsViewProps {
  exams: CompetitiveExam[];
  onOpenStudyMaterial?: (subject: string) => void;
}

export const CompetitiveExamsView: React.FC<CompetitiveExamsViewProps> = ({
  exams,
  onOpenStudyMaterial
}) => {
  const [selectedStream, setSelectedStream] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeExamModal, setActiveExamModal] = useState<CompetitiveExam | null>(null);
  const [subscribedExamIds, setSubscribedExamIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const streams = [
    'All',
    'Civil Services',
    'Engineering',
    'Medical',
    'Banking & Finance',
    'Staff Selection (SSC)',
    'Railways (RRB)',
    'Law & Judiciary',
    'Management (MBA)',
    'Teaching & Research',
    'Defence & Armed Forces'
  ];

  const statuses = ['All', 'Registration Open', 'Upcoming', 'Admit Card Released'];

  const filteredExams = exams.filter((exam) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        exam.name.toLowerCase().includes(q) ||
        exam.shortName.toLowerCase().includes(q) ||
        exam.conductingBody.toLowerCase().includes(q) ||
        exam.subjectStream.toLowerCase().includes(q) ||
        exam.recommendedRole.toLowerCase().includes(q);
      if (!match) return false;
    }

    if (selectedStream !== 'All' && exam.subjectStream !== selectedStream) {
      return false;
    }

    if (selectedStatus !== 'All' && exam.status !== selectedStatus) {
      return false;
    }

    return true;
  });

  const toggleAlert = (examId: string, examName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (subscribedExamIds.includes(examId)) {
      setSubscribedExamIds((prev) => prev.filter((id) => id !== examId));
      showToast(`Removed deadline alerts for ${examName}`);
    } else {
      setSubscribedExamIds((prev) => [...prev, examId]);
      showToast(`Subscribed to SMS & calendar alerts for ${examName}!`);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const getDaysRemaining = (targetDateString: string) => {
    try {
      const target = new Date(targetDateString).getTime();
      const today = new Date().getTime();
      const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
      if (diffDays > 0) return `${diffDays} days left`;
      if (diffDays === 0) return 'Today';
      return 'Completed';
    } catch {
      return 'Upcoming';
    }
  };

  const getStreamBadgeColor = (stream: string) => {
    switch (stream) {
      case 'Civil Services':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Engineering':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'Medical':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'Banking & Finance':
        return 'bg-indigo-100 text-indigo-900 border-indigo-300';
      case 'Staff Selection (SSC)':
        return 'bg-sky-100 text-sky-900 border-sky-300';
      case 'Railways (RRB)':
        return 'bg-teal-100 text-teal-900 border-teal-300';
      case 'Law & Judiciary':
        return 'bg-purple-100 text-purple-900 border-purple-300';
      case 'Management (MBA)':
        return 'bg-rose-100 text-rose-900 border-rose-300';
      case 'Teaching & Research':
        return 'bg-orange-100 text-orange-900 border-orange-300';
      case 'Defence & Armed Forces':
        return 'bg-slate-800 text-white border-slate-900';
      default:
        return 'bg-slate-100 text-slate-900 border-slate-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-slate-700 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner */}
      <div className="liquid-glass border border-white/80 rounded-3xl p-5 sm:p-7 text-slate-900 shadow-md space-y-4 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-blue-950 font-black text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
              National Competitive Examinations & Subject Master Guide
            </div>
            <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Upcoming Competitive Exams, Syllabus & Selection Process
            </h1>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Comprehensive schedule, eligibility criteria, exam patterns, stage-wise negative marking schemes, high-yield syllabus weightage, and official portal links across all major educational streams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="bg-emerald-50 text-emerald-950 border border-emerald-200 px-3.5 py-1.5 rounded-2xl text-xs font-extrabold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-700" />
              <span>{exams.length} National Exams Tracked</span>
            </div>
          </div>
        </div>

        {/* Search & Subject Stream Filter Tabs */}
        <div className="pt-3 border-t border-slate-200/60 space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search exam name (e.g., UPSC, JEE, NEET, SSC CGL, CAT, NDA)..."
                className="w-full bg-white/90 text-xs font-bold text-slate-800 pl-9 pr-4 py-2 rounded-2xl border border-slate-200 focus:outline-none focus:border-blue-950 shadow-xs"
              />
            </div>

            {/* Status Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {statuses.map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStatus(st)}
                  className={`text-[11px] font-extrabold px-3 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
                    selectedStatus === st
                      ? 'bg-blue-950 text-white border-blue-950'
                      : 'bg-white/80 text-slate-700 hover:text-blue-950 border-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Subject Stream Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none">
            {streams.map((stream) => (
              <button
                key={stream}
                onClick={() => setSelectedStream(stream)}
                className={`text-xs font-extrabold px-3.5 py-1.5 rounded-2xl whitespace-nowrap transition-all border cursor-pointer ${
                  selectedStream === stream
                    ? 'bg-blue-950 text-white border-blue-950 shadow-xs'
                    : 'bg-white/80 text-slate-700 hover:text-blue-950 border-slate-200'
                }`}
              >
                {stream}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Competitive Exams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredExams.map((exam) => {
          const isSubscribed = subscribedExamIds.includes(exam.id);
          const daysLeft = getDaysRemaining(exam.importantDates.examDate);

          return (
            <div
              key={exam.id}
              onClick={() => setActiveExamModal(exam)}
              className="liquid-glass border border-white/80 rounded-3xl p-5 text-slate-900 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group cursor-pointer hover:border-blue-400 space-y-4"
            >
              {/* Card Top: Stream Badge + Status + Alert Icon */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${getStreamBadgeColor(
                      exam.subjectStream
                    )}`}
                  >
                    {exam.subjectStream}
                  </span>
                  <span
                    className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                      exam.status === 'Registration Open'
                        ? 'bg-emerald-500 text-white'
                        : exam.status === 'Admit Card Released'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-blue-950 text-white'
                    }`}
                  >
                    {exam.status}
                  </span>
                </div>

                <button
                  onClick={(e) => toggleAlert(exam.id, exam.shortName, e)}
                  title={isSubscribed ? 'Alerts active' : 'Get exam reminders'}
                  className={`p-2 rounded-full border transition-all cursor-pointer ${
                    isSubscribed
                      ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-sm'
                      : 'bg-white text-slate-400 hover:text-slate-900 border-slate-200'
                  }`}
                >
                  <Bell className={`w-3.5 h-3.5 ${isSubscribed ? 'fill-slate-950' : ''}`} />
                </button>
              </div>

              {/* Exam Title & Conducting Body */}
              <div className="space-y-1">
                <h3 className="font-black text-base text-slate-900 leading-snug group-hover:text-blue-950 transition-colors">
                  {exam.name}
                </h3>
                <p className="text-xs text-slate-600 font-semibold flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  {exam.conductingBody}
                </p>
              </div>

              {/* Key Timeline Info Matrix */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50/90 rounded-2xl p-3 border border-slate-200/80 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">
                    Exam Date
                  </span>
                  <span className="font-black text-slate-900 flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-950" />
                    {exam.importantDates.examDate}
                  </span>
                  <span className="text-[10px] font-extrabold text-amber-700">
                    ({daysLeft})
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">
                    Exam Mode & Marks
                  </span>
                  <span className="font-extrabold text-slate-800 truncate block mt-0.5">
                    {exam.examPattern.mode}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500">
                    {exam.examPattern.totalMarks} Marks ({exam.examPattern.totalQuestions} Qs)
                  </span>
                </div>
              </div>

              {/* Eligibility Preview */}
              <div className="space-y-1 text-xs">
                <div className="flex items-start gap-1.5 text-slate-700">
                  <GraduationCap className="w-4 h-4 text-blue-950 shrink-0 mt-0.5" />
                  <span className="line-clamp-1 font-medium">
                    <strong className="font-bold text-slate-900">Eligibility:</strong>{' '}
                    {exam.eligibility.qualification}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="font-medium">
                    <strong className="font-bold text-slate-900">Age:</strong>{' '}
                    {exam.eligibility.minAge} - {exam.eligibility.maxAge} Years ({exam.eligibility.ageRelaxation?.split(',')[0]})
                  </span>
                </div>
              </div>

              {/* Vacancy & Role Target */}
              <div className="text-[11px] bg-blue-50/70 text-blue-950 p-2.5 rounded-xl border border-blue-100 font-bold flex items-center justify-between">
                <span className="truncate pr-2">
                  Target: {exam.recommendedRole}
                </span>
                <span className="shrink-0 text-[10px] bg-white px-2 py-0.5 rounded-md border border-blue-200 font-black">
                  {exam.vacanciesEstimate || 'Multiple Posts'}
                </span>
              </div>

              {/* Card Footer: Detail View CTA */}
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500 font-medium">
                  {exam.examPattern.stages.length} Stages Selection
                </span>
                <span className="text-blue-950 font-extrabold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  View Full Syllabus & Dates
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ==================================================================== */}
      {/* 🏛️ EXAM DETAILS & SYLLABUS MODAL                                     */}
      {/* ==================================================================== */}
      {activeExamModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative animate-scale-up">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-5 sm:p-6 relative">
              <button
                onClick={() => setActiveExamModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2 pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${getStreamBadgeColor(
                      activeExamModal.subjectStream
                    )}`}
                  >
                    {activeExamModal.subjectStream}
                  </span>
                  <span className="bg-emerald-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full">
                    {activeExamModal.status}
                  </span>
                  <span className="text-slate-300 text-xs font-semibold">
                    {activeExamModal.totalApplicantsEstimate}
                  </span>
                </div>

                <h2 className="text-lg sm:text-2xl font-black text-white leading-snug">
                  {activeExamModal.name}
                </h2>

                <p className="text-xs text-slate-300 font-medium">
                  Conducted by: <strong>{activeExamModal.conductingBody}</strong> • Target Career: {activeExamModal.recommendedRole}
                </p>
              </div>
            </div>

            {/* Modal Body with Tabs / Sections */}
            <div className="p-5 sm:p-7 overflow-y-auto space-y-6 flex-1 text-slate-800 text-xs sm:text-sm">
              {/* Key Dates Timeline Bar */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                <h4 className="font-black text-xs text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-950" />
                  Upcoming Important Examination Schedule & Dates
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">
                      Application Window
                    </span>
                    <span className="font-extrabold text-slate-900 text-xs block mt-0.5">
                      {activeExamModal.importantDates.applicationStart} to {activeExamModal.importantDates.applicationEnd}
                    </span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">
                      Admit Card Date
                    </span>
                    <span className="font-extrabold text-slate-900 text-xs block mt-0.5">
                      {activeExamModal.importantDates.admitCardDate}
                    </span>
                  </div>
                  <div className="bg-blue-950 text-white p-3 rounded-xl shadow-xs">
                    <span className="text-[10px] font-bold text-amber-300 block uppercase">
                      Main Exam Date
                    </span>
                    <span className="font-extrabold text-white text-xs block mt-0.5">
                      {activeExamModal.importantDates.examDate}
                    </span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">
                      Expected Result
                    </span>
                    <span className="font-extrabold text-slate-900 text-xs block mt-0.5">
                      {activeExamModal.importantDates.resultDate || 'TBA'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Eligibility & Age Relaxation */}
              <div className="border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                <h4 className="font-black text-xs text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-950" />
                  Eligibility Criteria & Age Limits
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <span className="font-bold text-slate-500">Educational Qualification:</span>
                    <p className="font-extrabold text-slate-900">
                      {activeExamModal.eligibility.qualification}
                    </p>
                    {activeExamModal.eligibility.minPercentage && (
                      <p className="text-slate-600 text-[11px]">
                        <strong>Minimum Marks:</strong> {activeExamModal.eligibility.minPercentage}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <span className="font-bold text-slate-500">Age Requirements:</span>
                    <p className="font-extrabold text-slate-900">
                      {activeExamModal.eligibility.minAge} to {activeExamModal.eligibility.maxAge} Years
                    </p>
                    {activeExamModal.eligibility.ageRelaxation && (
                      <p className="text-slate-600 text-[11px]">
                        <strong>Category Relaxations:</strong> {activeExamModal.eligibility.ageRelaxation}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Exam Pattern & Marking Scheme */}
              <div className="border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3 bg-slate-50/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="font-black text-xs text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-blue-950" />
                    Exam Pattern & Sectional Marking Scheme ({activeExamModal.examPattern.mode})
                  </h4>
                  <span className="text-[11px] font-bold bg-rose-50 text-rose-800 border border-rose-200 px-2.5 py-0.5 rounded-full">
                    Negative Marking: {activeExamModal.examPattern.negativeMarking}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700">Selection Stages:</span>
                  <div className="flex flex-wrap gap-2">
                    {activeExamModal.examPattern.stages.map((stg, idx) => (
                      <span
                        key={idx}
                        className="bg-white border border-slate-200 text-slate-800 text-xs font-extrabold px-3 py-1 rounded-xl shadow-xs"
                      >
                        {stg}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Section Table */}
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                      <tr>
                        <th className="p-2.5">Exam Section / Paper</th>
                        <th className="p-2.5 text-center">Questions</th>
                        <th className="p-2.5 text-center">Total Marks</th>
                        <th className="p-2.5 text-right">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-800 font-medium">
                      {activeExamModal.examPattern.sections.map((sec, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="p-2.5 font-bold">{sec.name}</td>
                          <td className="p-2.5 text-center">{sec.questions}</td>
                          <td className="p-2.5 text-center font-bold text-blue-950">{sec.marks}</td>
                          <td className="p-2.5 text-right text-slate-500">{sec.duration || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Subject-Wise High Weightage Syllabus Breakdown */}
              <div className="border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                <h4 className="font-black text-xs text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-950" />
                  Subject-Wise High Weightage Syllabus Breakdown
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeExamModal.syllabusTopics.map((top, idx) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-xs text-slate-900">
                          {top.subject}
                        </span>
                        <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md">
                          {top.weightage}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {top.topics.map((tp, tIdx) => (
                          <span
                            key={tIdx}
                            className="bg-white text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded border border-slate-200/80"
                          >
                            {tp}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preparation Strategy & Topper Tips */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-2">
                <h4 className="font-black text-xs text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600 fill-emerald-500" />
                  Recommended Topper Preparation Strategy
                </h4>
                <ul className="space-y-1.5 text-xs text-emerald-950 font-medium">
                  {activeExamModal.preparationTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="bg-slate-50 border-t border-slate-200 p-4 px-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <a
                  href={activeExamModal.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-950 hover:bg-slate-900 text-white font-extrabold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <span>Official Application Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {activeExamModal.notificationPdfUrl && (
                  <a
                    href={activeExamModal.notificationPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-600" />
                    <span>Notification PDF</span>
                  </a>
                )}
              </div>

              <button
                onClick={() => setActiveExamModal(null)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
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
