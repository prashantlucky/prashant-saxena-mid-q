import React, { useState } from 'react';
import { ExamResult } from '../types';
import {
  FileCheck,
  Search,
  ExternalLink,
  Download,
  Building2,
  Award,
  Users,
  CheckCircle2,
  FileText,
  Filter,
  Clock,
  RefreshCw,
  Check,
  X
} from 'lucide-react';

import { PortalModalItem } from './ApplicationPortalModal';

interface ResultsViewProps {
  results: ExamResult[];
  globalSearchQuery: string;
  onOpenPortalModal?: (item: PortalModalItem) => void;
  onRefreshResults?: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ results, globalSearchQuery, onOpenPortalModal, onRefreshResults }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedFreshness, setSelectedFreshness] = useState<'All' | '7' | '15' | '30' | '60'>('All');
  const [localQuery, setLocalQuery] = useState<string>('');

  // Live Refresh state
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshToast, setRefreshToast] = useState<string | null>(null);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string>(
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  );

  const handleRefreshResults = () => {
    setIsRefreshing(true);
    setRefreshToast(null);
    setTimeout(() => {
      if (onRefreshResults) {
        onRefreshResults();
      }
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLastRefreshedAt(now);
      setIsRefreshing(false);
      setRefreshToast(`Exam Results & Merit Lists refreshed as of ${now}!`);
      setTimeout(() => setRefreshToast(null), 5000);
    }, 700);
  };

  const categories = ['All', 'Govt Exam', 'Entrance Test', 'Bank/Insurance', 'University'];

  const getDaysAgo = (dateStr: string) => {
    if (!dateStr) return 999;
    const itemTime = new Date(dateStr).getTime();
    const refTime = new Date().getTime(); // Always live time
    const diffDays = Math.floor((refTime - itemTime) / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  const filteredResults = results.filter((res) => {
    const query = (globalSearchQuery || localQuery).toLowerCase().trim();
    if (query) {
      const match =
        res.examName.toLowerCase().includes(query) ||
        res.organization.toLowerCase().includes(query) ||
        res.category.toLowerCase().includes(query);
      if (!match) return false;
    }

    if (selectedCategory !== 'All' && res.category !== selectedCategory) return false;

    // Freshness Filter
    if (selectedFreshness !== 'All') {
      const maxDays = parseInt(selectedFreshness, 10);
      const daysAgo = getDaysAgo(res.resultDate);
      if (daysAgo > maxDays) return false;
    }

    return true;
  });

  return (
    <div className="space-y-6">
      {/* Category Header Banner */}
      <div className="liquid-glass-dark rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-white/20 shadow-xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-extrabold text-xs uppercase tracking-wider">
            <FileCheck className="w-4 h-4 text-amber-300" />
            All-India Organization Results Hub
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            Latest Exam Results, Answer Keys & Cutoff Scorecards
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
            Direct access to official merit lists, roll numbers, category-wise cutoff marks (Gen, OBC, SC/ST), and answer key objection portals across SSC, UPSC, NTA, IBPS, and State PSCs.
          </p>
        </div>
      </div>

      {/* Live Synchronization Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 liquid-glass-dark text-white rounded-3xl p-4.5 border border-white/20 shadow-lg">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 backdrop-blur-md">
            <RefreshCw className={`w-5 h-5 text-amber-300 ${isRefreshing ? 'animate-spin' : ''}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-extrabold text-white">
                Official Exam Result Portals Synchronized
              </h3>
              <span className="bg-emerald-400/20 text-emerald-300 text-[10px] px-2.5 py-0.5 rounded-full border border-emerald-400/30 font-extrabold flex items-center gap-1.5 backdrop-blur-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Live Feed Connected
              </span>
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5 font-medium">
              Refreshed at <span className="font-extrabold text-amber-300">{lastRefreshedAt}</span> • Direct scorecards & answer keys.
            </p>
          </div>
        </div>

        <button
          onClick={handleRefreshResults}
          disabled={isRefreshing}
          className="bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs px-4 py-2.5 rounded-2xl transition-all shadow-md flex items-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 text-slate-950 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'Fetching Results...' : 'Refresh Live Results'}</span>
        </button>
      </div>

      {/* Refresh Feedback Toast Banner */}
      {refreshToast && (
        <div className="liquid-glass border border-emerald-500/40 text-emerald-950 px-4 py-3 rounded-2xl text-xs font-bold flex items-center justify-between gap-3 shadow-md animate-fade-in">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{refreshToast}</span>
          </div>
          <button
            onClick={() => setRefreshToast(null)}
            className="text-emerald-700 hover:text-emerald-950 p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filter Tabs & Search Bar */}
      <div className="space-y-4 liquid-glass border border-white/80 rounded-3xl p-5 text-slate-900 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-extrabold px-4 py-2 rounded-2xl border transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-950 text-white border-blue-900 shadow-sm'
                    : 'liquid-pill text-slate-700 hover:bg-white border-white/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Local Search Input */}
          <div className="relative min-w-[240px] flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search exam name or organization..."
              className="w-full liquid-pill text-slate-900 text-xs pl-10 pr-4 py-2.5 rounded-2xl border border-white/80 focus:outline-none focus:border-blue-950 focus:bg-white font-bold"
            />
          </div>
        </div>

        {/* Freshness Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/60 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-500 font-extrabold flex items-center gap-1 text-xs">
              <Clock className="w-3.5 h-3.5 text-blue-950" />
              Result Freshness:
            </span>
            {[
              { label: 'All Time', value: 'All' },
              { label: 'Last 7 Days', value: '7' },
              { label: 'Last 15 Days', value: '15' },
              { label: 'Last 30 Days', value: '30' },
              { label: 'Last 60 Days', value: '60' },
            ].map((f) => (
              <button
                key={f.value}
                onClick={() => setSelectedFreshness(f.value as any)}
                className={`px-3 py-1.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
                  selectedFreshness === f.value
                    ? 'bg-blue-950 text-white shadow-sm'
                    : 'liquid-pill text-slate-700 hover:bg-white border-white/80'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="text-slate-500 text-[11px] font-bold">
            Showing <strong className="text-slate-900 font-black">{filteredResults.length}</strong> exam results
            {selectedFreshness !== 'All' && ` (Last ${selectedFreshness} days)`}
          </div>
        </div>
      </div>

      {/* Results List Grid */}
      <div className="space-y-4">
        {filteredResults.length === 0 ? (
          <div className="liquid-glass border border-white/80 rounded-3xl p-12 text-center text-slate-500 space-y-2 shadow-md">
            <FileCheck className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="text-base font-extrabold text-slate-900">No results found</h3>
            <p className="text-xs text-slate-500">Try adjusting your category filter or search keywords.</p>
          </div>
        ) : (
          filteredResults.map((res) => (
            <div
              key={res.id}
              className="liquid-glass liquid-glass-hover border border-white/80 rounded-3xl p-5 sm:p-6 text-slate-900 shadow-md transition-all space-y-4"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-emerald-800 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                      {res.category}
                    </span>

                    <span
                      className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                        res.status === 'Declared'
                          ? 'bg-blue-950 text-white'
                          : 'bg-amber-400 text-slate-950'
                      }`}
                    >
                      {res.status}
                    </span>

                    <span className="text-[11px] text-slate-500 font-extrabold">
                      Declared on {res.resultDate}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {res.examName}
                  </h3>

                  <div className="text-xs text-slate-700 font-extrabold flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-950 shrink-0" />
                    <span>{res.organization}</span>
                  </div>

                  {res.totalCandidates && (
                    <div className="text-xs text-slate-500 font-bold flex items-center gap-1.5 pt-0.5">
                      <Users className="w-3.5 h-3.5 text-blue-950" />
                      <span>{res.totalCandidates}</span>
                    </div>
                  )}

                  {/* Cutoff Breakdown Cards */}
                  <div className="liquid-pill p-3.5 rounded-2xl border border-white/80 space-y-2 mt-2">
                    <span className="text-[11px] font-extrabold text-slate-800 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-amber-500" />
                      Official Cutoff Marks
                    </span>

                    <div className="grid grid-cols-3 gap-2 text-xs text-slate-800 pt-1">
                      <div className="bg-white/90 p-2.5 rounded-2xl border border-slate-200/80 text-center shadow-2xs">
                        <span className="text-[10px] text-slate-500 block font-bold">General / UR</span>
                        <span className="font-black text-amber-600">{res.cutoffGeneral}</span>
                      </div>

                      <div className="bg-white/90 p-2.5 rounded-2xl border border-slate-200/80 text-center shadow-2xs">
                        <span className="text-[10px] text-slate-500 block font-bold">OBC NCL</span>
                        <span className="font-black text-blue-950">{res.cutoffObc}</span>
                      </div>

                      <div className="bg-white/90 p-2.5 rounded-2xl border border-slate-200/80 text-center shadow-2xs">
                        <span className="text-[10px] text-slate-500 block font-bold">SC / ST</span>
                        <span className="font-black text-emerald-600">{res.cutoffScSt}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Action Links */}
                <div className="flex flex-col justify-end gap-2 shrink-0 min-w-[190px] pt-2 md:pt-0 border-t md:border-t-0 md:border-l border-slate-200/60 md:pl-4">
                  <button
                    onClick={() => {
                      if (onOpenPortalModal) {
                        onOpenPortalModal({
                          title: `${res.examName} Final Result & Merit List Portal`,
                          organization: res.organization,
                          type: 'Exam Result',
                          applyUrl: res.directResultUrl
                        });
                      } else {
                        window.open(res.directResultUrl, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    className="w-full bg-gradient-to-r from-blue-950 to-indigo-950 hover:from-slate-900 hover:to-blue-900 text-white font-extrabold text-xs px-4 py-2.5 rounded-2xl transition-all shadow-md flex items-center justify-center gap-1.5 border border-white/20 cursor-pointer"
                  >
                    <span>Check Result Direct</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>

                  {res.answerKeyPdfUrl && (
                    <button
                      onClick={() => {
                        if (onOpenPortalModal) {
                          onOpenPortalModal({
                            title: `${res.examName} Official Answer Key PDF`,
                            organization: res.organization,
                            type: 'Official Notification',
                            pdfUrl: res.answerKeyPdfUrl
                          });
                        } else {
                          window.open(res.answerKeyPdfUrl, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      className="w-full liquid-pill hover:bg-white text-slate-800 font-bold text-xs px-3 py-2 rounded-2xl transition-all flex items-center justify-center gap-1.5 border border-white/80 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-900" />
                      Answer Key PDF
                    </button>
                  )}

                  {res.meritListUrl && (
                    <button
                      onClick={() => {
                        if (onOpenPortalModal) {
                          onOpenPortalModal({
                            title: `${res.examName} Selected Roll Number List PDF`,
                            organization: res.organization,
                            type: 'Exam Result',
                            pdfUrl: res.meritListUrl
                          });
                        } else {
                          window.open(res.meritListUrl, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      className="w-full bg-amber-400/20 hover:bg-amber-400/30 text-amber-950 font-bold text-xs px-3 py-2 rounded-2xl transition-all flex items-center justify-center gap-1 border border-amber-400/40 cursor-pointer"
                    >
                      <Download className="w-3 h-3 text-amber-600" />
                      Selected Roll No List
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
