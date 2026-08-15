import React from 'react';
import {
  Briefcase,
  FileCheck,
  Calendar,
  Download,
  BookOpen,
  Code,
  GraduationCap,
  Compass,
  Video,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Flame,
  X,
  Layers,
  Radio,
  FileText,
  Target,
  Award
} from 'lucide-react';

interface SidebarMenuProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  subscribedAlertsCount: number;
  onOpenAiAdvisor: () => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

interface NavItem {
  id: string;
  label: string;
  sublabel: string;
  icon: any;
  badge?: string;
  badgeColor?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  activeTab,
  setActiveTab,
  subscribedAlertsCount,
  onOpenAiAdvisor,
  isMobileOpen,
  setIsMobileOpen
}) => {
  const navSections: NavSection[] = [
    {
      title: 'EDITORIAL & TOPPER VLOGS',
      items: [
        {
          id: 'career-blogs',
          label: 'Career Blogs & Video Vlogs',
          sublabel: 'Topper Blueprints & Infinite Guides',
          icon: Award,
          badge: 'INFINITE',
          badgeColor: 'bg-gradient-to-r from-rose-500 to-red-600 text-white font-black'
        }
      ]
    },
    {
      title: 'GOVT & PRIVATE RECRUITMENT',
      items: [
        {
          id: 'jobs',
          label: 'Govt & Private Jobs',
          sublabel: 'Central, State, Tech & Banks',
          icon: Briefcase,
          badge: '17.7k+',
          badgeColor: 'bg-emerald-500 text-white'
        },
        {
          id: 'competitive-exams',
          label: 'Upcoming Competitive Exams',
          sublabel: 'All Subjects & Selection Info',
          icon: Target,
          badge: '2026',
          badgeColor: 'bg-blue-950 text-amber-300 font-black'
        },
        {
          id: 'results',
          label: 'Results & Cutoffs',
          sublabel: 'Marks, Answer Keys & Roll Lists',
          icon: FileCheck,
          badge: 'Today',
          badgeColor: 'bg-blue-600 text-white'
        },
        {
          id: 'deadlines',
          label: 'Deadlines & Calendar',
          sublabel: 'Exam Schedule & Closing Alerts',
          icon: Calendar,
          badge: subscribedAlertsCount > 0 ? `${subscribedAlertsCount} Alerts` : 'Live',
          badgeColor: 'bg-rose-500 text-white'
        },
        {
          id: 'admit-cards',
          label: 'Admit Cards & Hall Tickets',
          sublabel: 'Direct PDF Download Links',
          icon: Download,
          badge: 'Active',
          badgeColor: 'bg-indigo-600 text-white'
        }
      ]
    },
    {
      title: 'FREE STUDY, COURSES & COLLEGES',
      items: [
        {
          id: 'study-material',
          label: 'Free Study Material & Solved PYQs',
          sublabel: '10-Yr Papers, Notes & Speed Quiz',
          icon: BookOpen,
          badge: '10-YR PYQs',
          badgeColor: 'bg-slate-800 text-amber-300 font-bold'
        },
        {
          id: 'videos',
          label: 'Free YouTube Courses & Live Bootcamps',
          sublabel: 'Curated Bootcamps & Webinars',
          icon: Video,
          badge: 'BOOTCAMPS',
          badgeColor: 'bg-red-600 text-white font-bold'
        },
        {
          id: 'colleges',
          label: 'College & Fee Compare',
          sublabel: 'NIRF 2026, ROI Calc & Packages',
          icon: GraduationCap,
          badge: 'ROI CALC',
          badgeColor: 'bg-teal-700 text-white font-bold'
        },
        {
          id: 'w3-courses',
          label: 'W3 Schools Academy',
          sublabel: 'Chapter-Wise & Live Code Editor',
          icon: Code,
          badge: 'LEARN & CODE',
          badgeColor: 'bg-amber-400 text-slate-950 font-black animate-pulse'
        }
      ]
    },
    {
      title: 'AI TOOLS & CAREER PREP',
      items: [
        {
          id: 'roadmaps',
          label: 'Free AI Career Planning',
          sublabel: 'Gemini AI Assessment & Salary Milestones',
          icon: Compass,
          badge: 'GEMINI AI',
          badgeColor: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black'
        },
        {
          id: 'resume-builder',
          label: 'Resume Builder & ATS',
          sublabel: '1-Click Paste & Multi-Templates',
          icon: FileText,
          badge: 'ATS STUDIO',
          badgeColor: 'bg-emerald-600 text-white font-bold'
        }
      ]
    }
  ];

  const handleItemClick = (id: string) => {
    setActiveTab(id);
    setIsMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between">
      {/* Brand Header */}
      <div className="p-4 sm:p-5 border-b border-white/60">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleItemClick('jobs')}
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 flex items-center justify-center text-white font-black text-xl shadow-lg border border-white/30 group-hover:scale-105 transition-transform">
              C
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-black tracking-tight text-slate-900">
                  Careermid<span className="text-blue-900">.com</span>
                </span>
                <span className="bg-blue-950 text-amber-300 text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-2xs">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold leading-none mt-0.5">
                India Career & Learning Network
              </p>
            </div>
          </div>

          {/* Close button on mobile */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden text-slate-500 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Status Pill */}
        <div className="mt-3.5 flex items-center justify-between px-3 py-1.5 rounded-xl bg-white/70 border border-white/80 shadow-2xs text-[11px]">
          <div className="flex items-center gap-2 font-bold text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>All Portals Live</span>
          </div>
          <span className="text-[10px] font-extrabold text-blue-950 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
            2026 Sync
          </span>
        </div>
      </div>

      {/* Main Navigation Menu */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4 scrollbar-thin scrollbar-thumb-slate-300">
        {navSections.map((sec, secIdx) => (
          <div key={secIdx} className="space-y-1">
            <div className="px-3 pb-1 text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>{sec.title}</span>
              <span className="text-[9px] text-slate-400 font-semibold">{sec.items.length}</span>
            </div>

            <div className="space-y-1">
              {sec.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-2xl transition-all group cursor-pointer ${
                      isActive
                        ? 'bg-blue-950 text-white shadow-md shadow-blue-950/20 border border-blue-900'
                        : 'text-slate-700 hover:text-blue-950 hover:bg-white/90 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-white/20 text-amber-300'
                            : 'bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-950'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate">
                        <div className={`text-xs font-black truncate leading-tight ${isActive ? 'text-white' : 'text-slate-900 group-hover:text-blue-950'}`}>
                          {item.label}
                        </div>
                        <div className={`text-[10px] font-medium truncate leading-tight mt-0.5 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                          {item.sublabel}
                        </div>
                      </div>
                    </div>

                    {item.badge && (
                      <span
                        className={`ml-1.5 text-[9px] font-black px-1.5 py-0.5 rounded-full shrink-0 ${item.badgeColor}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* AI Career Advisor Promo in Menu */}
        <div className="pt-2">
          <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white rounded-2xl p-3.5 border border-amber-400/30 shadow-md relative overflow-hidden">
            <div className="relative z-10 space-y-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300 animate-spin-slow" />
                <span className="text-xs font-black text-amber-300">AI Career Advisor</span>
              </div>
              <p className="text-[11px] text-slate-200 leading-snug">
                Ask anything: eligibility, age limits, syllabus & salary calculation.
              </p>
              <button
                onClick={() => {
                  onOpenAiAdvisor();
                  setIsMobileOpen(false);
                }}
                className="w-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 text-xs font-black py-2 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Ask AI Advisor Now</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-3.5 border-t border-white/60 text-center">
        <div className="flex items-center justify-center gap-1 text-[11px] font-extrabold text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Govt Official Verified Portal</span>
        </div>
        <p className="text-[10px] text-slate-400 font-medium mt-0.5">
          Careermid • Live 2026 Academic Edition
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Left Sidebar (Sticky Full-Length) */}
      <aside className="hidden lg:block w-76 xl:w-80 shrink-0 select-none">
        <div className="sticky top-2 h-[calc(100vh-1rem)] liquid-glass border border-white/80 rounded-3xl shadow-xl overflow-hidden flex flex-col transition-all duration-300">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsMobileOpen(false)}
          />

          {/* Drawer Menu */}
          <div className="relative w-80 max-w-[88vw] h-full bg-slate-50/95 backdrop-blur-xl border-r border-white/80 shadow-2xl z-10 flex flex-col">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
