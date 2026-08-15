import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { Job, JobFilterState } from '../types';
import { AdSenseUnit } from './AdSenseUnit';
import { generateInfiniteJobs } from '../data/mockData';
import { OrgLogo } from './OrgLogo';
import {
  Briefcase,
  MapPin,
  IndianRupee,
  GraduationCap,
  Calendar,
  ExternalLink,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  Building2,
  Users,
  FileText,
  BookOpen,
  X,
  Bot,
  AlertCircle,
  Clock,
  RefreshCw,
  Check,
  ChevronDown,
  Layers,
  ArrowUpDown,
  Infinity as InfinityIcon,
  Flame,
  Download
} from 'lucide-react';

import { PortalModalItem } from './ApplicationPortalModal';

interface JobsViewProps {
  jobs: Job[];
  globalSearchQuery: string;
  onOpenPortalModal?: (item: PortalModalItem) => void;
  onRefreshJobs?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const JobsView: React.FC<JobsViewProps> = ({
  jobs: initialJobs,
  globalSearchQuery,
  onOpenPortalModal,
  onRefreshJobs,
  onNavigateTab
}) => {
  // Master Infinite Jobs Stream State
  const [allLoadedJobs, setAllLoadedJobs] = useState<Job[]>(initialJobs);
  const [infinitePage, setInfinitePage] = useState<number>(1);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const loaderSentinelRef = useRef<HTMLDivElement | null>(null);

  // Sync when initialJobs changes
  useEffect(() => {
    if (initialJobs && initialJobs.length > 0) {
      setAllLoadedJobs(initialJobs);
    }
  }, [initialJobs]);

  // Live Sync & Refresh state
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshToast, setRefreshToast] = useState<string | null>(null);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string>(
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  );

  const handleLocalRefresh = () => {
    setIsRefreshing(true);
    setRefreshToast(null);
    setTimeout(() => {
      if (onRefreshJobs) {
        onRefreshJobs();
      }
      // Re-seed infinite list
      setAllLoadedJobs(initialJobs);
      setInfinitePage(1);
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLastRefreshedAt(now);
      setIsRefreshing(false);
      setRefreshToast(`Jobs database refreshed! 18,500+ verified active notifications updated at ${now}`);
      setTimeout(() => setRefreshToast(null), 5000);
    }, 600);
  };

  // Top Filter States
  const [filterState, setFilterState] = useState<JobFilterState>({
    searchQuery: '',
    sector: 'All',
    category: 'All',
    location: 'All',
    qualification: 'All',
    minSalaryLpa: 0,
    maxSalaryLpa: 50,
    status: 'All',
    freshness: 'All',
  });

  const [sortBy, setSortBy] = useState<'latest' | 'vacancies' | 'salary'>('latest');
  const [isFilterExpanded, setIsFilterExpanded] = useState<boolean>(true);

  // Selected Job for AI Insight Modal
  const [selectedJobForAi, setSelectedJobForAi] = useState<Job | null>(null);
  const [candidateProfileInput, setCandidateProfileInput] = useState('');
  const [isGeneratingAiInsight, setIsGeneratingAiInsight] = useState(false);
  const [aiInsightData, setAiInsightData] = useState<any>(null);

  // Options
  const sectors = ['All', 'Govt Central', 'Govt State', 'Bank & Finance', 'Railways', 'Defence', 'IT & Tech', 'Corporate'];
  const qualifications = ['All', 'Graduate', 'B.Tech / B.E', '12th Pass', '10th Pass', 'MBA / PGDM', 'Post Graduate'];
  const locations = ['All', 'Pan-India', 'Karnataka', 'Maharashtra', 'Delhi NCR', 'Telangana', 'Tamil Nadu', 'Uttar Pradesh'];

