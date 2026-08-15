import React from 'react';
import {
  Sparkles,
  Search,
  Clock,
  Menu,
  Bell,
  Code,
  Briefcase,
  Layers,
  ChevronRight,
  FileText,
  Award
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
  subscribedAlertsCount: number;
  onOpenAiAdvisor: () => void;
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  globalSearchQuery,
  setGlobalSearchQuery,
  subscribedAlertsCount,
  onOpenAiAdvisor,
  onToggleMobileMenu,
}) => {
  const currentDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const getTabDisplayName = (tab: string) => {
    switch (tab) {
      case 'jobs':
        return 'Govt & Private Jobs Portal';
      case 'competitive-exams':
        return 'Upcoming Competitive Exams & All-Subject Syllabus';
      case 'career-blogs':
        return 'Career Insights, Articles & Video Blogs';
      case 'w3-courses':
        return 'W3 Schools Academy & Code Editor';
      case 'resume-builder':
        return 'Resume Builder & ATS Multi-Template Studio';
      case 'results':
        return 'Exam Results, Marks & Cutoffs';
      case 'deadlines':
        return 'Application Deadlines & Calendar';
      case 'admit-cards':
        return 'Admit Cards & Hall Tickets';
      case 'study-material':
        return 'Free Study Material & Solved PYQs';
      case 'colleges':
        return 'College & Fee Compare (NIRF 2026 & ROI)';
      case 'roadmaps':
        return 'Free AI Career Planning & Gemini Blueprint';
      case 'videos':
        return 'Free YouTube Courses & Live Bootcamps';
      default:
        return 'Career Portal';
    }
  };

  return (
    <header className="sticky top-0 z-40 px-2 sm:px-4 pt-2 pb-1">
      <div className="max-w-7xl mx-auto rounded-2xl sm:rounded-3xl liquid-glass border border-white/80 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.08)] overflow-hidden">
        {/* Top Utility Ribbon */}
        <div className="bg-white/40 backdrop-blur-md text-slate-600 text-xs px-4 py-1.5 border-b border-white/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-slate-900 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              India Live Career Portal
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 flex items-center gap-1 font-medium text-[11px]">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> {currentDate}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-slate-500 font-semibold text-[11px]">
              100% Official Portal Direct Links
            </span>
            <button
              onClick={onOpenAiAdvisor}
              className="flex items-center gap-1.5 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 hover:opacity-95 active:scale-95 text-white font-extrabold px-3 py-1 rounded-full transition-all text-[11px] shadow-sm border border-amber-400/30 cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
              AI Career Advisor
            </button>
          </div>
        </div>

        {/* Main Header Bar */}
        <div className="px-3 sm:px-4 py-2.5 flex items-center justify-between gap-3">
          {/* Left: Mobile Menu Button & Brand / Breadcrumb */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 rounded-2xl bg-white/80 hover:bg-white text-slate-800 border border-slate-200/80 shadow-2xs cursor-pointer"
              title="Open Navigation Menu"
            >
              <Menu className="w-5 h-5 text-blue-950" />
            </button>

            <div
              className="flex items-center gap-2.5 cursor-pointer select-none"
              onClick={() => setActiveTab('jobs')}
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-2xl bg-gradient-to-br from-blue-950 to-indigo-950 flex items-center justify-center text-white font-black text-base sm:text-lg shadow-md border border-white/20">
                C
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-1.5">
                  <span className="text-base sm:text-lg font-black tracking-tight text-slate-900">
                    Careermid<span className="text-blue-900">.com</span>
                  </span>
                  <span className="bg-white/80 backdrop-blur-xs text-blue-950 text-[9px] font-black px-1.5 py-0.5 rounded-full border border-blue-200 shadow-2xs">
                    VERIFIED
                  </span>
                </div>
                <div className="text-[10px] text-blue-900 font-bold flex items-center gap-1 leading-none mt-0.5">
                  <span>{getTabDisplayName(activeTab)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center: Global Search Input */}
          <div className="flex-1 max-w-xl mx-2">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                placeholder="Search SSC, UPSC, IBPS, TCS, W3 Courses, Colleges..."
                className="w-full liquid-pill text-slate-900 text-xs pl-10 pr-8 py-2 rounded-2xl border border-white/80 focus:outline-none focus:ring-2 focus:ring-blue-950/20 focus:bg-white transition-all placeholder:text-slate-400 font-semibold shadow-inner"
              />
              {globalSearchQuery && (
                <button
                  onClick={() => setGlobalSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 font-bold px-1 py-0.5 rounded"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Right: Quick Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Quick Career Blogs Link */}
            <button
              onClick={() => setActiveTab('career-blogs')}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-black transition-all cursor-pointer border ${
                activeTab === 'career-blogs'
                  ? 'bg-blue-950 text-amber-300 border-blue-900 shadow-sm'
                  : 'liquid-pill text-slate-700 hover:bg-white border-white/80'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-rose-500" />
              <span>Career Blogs</span>
            </button>

            {/* Quick Resume Builder Link */}
            <button
              onClick={() => setActiveTab('resume-builder')}
              className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-black transition-all cursor-pointer border ${
                activeTab === 'resume-builder'
                  ? 'bg-blue-950 text-amber-300 border-blue-900 shadow-sm'
                  : 'liquid-pill text-slate-700 hover:bg-white border-white/80'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-emerald-600" />
              <span>Resume Builder</span>
            </button>

            {/* Quick W3 Course Link */}
            <button
              onClick={() => setActiveTab('w3-courses')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-black transition-all cursor-pointer border ${
                activeTab === 'w3-courses'
                  ? 'bg-blue-950 text-amber-300 border-blue-900 shadow-sm'
                  : 'liquid-pill text-slate-700 hover:bg-white border-white/80'
              }`}
            >
              <Code className="w-3.5 h-3.5 text-amber-500" />
              <span>W3 Academy</span>
            </button>

            {/* Deadline Alerts */}
            <button
              onClick={() => setActiveTab('deadlines')}
              className="relative px-3 py-1.5 liquid-pill hover:bg-white/80 rounded-2xl flex items-center gap-1.5 border border-white/80 text-slate-800 transition-all text-xs font-bold shadow-2xs cursor-pointer"
              title="Deadline Reminders"
            >
              <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse shadow-[0_0_6px_rgba(244,63,94,0.8)]"></div>
              <span className="hidden sm:inline">Alerts</span>
              {subscribedAlertsCount > 0 ? (
                <span className="bg-blue-950 text-amber-300 font-black text-[10px] px-1.5 py-0.2 rounded-full shadow-2xs">
                  {subscribedAlertsCount}
                </span>
              ) : (
                <span className="text-[10px] text-slate-500 font-black">Live</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
