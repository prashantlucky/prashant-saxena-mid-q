import React, { useState } from 'react';
import { Institution } from '../types';
import {
  GraduationCap,
  Star,
  MapPin,
  Award,
  IndianRupee,
  Building2,
  Search,
  CheckCircle2,
  X,
  Layers,
  Sparkles,
  ArrowRightLeft,
  ExternalLink,
  BookOpen,
  Calculator,
  Download,
  ShieldCheck,
  TrendingUp,
  SlidersHorizontal,
  FileText
} from 'lucide-react';

import { PortalModalItem } from './ApplicationPortalModal';

interface CollegesViewProps {
  institutions: Institution[];
  globalSearchQuery: string;
  onOpenPortalModal?: (item: PortalModalItem) => void;
}

export const CollegesView: React.FC<CollegesViewProps> = ({ institutions, globalSearchQuery, onOpenPortalModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [localSearch, setLocalSearch] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'directory' | 'roiCalculator'>('directory');

  // Selected Institutions for Side-by-Side Comparison Matrix
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState<boolean>(false);

  // ROI Calculator State
  const [calculatorCollegeId, setCalculatorCollegeId] = useState<string>(institutions[0]?.id || 'inst-1');
  const [selectedCourseIndex, setSelectedCourseIndex] = useState<number>(0);
  const [annualHostelFee, setAnnualHostelFee] = useState<number>(80000);
  const [loanInterestRate, setLoanInterestRate] = useState<number>(8.5);

  const categories = [
    'All',
    'Engineering',
    'Medical',
    'Management (MBA)',
    'Arts & Science',
    'Law'
  ];

  const filteredInstitutions = institutions.filter((inst) => {
    const query = (globalSearchQuery || localSearch).toLowerCase().trim();
    if (query) {
      const match =
        inst.name.toLowerCase().includes(query) ||
        inst.location.toLowerCase().includes(query) ||
        inst.state.toLowerCase().includes(query) ||
        inst.code.toLowerCase().includes(query);
      if (!match) return false;
    }

    if (selectedCategory !== 'All' && inst.category !== selectedCategory) return false;
    if (inst.rating < minRating) return false;

    return true;
  });

  const toggleCompare = (id: string) => {
    setSelectedForCompare((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        alert('You can compare a maximum of 3 colleges side-by-side.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const selectedCollegesList = institutions.filter((inst) => selectedForCompare.includes(inst.id));

  // Current college for ROI calculation
  const currentCalcCollege = institutions.find((inst) => inst.id === calculatorCollegeId) || institutions[0];
  const currentCourse = currentCalcCollege?.coursesAvailable[selectedCourseIndex] || currentCalcCollege?.coursesAvailable[0];
  
  const courseDuration = currentCourse ? currentCourse.durationYears : 4;
  const totalTuitionFee = currentCourse ? currentCourse.annualFeeInr * courseDuration : 0;
  const totalHostelCost = annualHostelFee * courseDuration;
  const totalInvestment = totalTuitionFee + totalHostelCost;
  const avgPlacementLpa = currentCalcCollege ? currentCalcCollege.avgPlacementLpa : 20;
  const avgPlacementAnnual = avgPlacementLpa * 100000;
  
  // Payback period in years
  const paybackPeriodYears = avgPlacementAnnual > 0 ? (totalInvestment / avgPlacementAnnual).toFixed(1) : '1.5';
  const roiRatio = totalInvestment > 0 ? ((avgPlacementAnnual / (totalInvestment / courseDuration)) * 100).toFixed(0) : '250';

  const downloadComparisonReport = () => {
    if (selectedCollegesList.length === 0) return;

    const reportContent = `
================================================================================
CAREERMID.COM - UNIVERSITY & COLLEGE SIDE-BY-SIDE COMPARISON REPORT
================================================================================
Generated Date: ${new Date().toLocaleDateString('en-IN', { dateStyle: 'full' })}

${selectedCollegesList.map((col, idx) => `
COLLEGE #${idx + 1}: ${col.name} (${col.code})
--------------------------------------------------------------------------------
- Category & Type    : ${col.category} (${col.type})
- Location           : ${col.location}, ${col.state}
- NIRF National Rank : #${col.nirfRank} | NAAC Grade: ${col.naacGrade}
- Student Rating     : ${col.rating} / 5.0 (${col.totalReviews} student reviews)
- Annual Fee Range   : ₹${col.minFeeLpa} - ₹${col.maxFeeLpa} Lakh / Year
- Average Placement  : ₹${col.avgPlacementLpa} LPA
- Highest CTC        : ₹${col.highestPlacementLpa} LPA
- Campus & Hostel    : ${col.campusArea} | Hostel: ${col.hostelAvailable ? 'Available' : 'No'}
- Top Recruiters     : ${col.topRecruiters.join(', ')}
- Available Degrees  :
  ${col.coursesAvailable.map(c => `* ${c.name} (${c.degree}, ${c.durationYears} Yrs) - ₹${(c.annualFeeInr / 100000).toFixed(2)} L/yr`).join('\n  ')}
`).join('\n')}

================================================================================
Verified by Careermid.com • Direct Official Admission Links & Fee Benchmarks
================================================================================
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Colleges_Comparison_Report_${selectedCollegesList.map(c => c.code).join('_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Category Header Banner */}
      <div className="bg-[#1e293b] rounded-2xl p-6 text-white shadow-sm border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest">
            <GraduationCap className="w-4 h-4 text-blue-400" />
            University & College Directory + Tuition Fee & Placement Compare
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Compare Top Indian Universities, IITs, IIMs, AIIMS & NITs
          </h1>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-normal">
            Explore verified degree courses, annual tuition fees, NIRF rankings, student reviews, and highest placement packages. Use our interactive ROI calculator and compare up to 3 institutions side-by-side.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold">
            <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-400" />
              {institutions.length} Top Ranked Universities
            </span>

            <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              100% Verified Placement CTC & Fee Data
            </span>
          </div>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        <button
          onClick={() => setActiveTab('directory')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'directory'
              ? 'bg-blue-950 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>University Directory & Side-by-Side Compare ({filteredInstitutions.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('roiCalculator')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'roiCalculator'
              ? 'bg-blue-950 text-amber-300 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Calculator className="w-4 h-4 text-amber-400" />
          <span>💰 Interactive College Fee & ROI Payback Calculator</span>
        </button>
      </div>

      {/* Mode 1: Directory & Compare Cards */}
      {activeTab === 'directory' && (
        <div className="space-y-6">
          {/* Filter Bar & Compare Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 text-slate-900 shadow-sm">
            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-blue-950 text-white border-blue-950 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-blue-950 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Rating Filter & Search */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="text-slate-500">Min Rating:</span>
                <select
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="bg-transparent text-amber-600 font-bold focus:outline-none"
                >
                  <option value={0} className="bg-white text-slate-900">All Ratings</option>
                  <option value={4.5} className="bg-white text-slate-900">4.5★ & Above</option>
                  <option value={4.8} className="bg-white text-slate-900">4.8★ & Above</option>
                </select>
              </div>

              {/* Floating Compare Button */}
              {selectedForCompare.length > 0 && (
                <button
                  onClick={() => setShowCompareModal(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-sm flex items-center gap-2 animate-bounce"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                  <span>Compare ({selectedForCompare.length}/3 Selected)</span>
                </button>
              )}
            </div>
          </div>

          {/* College List Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredInstitutions.map((inst) => {
              const isSelected = selectedForCompare.includes(inst.id);
              return (
                <div
                  key={inst.id}
                  className={`bg-white border rounded-2xl p-6 text-slate-900 shadow-sm transition-all flex flex-col justify-between space-y-4 ${
                    isSelected ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Header & Badges */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                            {inst.category}
                          </span>
                          <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                            {inst.type}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            NIRF #{inst.nirfRank}
                          </span>
                        </div>

                        <h3 className="font-bold text-lg text-slate-900 mt-1 leading-snug">
                          {inst.name} ({inst.code})
                        </h3>

                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {inst.location} • Est. {inst.estYear}
                        </p>
                      </div>

                      {/* Compare Checkbox */}
                      <button
                        onClick={() => toggleCompare(inst.id)}
                        className={`p-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 shrink-0 ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        <span>{isSelected ? 'Selected' : 'Compare'}</span>
                      </button>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed font-medium line-clamp-2">
                      {inst.overview}
                    </p>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">Annual Tuition Fee</span>
                      <span className="font-bold text-emerald-700 text-sm">
                        ₹{inst.minFeeLpa} - ₹{inst.maxFeeLpa} Lakh / Yr
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">Avg Placement CTC</span>
                      <span className="font-bold text-blue-700 text-sm">
                        ₹{inst.avgPlacementLpa} LPA (Max ₹{inst.highestPlacementLpa} LPA)
                      </span>
                    </div>
                  </div>

                  {/* Available Courses Chips */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">
                      Popular Degree Courses Available
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {inst.coursesAvailable.map((course, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded border border-slate-200"
                        >
                          {course.name} ({course.degree})
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Top Recruiters */}
                  <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
                    <span className="font-bold text-slate-700">Top Recruiters:</span>
                    <span>{inst.topRecruiters.slice(0, 4).join(', ')}...</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => {
                        setCalculatorCollegeId(inst.id);
                        setActiveTab('roiCalculator');
                      }}
                      className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-3 py-2 rounded-xl transition-all border border-slate-200 flex items-center justify-center gap-1.5"
                    >
                      <Calculator className="w-3.5 h-3.5 text-slate-600" />
                      <span>Calculate ROI</span>
                    </button>

                    <a
                      href={inst.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-blue-950 hover:bg-slate-900 text-white font-bold text-xs px-3 py-2 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 text-center"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Official Portal</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode 2: Interactive ROI & Tuition Fee Calculator */}
      {activeTab === 'roiCalculator' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="pb-4 border-b border-slate-100 space-y-1">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
              Financial Planning & Return on Investment (ROI)
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              College Degree Tuition Fee vs Career Placement Payback Calculator
            </h2>
            <p className="text-xs text-slate-500">
              Estimate your total education expense including hostel accommodation, and analyze how quickly you can recover your investment with the average starting placement package.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Input Controls Column */}
            <div className="lg:col-span-1 bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                Select Institution & Inputs
              </h3>

              {/* College Select */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700">Target University / College</label>
                <select
                  value={calculatorCollegeId}
                  onChange={(e) => {
                    setCalculatorCollegeId(e.target.value);
                    setSelectedCourseIndex(0);
                  }}
                  className="w-full bg-white text-slate-800 text-xs px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:border-blue-500"
                >
                  {institutions.map((inst) => (
                    <option key={inst.id} value={inst.id}>
                      {inst.name} ({inst.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Course Select */}
              {currentCalcCollege && (
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700">Select Degree Programme</label>
                  <select
                    value={selectedCourseIndex}
                    onChange={(e) => setSelectedCourseIndex(Number(e.target.value))}
                    className="w-full bg-white text-slate-800 text-xs px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:border-blue-500"
                  >
                    {currentCalcCollege.coursesAvailable.map((c, i) => (
                      <option key={i} value={i}>
                        {c.name} ({c.durationYears} Yrs - ₹{(c.annualFeeInr / 100000).toFixed(2)} L/yr)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Annual Hostel Fee */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-700">
                  <span>Annual Hostel & Living Expense</span>
                  <span className="text-blue-600">₹{(annualHostelFee / 1000).toFixed(0)}k / yr</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={250000}
                  step={10000}
                  value={annualHostelFee}
                  onChange={(e) => setAnnualHostelFee(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              {/* Student Education Loan Interest */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-700">
                  <span>Bank Loan Interest Rate</span>
                  <span className="text-blue-600">{loanInterestRate}% p.a.</span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={14}
                  step={0.5}
                  value={loanInterestRate}
                  onChange={(e) => setLoanInterestRate(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Results Output Column */}
            <div className="lg:col-span-2 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Metric 1: Total Investment */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    Total Estimated Expense ({courseDuration} Yrs)
                  </span>
                  <div className="text-2xl font-black text-slate-900">
                    ₹{(totalInvestment / 100000).toFixed(2)} Lakh
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium">
                    Tuition ₹{(totalTuitionFee / 100000).toFixed(2)}L + Hostel ₹{(totalHostelCost / 100000).toFixed(2)}L
                  </p>
                </div>

                {/* Metric 2: Average Starting Package */}
                <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200 space-y-1">
                  <span className="text-[10px] text-blue-700 font-bold uppercase tracking-wider">
                    Average Starting Placement
                  </span>
                  <div className="text-2xl font-black text-blue-950">
                    ₹{avgPlacementLpa} LPA
                  </div>
                  <p className="text-[10px] text-blue-700 font-medium">
                    Highest CTC: ₹{currentCalcCollege?.highestPlacementLpa} LPA
                  </p>
                </div>

                {/* Metric 3: Payback Period */}
                <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 space-y-1">
                  <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">
                    Estimated Payback Period
                  </span>
                  <div className="text-2xl font-black text-emerald-900">
                    {paybackPeriodYears} Years
                  </div>
                  <p className="text-[10px] text-emerald-700 font-medium">
                    Annual Return on Investment: ~{roiRatio}%
                  </p>
                </div>
              </div>

              {/* Financial Analysis Box */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Financial Feasibility & Scholarship Recommendations
                </h4>

                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-800">{currentCalcCollege?.name}</strong> has a strong placement track record. The estimated payback period of <strong>{paybackPeriodYears} years</strong> indicates a high ROI rating.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      Merit-cum-means waivers and national scholarships (Central Sector Scheme, NSP, AICTE Pragati) can subsidize up to 50%-100% of the tuition fee for eligible students.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      SBI Scholar and Vidya Lakshmi education loans offer collateral-free loans with simplified repayment starting 1 year after graduation.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Matrix Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full text-slate-900 shadow-2xl relative flex flex-col max-h-[90vh] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-base text-slate-900">
                  Side-by-Side College & Fee Comparison ({selectedCollegesList.length} Selected)
                </h3>
              </div>
              <button
                onClick={() => setShowCompareModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-lg transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-3 font-bold text-slate-700 w-1/4">Comparison Metric</th>
                    {selectedCollegesList.map((col) => (
                      <th key={col.id} className="p-3 font-bold text-blue-950 text-sm">
                        {col.name} ({col.code})
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-bold text-slate-500">Category & Type</td>
                    {selectedCollegesList.map((col) => (
                      <td key={col.id} className="p-3 text-slate-800 font-medium">
                        {col.category} ({col.type})
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-slate-500">Student Rating</td>
                    {selectedCollegesList.map((col) => (
                      <td key={col.id} className="p-3 font-bold text-amber-600 flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {col.rating} / 5.0 ({col.totalReviews} reviews)
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-slate-500">Annual Tuition Fee Range</td>
                    {selectedCollegesList.map((col) => (
                      <td key={col.id} className="p-3 font-bold text-emerald-700 text-sm">
                        ₹{col.minFeeLpa} - ₹{col.maxFeeLpa} Lakh / Year
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-slate-500">NIRF & NAAC Grade</td>
                    {selectedCollegesList.map((col) => (
                      <td key={col.id} className="p-3 text-slate-800 font-medium">
                        NIRF #{col.nirfRank} • Grade {col.naacGrade}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-slate-500">Average Placement Package</td>
                    {selectedCollegesList.map((col) => (
                      <td key={col.id} className="p-3 font-bold text-blue-700 text-sm">
                        ₹{col.avgPlacementLpa} LPA
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-slate-500">Highest Placement CTC</td>
                    {selectedCollegesList.map((col) => (
                      <td key={col.id} className="p-3 font-bold text-amber-600">
                        ₹{col.highestPlacementLpa} LPA
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-slate-500">Top Recruiters</td>
                    {selectedCollegesList.map((col) => (
                      <td key={col.id} className="p-3 text-slate-700 font-medium">
                        {col.topRecruiters.join(', ')}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-slate-500">Hostel & Campus Size</td>
                    {selectedCollegesList.map((col) => (
                      <td key={col.id} className="p-3 text-slate-700 font-medium">
                        {col.hostelAvailable ? 'Available ✓' : 'No Hostel'} ({col.campusArea})
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={downloadComparisonReport}
                className="bg-blue-50 hover:bg-blue-100 text-blue-900 font-bold text-xs px-4 py-2 rounded-xl transition-all border border-blue-200 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-blue-700" />
                <span>Download Comparison Report (.txt)</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedForCompare([])}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-xl transition-all border border-slate-200"
                >
                  Clear Selections
                </button>
                <button
                  onClick={() => setShowCompareModal(false)}
                  className="bg-blue-950 hover:bg-slate-900 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-sm"
                >
                  Close Comparison
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