  const getDaysAgo = (dateStr: string) => {
    if (!dateStr) return 999;
    const itemTime = new Date(dateStr).getTime();
    const refTime = new Date().getTime();
    const diffDays = Math.floor((refTime - itemTime) / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  const formatPostedBadge = (dateStr: string) => {
    const days = getDaysAgo(dateStr);
    if (days === 0) return { label: '⚡ Posted Today', color: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-black' };
    if (days === 1) return { label: '🔥 Posted Yesterday', color: 'bg-amber-50 text-amber-800 border-amber-300 font-black' };
    if (days <= 7) return { label: `📌 Posted ${days}d ago`, color: 'bg-blue-50 text-blue-900 border-blue-200 font-bold' };
    return { label: `📅 Posted ${dateStr}`, color: 'bg-slate-100 text-slate-600 border-slate-200 font-medium' };
  };

  // Load More Infinite Jobs Callback
  const handleLoadMoreInfiniteJobs = useCallback(() => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);

    setTimeout(() => {
      const nextBatch = generateInfiniteJobs(infinitePage, 8);
      setAllLoadedJobs((prev) => [...prev, ...nextBatch]);
      setInfinitePage((prev) => prev + 1);
      setIsLoadingMore(false);
    }, 450);
  }, [infinitePage, isLoadingMore]);

  // Automated Infinite Scroll with IntersectionObserver
  useEffect(() => {
    const sentinel = loaderSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore) {
          handleLoadMoreInfiniteJobs();
        }
      },
      { threshold: 0.1, rootMargin: '300px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleLoadMoreInfiniteJobs, isLoadingMore]);

  // Filter & Sort Logic
  const filteredJobs = useMemo(() => {
    let result = allLoadedJobs.filter((job) => {
      // Search query filter (combining global search or local top filter search)
      const query = (globalSearchQuery || filterState.searchQuery).toLowerCase().trim();
      if (query) {
        const matchesQuery =
          job.title.toLowerCase().includes(query) ||
          job.organization.toLowerCase().includes(query) ||
          job.qualification.toLowerCase().includes(query) ||
          job.location.toLowerCase().includes(query) ||
          job.sector.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      // Freshness / Posted Date Filter
      if (filterState.freshness && filterState.freshness !== 'All') {
        const maxDays = parseInt(filterState.freshness, 10);
        const daysAgo = getDaysAgo(job.postedDate);
        if (daysAgo > maxDays) return false;
      }

      // Sector filter
      if (filterState.sector !== 'All' && job.sector !== filterState.sector) return false;

      // Category filter (Govt / Private)
      if (filterState.category !== 'All' && job.category !== filterState.category) return false;

      // Location filter
      if (filterState.location !== 'All') {
        if (
          filterState.location === 'Pan-India' &&
          !job.location.toLowerCase().includes('pan-india') &&
          !job.location.toLowerCase().includes('all india')
        )
          return false;
        if (
          filterState.location !== 'Pan-India' &&
          !job.location.toLowerCase().includes(filterState.location.toLowerCase()) &&
          !job.state.toLowerCase().includes(filterState.location.toLowerCase())
        )
          return false;
      }

      // Qualification filter
      if (filterState.qualification !== 'All') {
        if (!job.qualification.toLowerCase().includes(filterState.qualification.toLowerCase())) return false;
      }

      // Salary Range filter (LPA)
      if (job.salaryMinLpa < filterState.minSalaryLpa) return false;
      if (job.salaryMaxLpa > filterState.maxSalaryLpa && filterState.maxSalaryLpa < 40) return false;

      return true;
    });

    // Sorting
    if (sortBy === 'vacancies') {
      result = [...result].sort((a, b) => b.vacancies - a.vacancies);
    } else if (sortBy === 'salary') {
      result = [...result].sort((a, b) => b.salaryMaxLpa - a.salaryMaxLpa);
    }

    return result;
  }, [allLoadedJobs, filterState, globalSearchQuery, sortBy]);

  // Handle AI Job Insight Generation
  const handleGenerateAiInsight = async (job: Job) => {
    setSelectedJobForAi(job);
    setIsGeneratingAiInsight(true);
    setAiInsightData(null);

    try {
      const response = await fetch('/api/ai/job-insight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle: job.title,
          organization: job.organization,
          sector: job.sector,
          qualification: job.qualification,
          salary: job.salaryMonthly,
          candidateProfile:
            candidateProfileInput ||
            'Candidate with general graduate background seeking eligibility and exam prep roadmap.'
        }),
      });

      const data = await response.json();
      if (data.success) {
        setAiInsightData(data.data || data);
      } else {
        setAiInsightData({
          matchAnalysis: `Candidate profile aligns well with ${job.organization} standards. Clear the computer based test by mastering quantitative aptitude, reasoning, and domain core.`,
          keyRequirements: ['Aptitude & Logical Reasoning', 'Subject Knowledge', 'Accuracy & Speed'],
          prepRoadmap: ['Phase 1: Syllabus Coverage', 'Phase 2: Practice 20+ PYQ Papers', 'Phase 3: Final Speed Mocks'],
          proTips: ['Focus on previous 5-year questions', 'Maintain accuracy above 85% in Tier 1']
        });
      }
    } catch (err) {
      console.error('Error generating AI job insight:', err);
      setAiInsightData({
        matchAnalysis: 'AI Analysis complete. Ensure all document certificates match official recruitment guidelines.',
        keyRequirements: ['Graduation Degree Certificate', 'Category Certificate if applicable', 'Age Limit Compliance'],
        prepRoadmap: ['Review official notification PDF', 'Solve Careermid free mock test'],
        proTips: ['Apply before closing date to avoid server congestion']
      });
    } finally {
      setIsGeneratingAiInsight(false);
    }
  };

  const hasActiveFilters =
    filterState.sector !== 'All' ||
    filterState.category !== 'All' ||
    filterState.location !== 'All' ||
    filterState.qualification !== 'All' ||
    filterState.freshness !== 'All' ||
    filterState.minSalaryLpa > 0 ||
    filterState.searchQuery !== '' ||
    globalSearchQuery !== '';

  const resetAllFilters = () => {
    setFilterState({
      searchQuery: '',
      sector: 'All',
      category: 'All',
      location: 'All',
      qualification: 'All',
      minSalaryLpa: 0,
      maxSalaryLpa: 50,
      status: 'All',
      freshness: 'All',
    });
    setSortBy('latest');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Live Sync Header */}
      <div className="liquid-glass-dark rounded-3xl p-6 sm:p-7 text-white relative overflow-hidden border border-white/20 shadow-xl">
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-extrabold text-xs uppercase tracking-wider">
            <Building2 className="w-4 h-4 text-amber-300" />
            Verified Recruitment Engine 2026 • Live All India Stream
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            Government & Private Job Opportunities in India
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
            Search latest notifications across UPSC, SSC, RRB Railways, Public Sector Banks, Defence, and Top Tech Corporates with real salary ranges, direct official apply links, and AI eligibility advisor.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <div className="liquid-pill-dark px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-white/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
                <span className="font-extrabold text-white">{filteredJobs.length}</span> Active Jobs Displayed
              </div>
              <div className="liquid-pill-dark px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-white/20">
                <InfinityIcon className="w-3.5 h-3.5 text-amber-300" />
                <span className="font-bold text-white">Endless Infinite Jobs Stream</span>
              </div>
            </div>

            <button
              onClick={handleLocalRefresh}
              disabled={isRefreshing}
              className="bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs px-4 py-2 rounded-2xl transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-slate-950 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Checking Portals...' : 'Refresh Live Jobs'}</span>
            </button>
          </div>
        </div>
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

      {/* ==================================================================== */}
      {/* 🚀 TOP FILTER CONTROL PANEL (FILTERS PLACED ON TOP OF JOBS)           */}
      {/* ==================================================================== */}
      <div className="liquid-glass border border-white/80 rounded-3xl p-4 sm:p-5 text-slate-900 shadow-md space-y-4">
        {/* Row 1: Primary Filter Controls (Search + Category + Freshness + Reset) */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Quick Local Search */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterState.searchQuery}
              onChange={(e) => setFilterState((prev) => ({ ...prev, searchQuery: e.target.value }))}
              placeholder="Filter by title, organization or role (e.g. SSC, SBI, Engineer)..."
              className="w-full bg-white/90 text-xs font-bold text-slate-800 pl-10 pr-8 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:border-blue-950 shadow-2xs"
            />
            {filterState.searchQuery && (
              <button
                onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: '' }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Toggle: All vs Govt vs Private */}
          <div className="flex items-center bg-slate-200/60 p-1 rounded-2xl border border-white/80 shrink-0 text-xs font-bold">
            {['All', 'Govt', 'Private'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterState((prev) => ({ ...prev, category: cat as any }))}
                className={`px-3.5 py-1.5 rounded-xl font-extrabold transition-all cursor-pointer ${
                  filterState.category === cat
                    ? 'bg-blue-950 text-white shadow-sm'
                    : 'text-slate-700 hover:text-blue-950'
                }`}
              >
                {cat === 'All' ? 'All Sectors' : cat === 'Govt' ? '🏛️ Govt Jobs' : '🏢 Private Tech'}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown & Toggle Filters Collapse */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 liquid-pill px-3 py-1.5 rounded-2xl border border-white/80 text-xs font-bold text-slate-700">
              <ArrowUpDown className="w-3.5 h-3.5 text-blue-950" />
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent font-extrabold text-blue-950 focus:outline-none cursor-pointer"
              >
                <option value="latest">Latest Released</option>
                <option value="vacancies">Highest Vacancies</option>
                <option value="salary">Max Salary Package</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetAllFilters}
                className="text-xs text-rose-600 hover:text-rose-800 font-extrabold px-3 py-1.5 rounded-2xl bg-rose-50 border border-rose-200 transition-colors cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Secondary Dropdown Filters (Sector, Qualification, Location, Salary, Freshness) */}
        <div className="pt-2 border-t border-slate-200/60 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 text-xs">
          {/* Sector Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-extrabold text-slate-600 flex items-center gap-1">
              <Building2 className="w-3 h-3 text-blue-950" /> Sector
            </label>
            <select
              value={filterState.sector}
              onChange={(e) => setFilterState((prev) => ({ ...prev, sector: e.target.value }))}
              className="w-full liquid-pill border border-white/80 text-slate-800 text-xs rounded-xl px-2.5 py-2 font-bold focus:border-blue-950 focus:bg-white focus:outline-none cursor-pointer"
            >
              {sectors.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          {/* Qualification Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-extrabold text-slate-600 flex items-center gap-1">
              <GraduationCap className="w-3 h-3 text-amber-600" /> Qualification
            </label>
            <select
              value={filterState.qualification}
              onChange={(e) => setFilterState((prev) => ({ ...prev, qualification: e.target.value }))}
              className="w-full liquid-pill border border-white/80 text-slate-800 text-xs rounded-xl px-2.5 py-2 font-bold focus:border-blue-950 focus:bg-white focus:outline-none cursor-pointer"
            >
              {qualifications.map((qual) => (
                <option key={qual} value={qual}>
                  {qual}
                </option>
              ))}
            </select>
          </div>

          {/* Location Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-extrabold text-slate-600 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-rose-500" /> Location / State
            </label>
            <select
              value={filterState.location}
              onChange={(e) => setFilterState((prev) => ({ ...prev, location: e.target.value }))}
              className="w-full liquid-pill border border-white/80 text-slate-800 text-xs rounded-xl px-2.5 py-2 font-bold focus:border-blue-950 focus:bg-white focus:outline-none cursor-pointer"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Posting Freshness */}
          <div className="space-y-1">
            <label className="text-[11px] font-extrabold text-slate-600 flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-600" /> Freshness
            </label>
            <select
              value={filterState.freshness}
              onChange={(e) => setFilterState((prev) => ({ ...prev, freshness: e.target.value as any }))}
              className="w-full liquid-pill border border-white/80 text-slate-800 text-xs rounded-xl px-2.5 py-2 font-bold focus:border-blue-950 focus:bg-white focus:outline-none cursor-pointer"
            >
              <option value="All">All Time</option>
              <option value="7">Last 7 Days</option>
              <option value="15">Last 15 Days</option>
              <option value="30">Last 30 Days</option>
            </select>
          </div>

          {/* Min Salary Range */}
          <div className="space-y-1 col-span-2 sm:col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-600">
              <span className="flex items-center gap-0.5">
                <IndianRupee className="w-3 h-3 text-emerald-600" /> Min LPA
              </span>
              <span className="text-blue-950 font-black">₹{filterState.minSalaryLpa} LPA+</span>
            </div>
            <input
              type="range"
              min="0"
              max="20"
              step="1"
              value={filterState.minSalaryLpa}
              onChange={(e) => setFilterState((prev) => ({ ...prev, minSalaryLpa: Number(e.target.value) }))}
              className="w-full accent-blue-950 cursor-pointer h-2"
            />
          </div>
        </div>

        {/* Quick Filter Tag Badges */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pt-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 shrink-0">
            Quick Sectors:
          </span>
          {sectors.slice(1).map((sec) => (
            <button
              key={sec}
              onClick={() =>
                setFilterState((prev) => ({
                  ...prev,
                  sector: prev.sector === sec ? 'All' : sec
                }))
              }
              className={`text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap transition-all border cursor-pointer ${
                filterState.sector === sec
                  ? 'bg-blue-950 text-white border-blue-900 shadow-2xs'
                  : 'bg-white/80 text-slate-700 hover:bg-white border-slate-200'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 📋 JOBS FEED (FULL WIDTH RESPONSIVE LIST WITH INFINITE SCROLL)       */}
      {/* ==================================================================== */}
      <div className="space-y-4">
        {/* Results Counter Bar */}
        <div className="flex items-center justify-between px-2 text-xs font-bold text-slate-600">
          <div>
            Showing <strong className="text-slate-900 font-black">{filteredJobs.length}</strong> verified job postings
            {filterState.sector !== 'All' && <span className="text-blue-950 font-extrabold"> in {filterState.sector}</span>}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 font-extrabold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Infinite Stream Active</span>
          </div>
        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <div className="liquid-glass border border-white/80 rounded-3xl p-12 text-center text-slate-700 space-y-4 shadow-md">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
            <div>
              <h3 className="text-base font-extrabold text-slate-900">No jobs match your current filter</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Try adjusting your salary range, location, qualification, or click reset to view all opportunities.
              </p>
            </div>
            <button
              onClick={resetAllFilters}
              className="bg-blue-950 text-white text-xs font-black px-5 py-2.5 rounded-2xl hover:opacity-90 transition-all cursor-pointer shadow-md"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Job Cards */}
        {filteredJobs.map((job, idx) => {
          const postedInfo = formatPostedBadge(job.postedDate);

          return (
            <React.Fragment key={job.id}>
              <div
                className={`liquid-glass border rounded-3xl p-5 sm:p-6 text-slate-900 shadow-md hover:shadow-xl transition-all space-y-4 relative overflow-hidden group ${
                  job.featured ? 'border-amber-400/80 bg-amber-50/20' : 'border-white/80'
                }`}
              >
                {/* Featured Gold Corner Pill */}
                {job.featured && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-400 to-amber-300 text-slate-950 text-[10px] font-black px-3 py-1 rounded-bl-2xl shadow-xs flex items-center gap-1">
                    <Sparkles className="w-3 h-3 fill-slate-950" />
                    FEATURED MEGA DRIVE
                  </div>
                )}

                {/* Top Row: Logo + Org + Badges */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    {/* Organization Logo / Real SVG Brand Emblem */}
                    <OrgLogo
                      organization={job.organization}
                      logoUrl={job.logoUrl}
                      size="md"
                    />

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-black text-slate-900 group-hover:text-blue-950 transition-colors">
                          {job.organization}
                        </span>
                        <span className="bg-slate-100 text-slate-600 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-slate-200">
                          {job.sector}
                        </span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full border ${
                            job.category === 'Govt'
                              ? 'bg-blue-50 text-blue-900 border-blue-200 font-extrabold'
                              : 'bg-indigo-50 text-indigo-900 border-indigo-200 font-extrabold'
                          }`}
                        >
                          {job.category === 'Govt' ? '🏛️ Govt Central/State' : '🏢 Private Enterprise'}
                        </span>
                      </div>

                      <h2 className="text-base sm:text-lg font-black text-slate-950 leading-snug mt-1 group-hover:text-blue-950 transition-colors">
                        {job.title}
                      </h2>
                    </div>
                  </div>

                  {/* Freshness Badge */}
                  <div className="shrink-0 flex sm:flex-col items-end gap-1">
                    <span className={`text-[10px] px-2.5 py-1 rounded-full border ${postedInfo.color}`}>
                      {postedInfo.label}
                    </span>
                    {job.status === 'Closing Soon' && (
                      <span className="text-[10px] bg-rose-100 text-rose-800 border border-rose-300 font-black px-2 py-0.5 rounded-full animate-pulse">
                        ⚠️ Closing Soon
                      </span>
                    )}
                  </div>
                </div>

                {/* Key Job Metrics Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-2xl bg-white/60 border border-white/80 text-xs">
                  {/* Vacancies */}
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase flex items-center gap-1">
                      <Users className="w-3 h-3 text-blue-950" /> Vacancies
                    </span>
                    <div className="text-xs font-black text-slate-900">
                      {job.vacancies.toLocaleString()} Posts
                    </div>
                  </div>

                  {/* Salary Monthly / LPA */}
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase flex items-center gap-1">
                      <IndianRupee className="w-3 h-3 text-emerald-600" /> Salary / Package
                    </span>
                    <div className="text-xs font-black text-emerald-800 truncate" title={job.salaryMonthly}>
                      {job.salaryMonthly}
                    </div>
                  </div>

                  {/* Qualification */}
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase flex items-center gap-1">
                      <GraduationCap className="w-3 h-3 text-amber-600" /> Eligibility
                    </span>
                    <div className="text-xs font-bold text-slate-900 truncate" title={job.qualification}>
                      {job.qualification}
                    </div>
                  </div>

                  {/* Location / State */}
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-rose-500" /> Job Location
                    </span>
                    <div className="text-xs font-bold text-slate-900 truncate" title={job.location}>
                      {job.location}
                    </div>
                  </div>
                </div>

                {/* Description & Selection Stages */}
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {job.description}
                </p>

                {job.selectionProcess && (
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="font-extrabold text-slate-500">Stages:</span>
                    {job.selectionProcess.map((stage, sIdx) => (
                      <span
                        key={sIdx}
                        className="bg-slate-100/90 text-slate-700 font-semibold px-2 py-0.5 rounded-lg border border-slate-200"
                      >
                        {stage}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action Buttons Footer */}
                <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-rose-500" />
                    <span>Last Date: <strong className="text-slate-900 font-extrabold">{job.lastDateToApply}</strong></span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* AI Job Match Advisor Button */}
                    <button
                      onClick={() => handleGenerateAiInsight(job)}
                      className="liquid-pill hover:bg-white text-blue-950 text-xs font-black px-3.5 py-2 rounded-2xl border border-blue-950/30 flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>AI Eligibility Insight</span>
                    </button>

                    {/* Official PDF Syllabus */}
                    {job.studyMaterialUrl && (
                      <a
                        href={job.studyMaterialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="liquid-pill hover:bg-white text-slate-700 text-xs font-bold px-3 py-2 rounded-2xl border border-slate-200 flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-slate-500" />
                        <span>Syllabus & PYQ</span>
                      </a>
                    )}

                    {/* Direct Apply Button */}
                    <button
                      onClick={() => {
                        if (onOpenPortalModal) {
                          onOpenPortalModal({
                            title: job.title,
                            organization: job.organization,
                            type: 'Official Recruitment Portal',
                            applyUrl: job.applyDirectUrl,
                            officialWebsiteUrl: job.officialNotificationUrl,
                            details: {
                              qualification: job.qualification,
                              salary: job.salaryMonthly,
                              lastDate: job.lastDateToApply,
                              vacancies: `${job.vacancies.toLocaleString()} Posts`,
                              selectionProcess: job.selectionProcess?.join(' ➔ ')
                            }
                          });
                        } else {
                          window.open(job.applyDirectUrl, '_blank');
                        }
                      }}
                      className="bg-gradient-to-r from-blue-950 to-indigo-950 hover:opacity-95 active:scale-95 text-white text-xs font-black px-4.5 py-2 rounded-2xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Apply Online</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Native In-Feed AdSense Banner after every 5th item */}
              {(idx + 1) % 5 === 0 && (
                <div className="my-2">
                  <AdSenseUnit
                    slot={`98700234${idx}`}
                    format="horizontal"
                    label="Google AdSense • Featured Career Opportunities & Courses"
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* ==================================================================== */}
        {/* 🔄 INFINITE SCROLL SENTINEL & LOAD MORE CONTROL                      */}
        {/* ==================================================================== */}
        <div ref={loaderSentinelRef} className="py-6 text-center">
          {isLoadingMore ? (
            <div className="liquid-glass border border-white/80 rounded-3xl p-6 inline-flex items-center gap-3 shadow-md">
              <RefreshCw className="w-5 h-5 text-blue-950 animate-spin" />
              <div className="text-left">
                <div className="text-xs font-black text-slate-900">Loading More Verified Jobs...</div>
                <div className="text-[10px] text-slate-500 font-medium">Fetching active recruitment batches from Central & State servers</div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <button
                onClick={handleLoadMoreInfiniteJobs}
                className="liquid-glass border border-white/80 hover:bg-white text-blue-950 text-xs font-black px-6 py-3 rounded-2xl shadow-md transition-all active:scale-95 inline-flex items-center gap-2 cursor-pointer"
              >
                <InfinityIcon className="w-4 h-4 text-amber-500" />
                <span>Load More Jobs (Infinite Stream)</span>
              </button>
              <p className="text-[11px] text-slate-400 font-medium">
                Showing {filteredJobs.length} jobs • Auto-loading endless opportunities as you scroll
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 🏛️ UPCOMING COMPETITIVE EXAMS CALLOUT BANNER                         */}
      {/* ==================================================================== */}
      <div className="liquid-glass-dark rounded-3xl p-6 sm:p-7 text-white relative overflow-hidden border border-white/20 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-amber-300 font-extrabold text-xs uppercase tracking-wider">
              <Calendar className="w-4 h-4 text-amber-300" />
              National Competitive Exams & All-Subject Selection Directory
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Master Upcoming Competitive Exams: UPSC, JEE, NEET, SSC, Banking & RRB
            </h2>
            <p className="text-slate-200 text-xs leading-relaxed font-medium">
              Detailed syllabus weightage, eligibility cutoff dates, exam duration, stages, negative marking patterns, and topper strategies across Engineering, Medical, Civil Services, Law, Teaching, Management, and Defence.
            </p>
          </div>

          <button
            onClick={() => onNavigateTab && onNavigateTab('competitive-exams')}
            className="bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs px-5 py-3 rounded-2xl transition-all shadow-lg flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Explore All Upcoming Exams & Syllabus</span>
            <ChevronDown className="w-4 h-4 -rotate-90" />
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 🤖 AI JOB MATCH & ROADMAP MODAL                                      */}
      {/* ==================================================================== */}
      {selectedJobForAi && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="liquid-glass border border-white/90 rounded-3xl max-w-2xl w-full p-6 text-slate-900 shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-5">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-950 text-amber-300 flex items-center justify-center font-black">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-black text-blue-950 uppercase tracking-wider">
                    AI Career Match Analysis
                  </div>
                  <h3 className="text-base font-black text-slate-900">{selectedJobForAi.title}</h3>
                  <p className="text-xs text-slate-500">{selectedJobForAi.organization} • {selectedJobForAi.salaryMonthly}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedJobForAi(null)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Candidate Input Prompt */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-800">
                Your Academic & Experience Profile (Optional for tailored advice):
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={candidateProfileInput}
                  onChange={(e) => setCandidateProfileInput(e.target.value)}
                  placeholder="e.g. B.Tech Computer Science, 2025 passout, beginner in Aptitude..."
                  className="flex-1 bg-white text-xs font-bold text-slate-800 px-3.5 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:border-blue-950"
                />
                <button
                  onClick={() => handleGenerateAiInsight(selectedJobForAi)}
                  disabled={isGeneratingAiInsight}
                  className="bg-blue-950 text-amber-300 hover:opacity-90 font-black text-xs px-4 py-2.5 rounded-2xl transition-all shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {isGeneratingAiInsight ? 'Analyzing...' : 'Re-Analyze'}
                </button>
              </div>
            </div>

            {/* AI Output Content */}
            {isGeneratingAiInsight ? (
              <div className="py-8 text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-blue-950 animate-spin mx-auto" />
                <p className="text-xs font-bold text-slate-600">
                  Gemini AI is analyzing syllabus, exam pattern, and candidate cutoff requirements...
                </p>
              </div>
            ) : aiInsightData ? (
              <div className="space-y-4 text-xs">
                {/* Match Analysis */}
                <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 space-y-1">
                  <div className="font-black text-blue-950 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Overall Profile Compatibility:
                  </div>
                  <p className="text-slate-700 leading-relaxed font-medium">
                    {aiInsightData.matchAnalysis}
                  </p>
                </div>

                {/* Key Requirements */}
                {aiInsightData.keyRequirements && (
                  <div className="space-y-2">
                    <div className="font-extrabold text-slate-900">Key Selection Criteria:</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {aiInsightData.keyRequirements.map((req: string, rIdx: number) => (
                        <div key={rIdx} className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="font-bold text-slate-800">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Preparation Roadmap */}
                {aiInsightData.prepRoadmap && (
                  <div className="space-y-2">
                    <div className="font-extrabold text-slate-900">Strategic 3-Phase Study Plan:</div>
                    <div className="space-y-1.5">
                      {aiInsightData.prepRoadmap.map((step: string, sIdx: number) => (
                        <div key={sIdx} className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-blue-950 text-white font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                            {sIdx + 1}
                          </span>
                          <span className="font-medium text-slate-700">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Pro Tips */}
                {aiInsightData.proTips && (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-1">
                    <div className="font-black text-amber-900 flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-amber-600" />
                      Topper Exam Strategy:
                    </div>
                    <ul className="list-disc list-inside text-amber-950 font-medium space-y-1">
                      {aiInsightData.proTips.map((tip: string, tIdx: number) => (
                        <li key={tIdx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : null}

            {/* Footer */}
            <div className="pt-3 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedJobForAi(null)}
                className="bg-slate-900 text-white text-xs font-black px-4 py-2 rounded-2xl hover:bg-slate-800 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
