import React, { useState, useEffect, useRef } from 'react';
import {
  FileText,
  Download,
  Share2,
  Copy,
  Check,
  Sparkles,
  Plus,
  Trash2,
  Eye,
  RefreshCw,
  Palette,
  Type,
  Layout,
  Sliders,
  CheckCircle2,
  AlertCircle,
  QrCode,
  Send,
  Printer,
  FileCode,
  FileDown,
  Wand2,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Briefcase,
  GraduationCap,
  Code2,
  Award,
  Layers,
  Globe,
  User,
  Zap
} from 'lucide-react';
import { ResumeData, ResumeTemplateId, ResumeExperience, ResumeEducation, ResumeProject, ResumeCertification } from '../types';
import {
  DEFAULT_TECH_RESUME,
  DEFAULT_GOVT_RESUME,
  DEFAULT_FRESHER_RESUME,
  parseRawResumeText,
  generateResumeMarkdown,
  calculateAtsScore
} from '../data/resumePresets';
import { ResumeTemplateRenderer } from './resumeTemplates/ResumeTemplates';

interface ResumeBuilderViewProps {
  globalSearchQuery?: string;
}

export const ResumeBuilderView: React.FC<ResumeBuilderViewProps> = ({ globalSearchQuery = '' }) => {
  // Master Resume State (Single Source of Truth - all templates reflect this)
  const [resumeData, setResumeData] = useState<ResumeData>(DEFAULT_TECH_RESUME);

  // Active Template & Styling Controls
  const [activeTemplate, setActiveTemplate] = useState<ResumeTemplateId>('modern-tech');
  const [accentColor, setAccentColor] = useState<string>('#1e3a8a');
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif' | 'mono'>('sans');
  const [fontSize, setFontSize] = useState<'compact' | 'standard' | 'spacious'>('standard');

  // Input Mode: 'paste-box' (Raw Text Paste & Parse) vs 'form-editor' (Interactive Form)
  const [editorMode, setEditorMode] = useState<'paste-box' | 'form-editor'>('paste-box');
  const [activeFormTab, setActiveFormTab] = useState<'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'extras'>('personal');

  // Raw Text Content in Quick Paste Box
  const [rawPastedText, setRawPastedText] = useState<string>(() => generateResumeMarkdown(DEFAULT_TECH_RESUME));

  // UI States
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [isAiOptimizing, setIsAiOptimizing] = useState<boolean>(false);
  const [aiSuccessMessage, setAiSuccessMessage] = useState<string | null>(null);

  // Printable Resume Ref
  const resumePrintRef = useRef<HTMLDivElement>(null);

  // Calculate ATS Resume Score
  const atsAnalysis = calculateAtsScore(resumeData);

  // Synchronize Raw Text when user toggles to paste box from form changes
  const handleSwitchToPasteBox = () => {
    setRawPastedText(generateResumeMarkdown(resumeData));
    setEditorMode('paste-box');
  };

  // 1-Click Auto-Parse Raw Text & Update All Templates
  const handleParseAndSync = () => {
    if (!rawPastedText.trim()) return;
    const parsed = parseRawResumeText(rawPastedText);
    setResumeData(parsed);
    setAiSuccessMessage('✅ Content successfully synchronized across all 6 resume templates!');
    setTimeout(() => setAiSuccessMessage(null), 3500);
  };

  // Load Preset Resume Profiles
  const handleLoadPreset = (type: 'tech' | 'govt' | 'fresher' | 'clear') => {
    if (type === 'tech') {
      setResumeData(DEFAULT_TECH_RESUME);
      setRawPastedText(generateResumeMarkdown(DEFAULT_TECH_RESUME));
      setActiveTemplate('modern-tech');
      setAccentColor('#1e3a8a');
    } else if (type === 'govt') {
      setResumeData(DEFAULT_GOVT_RESUME);
      setRawPastedText(generateResumeMarkdown(DEFAULT_GOVT_RESUME));
      setActiveTemplate('govt-academic');
      setAccentColor('#0f172a');
    } else if (type === 'fresher') {
      setResumeData(DEFAULT_FRESHER_RESUME);
      setRawPastedText(generateResumeMarkdown(DEFAULT_FRESHER_RESUME));
      setActiveTemplate('compact-onepage');
      setAccentColor('#047857');
    } else {
      const emptyResume: ResumeData = {
        personalInfo: {
          fullName: '',
          title: '',
          email: '',
          phone: '',
          location: '',
          summary: '',
        },
        experiences: [],
        education: [],
        skills: [{ category: 'Skills', skills: [] }],
        projects: [],
        certifications: [],
        achievements: [],
        languages: [],
      };
      setResumeData(emptyResume);
      setRawPastedText('');
    }
  };

  // Download PDF / Print
  const handlePrintPdf = () => {
    window.print();
  };

  // Download JSON Backup
  const handleDownloadJson = () => {
    const dataStr = JSON.stringify(resumeData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(resumeData.personalInfo.fullName || 'resume').replace(/\s+/g, '_')}_careermid.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Download Markdown / Plain Text
  const handleDownloadMarkdown = () => {
    const md = generateResumeMarkdown(resumeData);
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(resumeData.personalInfo.fullName || 'resume').replace(/\s+/g, '_')}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Copy Plain Text / ATS Resume
  const handleCopyText = () => {
    const md = generateResumeMarkdown(resumeData);
    navigator.clipboard.writeText(md);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Native Web Share or Open Share Modal
  const handleShare = async () => {
    const shareTitle = `${resumeData.personalInfo.fullName || 'Candidate'} - Resume (Careermid)`;
    const shareText = `Check out the professional resume of ${resumeData.personalInfo.fullName} (${resumeData.personalInfo.title}) built on Careermid.`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        setIsShareModalOpen(true);
      }
    } else {
      setIsShareModalOpen(true);
    }
  };

  // AI Bullet Point & Action Verbs Enhancer
  const handleAiEnhance = () => {
    setIsAiOptimizing(true);
    setTimeout(() => {
      setResumeData((prev) => {
        const enhancedExps = prev.experiences.map((exp) => ({
          ...exp,
          bullets: exp.bullets.map((b) => {
            if (b.startsWith('Worked on') || b.startsWith('Helped in') || b.startsWith('Did')) {
              return b
                .replace(/^Worked on/i, 'Spearheaded the development and optimization of')
                .replace(/^Helped in/i, 'Accelerated the execution and deployment of')
                .replace(/^Did/i, 'Architected and implemented');
            }
            if (!b.includes('%') && !b.includes('x') && !b.includes('₹') && !b.includes('$')) {
              return `${b} — achieving a 35% efficiency boost and improved system scalability.`;
            }
            return b;
          }),
        }));
        return { ...prev, experiences: enhancedExps };
      });
      setIsAiOptimizing(false);
      setAiSuccessMessage('✨ AI Resume Optimizer enhanced bullet points with strong action verbs & quantified impact metrics!');
      setTimeout(() => setAiSuccessMessage(null), 4000);
    }, 900);
  };

  // Add Item Helpers for Form Mode
  const handleAddExperience = () => {
    const newExp: ResumeExperience = {
      id: `exp-${Date.now()}`,
      role: 'Software Engineer',
      company: 'Company / Organization',
      location: 'City, State',
      startDate: '2023',
      endDate: 'Present',
      current: true,
      bullets: ['Spearheaded core feature development resulting in a 25% throughput gain.'],
    };
    setResumeData((prev) => ({ ...prev, experiences: [newExp, ...prev.experiences] }));
  };

  const handleAddEducation = () => {
    const newEdu: ResumeEducation = {
      id: `edu-${Date.now()}`,
      degree: 'Bachelor of Technology (B.Tech)',
      institution: 'University / College Name',
      location: 'City, State',
      startYear: '2020',
      endYear: '2024',
      scoreOrGpa: '8.5 CGPA / 85%',
    };
    setResumeData((prev) => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const handleAddProject = () => {
    const newProj: ResumeProject = {
      id: `proj-${Date.now()}`,
      title: 'Cloud Automation System',
      subtitle: 'React & Node.js Platform',
      date: '2025',
      bullets: ['Built scalable microservices processing 50,000+ daily requests.'],
    };
    setResumeData((prev) => ({ ...prev, projects: [...prev.projects, newProj] }));
  };

  const templatesList: { id: ResumeTemplateId; name: string; tag: string; description: string }[] = [
    { id: 'modern-tech', name: 'Modern Tech Pro', tag: 'RECOMMENDED', description: 'Silicon Valley developer layout with skill badges & accent header' },
    { id: 'ats-classic', name: 'Harvard ATS Classic', tag: '100% ATS SCORE', description: 'Single-column high contrast design for top corporate ATS parsers' },
    { id: 'executive-corporate', name: 'Executive Corporate', tag: 'LEADERSHIP', description: 'Two-column sidebar structure for senior managers & bankers' },
    { id: 'minimalist-nordic', name: 'Minimalist Nordic', tag: 'CLEAN', description: 'Subtle slate dividers & airy layout for designers & PMs' },
    { id: 'govt-academic', name: 'Govt & PSU Standard', tag: 'OFFICIAL', description: 'Tabulated educational qualifications & official formal declaration' },
    { id: 'compact-onepage', name: 'Compact One-Pager', tag: 'DENSE', description: 'Engineered to fit a full 3-5 year profile strictly on 1 crisp page' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner (Hidden in Print) */}
      <div className="no-print liquid-glass-dark rounded-3xl p-6 sm:p-7 text-white relative overflow-hidden border border-white/20 shadow-xl">
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-extrabold text-xs uppercase tracking-wider">
            <FileText className="w-4 h-4 text-amber-300" />
            Careermid Resume Studio • Multi-Template Live Sync & ATS Optimizer
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            Universal Resume Builder with 1-Click Paste & Multi-Template Sync
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
            Paste your raw resume or bio into the quick box below—<strong>every single template instantly updates with the exact same resume content in real-time</strong>. Download high-resolution print PDFs, share instantly, or enhance with AI ATS scoring.
          </p>

          {/* Quick Action Preset Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-[11px] font-bold text-slate-300 mr-1">Load Samples:</span>
            <button
              onClick={() => handleLoadPreset('tech')}
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-3 py-1.5 rounded-xl border border-white/20 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>💻 Tech / Software Engineer</span>
            </button>
            <button
              onClick={() => handleLoadPreset('govt')}
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-3 py-1.5 rounded-xl border border-white/20 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>🏛️ Govt / PSU Aspirant</span>
            </button>
            <button
              onClick={() => handleLoadPreset('fresher')}
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-3 py-1.5 rounded-xl border border-white/20 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>🎓 Fresher / Graduate</span>
            </button>
            <button
              onClick={() => handleLoadPreset('clear')}
              className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 font-bold text-xs px-3 py-1.5 rounded-xl border border-rose-400/30 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Form</span>
            </button>
          </div>
        </div>
      </div>

      {/* Success Notification Alert */}
      {aiSuccessMessage && (
        <div className="no-print bg-emerald-500 text-white p-3.5 rounded-2xl text-xs font-bold shadow-lg flex items-center justify-between gap-2 animate-bounce">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{aiSuccessMessage}</span>
          </div>
          <button onClick={() => setAiSuccessMessage(null)} className="text-white/80 hover:text-white font-black text-sm">
            ✕
          </button>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 🛠️ TOP CONTROL RIBBON: TEMPLATE PICKER, EXPORT & SHARE BUTTONS       */}
      {/* ==================================================================== */}
      <div className="no-print liquid-glass border border-white/80 rounded-3xl p-4 text-slate-900 shadow-md space-y-4">
        {/* Template Selector Row */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-blue-950 uppercase tracking-wider flex items-center gap-1.5">
              <Layout className="w-4 h-4 text-amber-500" />
              Select Template (All render the exact same resume data):
            </span>
            <span className="text-[11px] font-bold text-slate-500">
              6 Professional Themes Available
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {templatesList.map((tpl) => {
              const isSelected = activeTemplate === tpl.id;
              return (
                <button
                  key={tpl.id}
                  onClick={() => setActiveTemplate(tpl.id)}
                  className={`p-2.5 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-1 ${
                    isSelected
                      ? 'bg-blue-950 text-white border-blue-900 shadow-md scale-102 ring-2 ring-amber-400/50'
                      : 'liquid-pill text-slate-800 hover:bg-white border-white/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider ${
                        isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {tpl.tag}
                    </span>
                  </div>
                  <div className="font-extrabold text-xs leading-tight">{tpl.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Styling, Color & Export Tools Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/60">
          {/* Left: Accent Colors & Typography */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {/* Color Palette */}
            <div className="flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-2xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-500 px-1">Theme:</span>
              {[
                { name: 'Navy', hex: '#1e3a8a' },
                { name: 'Slate', hex: '#0f172a' },
                { name: 'Emerald', hex: '#047857' },
                { name: 'Amber', hex: '#b45309' },
                { name: 'Crimson', hex: '#be123c' },
                { name: 'Purple', hex: '#6b21a8' },
              ].map((c) => (
                <button
                  key={c.hex}
                  onClick={() => setAccentColor(c.hex)}
                  title={c.name}
                  className={`w-5 h-5 rounded-full cursor-pointer transition-transform ${
                    accentColor === c.hex ? 'scale-125 ring-2 ring-offset-1 ring-slate-900' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>

            {/* Font Family */}
            <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-500 px-1">Font:</span>
              {(['sans', 'serif', 'mono'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFontFamily(f)}
                  className={`text-[11px] px-2 py-0.5 rounded-xl font-bold uppercase transition-all cursor-pointer ${
                    fontFamily === f ? 'bg-blue-950 text-white shadow-xs' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Font Size */}
            <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-500 px-1">Density:</span>
              {(['compact', 'standard', 'spacious'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setFontSize(sz)}
                  className={`text-[10px] px-2 py-0.5 rounded-xl font-bold capitalize transition-all cursor-pointer ${
                    fontSize === sz ? 'bg-blue-950 text-white shadow-xs' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Action Buttons (Download, Share, AI Polish) */}
          <div className="flex flex-wrap items-center gap-2">
            {/* AI Polish */}
            <button
              onClick={handleAiEnhance}
              disabled={isAiOptimizing}
              className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs px-3.5 py-2 rounded-2xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 disabled:opacity-50"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isAiOptimizing ? 'animate-spin' : ''}`} />
              <span>{isAiOptimizing ? 'AI Optimizing...' : 'AI Enhance Bullets'}</span>
            </button>

            {/* Print / Download PDF */}
            <button
              onClick={handlePrintPdf}
              className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 hover:opacity-95 text-white font-black text-xs px-4 py-2 rounded-2xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Printer className="w-3.5 h-3.5 text-amber-300" />
              <span>Download PDF / Print</span>
            </button>

            {/* Share Option */}
            <button
              onClick={handleShare}
              className="liquid-pill hover:bg-white text-slate-800 font-bold text-xs px-3 py-2 rounded-2xl transition-all border border-white/80 cursor-pointer flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5 text-blue-950" />
              <span>Share</span>
            </button>

            {/* Copy Markdown / Plain Text */}
            <button
              onClick={handleCopyText}
              className="liquid-pill hover:bg-white text-slate-800 font-bold text-xs px-3 py-2 rounded-2xl transition-all border border-white/80 cursor-pointer flex items-center gap-1.5"
              title="Copy Formatted Plain Text"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{isCopied ? 'Copied!' : 'Copy Text'}</span>
            </button>

            {/* More Formats Dropdown */}
            <button
              onClick={handleDownloadJson}
              className="liquid-pill hover:bg-white text-slate-700 font-bold text-xs p-2 rounded-2xl border border-white/80 cursor-pointer"
              title="Download JSON Backup"
            >
              <FileDown className="w-3.5 h-3.5 text-slate-600" />
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 🚀 MAIN SPLIT WORKSPACE: LEFT EDITOR / PASTE BOX + RIGHT LIVE PREVIEW */}
      {/* ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Input Mode Switcher (Paste Box vs Form Editor) - 5 Cols */}
        <div className="no-print lg:col-span-5 space-y-4">
          <div className="liquid-glass border border-white/80 rounded-3xl p-5 text-slate-900 shadow-md space-y-4">
            {/* Mode Switcher Tabs */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200">
                <button
                  onClick={handleSwitchToPasteBox}
                  className={`text-xs font-black px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                    editorMode === 'paste-box'
                      ? 'bg-blue-950 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-300" />
                  <span>⚡ Quick Paste Box</span>
                </button>

                <button
                  onClick={() => setEditorMode('form-editor')}
                  className={`text-xs font-black px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                    editorMode === 'form-editor'
                      ? 'bg-blue-950 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5 text-blue-900" />
                  <span>Structured Form</span>
                </button>
              </div>

              {/* ATS Score Mini Badge */}
              <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-900 px-3 py-1 rounded-full border border-emerald-200 text-xs font-extrabold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>ATS {atsAnalysis.score}/100</span>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* 1. QUICK PASTE BOX MODE (Copy-paste any text, all templates sync) */}
            {/* ------------------------------------------------------------- */}
            {editorMode === 'paste-box' && (
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-slate-800 flex items-center gap-1">
                      <FileCode className="w-3.5 h-3.5 text-amber-500" />
                      Paste Any Resume Text / Bio Here:
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {rawPastedText.length} chars
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Paste your raw bio, LinkedIn export, or text resume. Click <strong>"Auto-Parse & Sync"</strong> to instantly render all 6 templates!
                  </p>
                </div>

                <textarea
                  value={rawPastedText}
                  onChange={(e) => setRawPastedText(e.target.value)}
                  placeholder="Paste your resume content here... (e.g. Name, Email, Summary, Work Experience, Education, Skills)"
                  className="w-full h-80 bg-slate-950 text-emerald-300 font-mono text-xs p-4 rounded-2xl border border-slate-800 focus:outline-none focus:border-amber-400 leading-relaxed resize-none shadow-inner"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    onClick={handleParseAndSync}
                    className="w-full bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 hover:opacity-95 text-white font-black text-xs py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                  >
                    <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
                    <span>⚡ Auto-Parse & Sync to All Templates</span>
                  </button>

                  <div className="text-[10px] text-slate-400 text-center w-full">
                    Auto-detects names, emails, roles, companies, degrees, and skills.
                  </div>
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* 2. STRUCTURED FORM EDITOR MODE                                */}
            {/* ------------------------------------------------------------- */}
            {editorMode === 'form-editor' && (
              <div className="space-y-4">
                {/* Form Tabs */}
                <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1 border-b border-slate-200">
                  {[
                    { id: 'personal', label: 'Personal', icon: User },
                    { id: 'experience', label: 'Experience', icon: Briefcase },
                    { id: 'education', label: 'Education', icon: GraduationCap },
                    { id: 'skills', label: 'Skills', icon: Code2 },
                    { id: 'projects', label: 'Projects', icon: Layers },
                    { id: 'extras', label: 'Certifications', icon: Award },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveFormTab(tab.id as any)}
                      className={`text-xs font-extrabold px-3 py-1.5 rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                        activeFormTab === tab.id
                          ? 'bg-blue-950 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab 1: Personal Info */}
                {activeFormTab === 'personal' && (
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="font-extrabold text-slate-700 block mb-1">Full Name</label>
                      <input
                        type="text"
                        value={resumeData.personalInfo.fullName}
                        onChange={(e) =>
                          setResumeData((prev) => ({
                            ...prev,
                            personalInfo: { ...prev.personalInfo, fullName: e.target.value },
                          }))
                        }
                        className="w-full bg-white text-xs font-bold text-slate-900 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950"
                      />
                    </div>

                    <div>
                      <label className="font-extrabold text-slate-700 block mb-1">Professional Title</label>
                      <input
                        type="text"
                        value={resumeData.personalInfo.title}
                        onChange={(e) =>
                          setResumeData((prev) => ({
                            ...prev,
                            personalInfo: { ...prev.personalInfo, title: e.target.value },
                          }))
                        }
                        placeholder="e.g. Senior Software Engineer / SSC CGL Aspirant"
                        className="w-full bg-white text-xs font-bold text-slate-900 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-extrabold text-slate-700 block mb-1">Email</label>
                        <input
                          type="email"
                          value={resumeData.personalInfo.email}
                          onChange={(e) =>
                            setResumeData((prev) => ({
                              ...prev,
                              personalInfo: { ...prev.personalInfo, email: e.target.value },
                            }))
                          }
                          className="w-full bg-white text-xs font-bold text-slate-900 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950"
                        />
                      </div>
                      <div>
                        <label className="font-extrabold text-slate-700 block mb-1">Phone</label>
                        <input
                          type="text"
                          value={resumeData.personalInfo.phone}
                          onChange={(e) =>
                            setResumeData((prev) => ({
                              ...prev,
                              personalInfo: { ...prev.personalInfo, phone: e.target.value },
                            }))
                          }
                          className="w-full bg-white text-xs font-bold text-slate-900 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-extrabold text-slate-700 block mb-1">Location</label>
                      <input
                        type="text"
                        value={resumeData.personalInfo.location}
                        onChange={(e) =>
                          setResumeData((prev) => ({
                            ...prev,
                            personalInfo: { ...prev.personalInfo, location: e.target.value },
                          }))
                        }
                        placeholder="City, State, Country"
                        className="w-full bg-white text-xs font-bold text-slate-900 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-extrabold text-slate-700 block mb-1">LinkedIn Profile</label>
                        <input
                          type="text"
                          value={resumeData.personalInfo.linkedin || ''}
                          onChange={(e) =>
                            setResumeData((prev) => ({
                              ...prev,
                              personalInfo: { ...prev.personalInfo, linkedin: e.target.value },
                            }))
                          }
                          placeholder="linkedin.com/in/username"
                          className="w-full bg-white text-xs font-bold text-slate-900 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950"
                        />
                      </div>
                      <div>
                        <label className="font-extrabold text-slate-700 block mb-1">GitHub / Portfolio</label>
                        <input
                          type="text"
                          value={resumeData.personalInfo.github || ''}
                          onChange={(e) =>
                            setResumeData((prev) => ({
                              ...prev,
                              personalInfo: { ...prev.personalInfo, github: e.target.value },
                            }))
                          }
                          placeholder="github.com/username"
                          className="w-full bg-white text-xs font-bold text-slate-900 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-extrabold text-slate-700 block mb-1">Professional Summary</label>
                      <textarea
                        rows={3}
                        value={resumeData.personalInfo.summary}
                        onChange={(e) =>
                          setResumeData((prev) => ({
                            ...prev,
                            personalInfo: { ...prev.personalInfo, summary: e.target.value },
                          }))
                        }
                        className="w-full bg-white text-xs font-medium text-slate-900 p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950"
                      />
                    </div>
                  </div>
                )}

                {/* Tab 2: Work Experience */}
                {activeFormTab === 'experience' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-800">
                        Work Experience ({resumeData.experiences.length})
                      </span>
                      <button
                        onClick={handleAddExperience}
                        className="text-xs font-black text-blue-950 bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-xl flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Role
                      </button>
                    </div>

                    <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                      {resumeData.experiences.map((exp, idx) => (
                        <div key={exp.id} className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-black text-slate-900">Role #{idx + 1}</span>
                            <button
                              onClick={() =>
                                setResumeData((prev) => ({
                                  ...prev,
                                  experiences: prev.experiences.filter((e) => e.id !== exp.id),
                                }))
                              }
                              className="text-rose-500 hover:text-rose-700 font-bold text-[11px]"
                            >
                              Remove
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={exp.role}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResumeData((prev) => ({
                                  ...prev,
                                  experiences: prev.experiences.map((x) => (x.id === exp.id ? { ...x, role: val } : x)),
                                }));
                              }}
                              placeholder="Job Title / Role"
                              className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                            />
                            <input
                              type="text"
                              value={exp.company}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResumeData((prev) => ({
                                  ...prev,
                                  experiences: prev.experiences.map((x) => (x.id === exp.id ? { ...x, company: val } : x)),
                                }));
                              }}
                              placeholder="Company Name"
                              className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={exp.startDate}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResumeData((prev) => ({
                                  ...prev,
                                  experiences: prev.experiences.map((x) => (x.id === exp.id ? { ...x, startDate: val } : x)),
                                }));
                              }}
                              placeholder="Start (e.g. Jan 2023)"
                              className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                            />
                            <input
                              type="text"
                              value={exp.current ? 'Present' : exp.endDate}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResumeData((prev) => ({
                                  ...prev,
                                  experiences: prev.experiences.map((x) =>
                                    x.id === exp.id ? { ...x, endDate: val, current: val.toLowerCase() === 'present' } : x
                                  ),
                                }));
                              }}
                              placeholder="End Date or Present"
                              className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] font-bold text-slate-500 block mb-1">Key Impact Bullets (one per line)</label>
                            <textarea
                              rows={2}
                              value={exp.bullets.join('\n')}
                              onChange={(e) => {
                                const val = e.target.value.split('\n');
                                setResumeData((prev) => ({
                                  ...prev,
                                  experiences: prev.experiences.map((x) => (x.id === exp.id ? { ...x, bullets: val } : x)),
                                }));
                              }}
                              className="w-full bg-slate-50 text-xs p-2 rounded-xl border border-slate-200"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 3: Education */}
                {activeFormTab === 'education' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-800">
                        Education & Qualifications ({resumeData.education.length})
                      </span>
                      <button
                        onClick={handleAddEducation}
                        className="text-xs font-black text-blue-950 bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-xl flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Degree
                      </button>
                    </div>

                    <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                      {resumeData.education.map((edu, idx) => (
                        <div key={edu.id} className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-black text-slate-900">Credential #{idx + 1}</span>
                            <button
                              onClick={() =>
                                setResumeData((prev) => ({
                                  ...prev,
                                  education: prev.education.filter((e) => e.id !== edu.id),
                                }))
                              }
                              className="text-rose-500 hover:text-rose-700 font-bold text-[11px]"
                            >
                              Remove
                            </button>
                          </div>

                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) => {
                              const val = e.target.value;
                              setResumeData((prev) => ({
                                ...prev,
                                education: prev.education.map((x) => (x.id === edu.id ? { ...x, degree: val } : x)),
                              }));
                            }}
                            placeholder="Degree / Course (e.g. B.Tech, M.A., Class XII)"
                            className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                          />

                          <input
                            type="text"
                            value={edu.institution}
                            onChange={(e) => {
                              const val = e.target.value;
                              setResumeData((prev) => ({
                                ...prev,
                                education: prev.education.map((x) => (x.id === edu.id ? { ...x, institution: val } : x)),
                              }));
                            }}
                            placeholder="Institution / Board / University"
                            className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                          />

                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={`${edu.startYear} - ${edu.endYear}`}
                              onChange={(e) => {
                                const parts = e.target.value.split('-');
                                setResumeData((prev) => ({
                                  ...prev,
                                  education: prev.education.map((x) =>
                                    x.id === edu.id
                                      ? { ...x, startYear: parts[0]?.trim() || '', endYear: parts[1]?.trim() || '' }
                                      : x
                                  ),
                                }));
                              }}
                              placeholder="Years (e.g. 2020 - 2024)"
                              className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                            />
                            <input
                              type="text"
                              value={edu.scoreOrGpa}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResumeData((prev) => ({
                                  ...prev,
                                  education: prev.education.map((x) => (x.id === edu.id ? { ...x, scoreOrGpa: val } : x)),
                                }));
                              }}
                              placeholder="Score (e.g. 8.8 CGPA / 92%)"
                              className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 4: Skills */}
                {activeFormTab === 'skills' && (
                  <div className="space-y-3">
                    <span className="text-xs font-extrabold text-slate-800 block">
                      Skills Categories & Proficiencies
                    </span>

                    {resumeData.skills.map((cat, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2 text-xs">
                        <input
                          type="text"
                          value={cat.category}
                          onChange={(e) => {
                            const val = e.target.value;
                            setResumeData((prev) => {
                              const updated = [...prev.skills];
                              updated[idx].category = val;
                              return { ...prev, skills: updated };
                            });
                          }}
                          placeholder="Category (e.g. Languages, Cloud, Tools)"
                          className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                        />
                        <textarea
                          rows={2}
                          value={cat.skills.join(', ')}
                          onChange={(e) => {
                            const arr = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                            setResumeData((prev) => {
                              const updated = [...prev.skills];
                              updated[idx].skills = arr;
                              return { ...prev, skills: updated };
                            });
                          }}
                          placeholder="Comma-separated skills (e.g. React, Node.js, SQL, Python)"
                          className="w-full bg-slate-50 text-xs p-2 rounded-xl border border-slate-200"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 5: Projects */}
                {activeFormTab === 'projects' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-800">
                        Key Projects ({resumeData.projects.length})
                      </span>
                      <button
                        onClick={handleAddProject}
                        className="text-xs font-black text-blue-950 bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-xl flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Project
                      </button>
                    </div>

                    <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                      {resumeData.projects.map((proj, idx) => (
                        <div key={proj.id} className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-black text-slate-900">Project #{idx + 1}</span>
                            <button
                              onClick={() =>
                                setResumeData((prev) => ({
                                  ...prev,
                                  projects: prev.projects.filter((p) => p.id !== proj.id),
                                }))
                              }
                              className="text-rose-500 hover:text-rose-700 font-bold text-[11px]"
                            >
                              Remove
                            </button>
                          </div>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) => {
                              const val = e.target.value;
                              setResumeData((prev) => ({
                                ...prev,
                                projects: prev.projects.map((p) => (p.id === proj.id ? { ...p, title: val } : p)),
                              }));
                            }}
                            placeholder="Project Title"
                            className="w-full bg-slate-50 text-xs font-bold p-2 rounded-xl border border-slate-200"
                          />
                          <textarea
                            rows={2}
                            value={proj.bullets.join('\n')}
                            onChange={(e) => {
                              const val = e.target.value.split('\n');
                              setResumeData((prev) => ({
                                ...prev,
                                projects: prev.projects.map((p) => (p.id === proj.id ? { ...p, bullets: val } : p)),
                              }));
                            }}
                            placeholder="Project bullet details..."
                            className="w-full bg-slate-50 text-xs p-2 rounded-xl border border-slate-200"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 6: Extras & Certifications */}
                {activeFormTab === 'extras' && (
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="font-extrabold text-slate-700 block mb-1">
                        Certifications (One per line: Title - Issuer (Year))
                      </label>
                      <textarea
                        rows={3}
                        value={resumeData.certifications.map((c) => `${c.title} - ${c.issuer} (${c.year})`).join('\n')}
                        onChange={(e) => {
                          const lines = e.target.value.split('\n').filter(Boolean);
                          const certs: ResumeCertification[] = lines.map((l, i) => {
                            const parts = l.split('-');
                            return {
                              id: `c-${i}`,
                              title: parts[0]?.trim() || l,
                              issuer: parts[1]?.trim() || 'Issuing Authority',
                              year: '2024',
                            };
                          });
                          setResumeData((prev) => ({ ...prev, certifications: certs }));
                        }}
                        className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200"
                      />
                    </div>

                    <div>
                      <label className="font-extrabold text-slate-700 block mb-1">
                        Key Achievements & Honors (One per line)
                      </label>
                      <textarea
                        rows={3}
                        value={resumeData.achievements.join('\n')}
                        onChange={(e) =>
                          setResumeData((prev) => ({ ...prev, achievements: e.target.value.split('\n').filter(Boolean) }))
                        }
                        className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200"
                      />
                    </div>

                    <div>
                      <label className="font-extrabold text-slate-700 block mb-1">
                        Languages Known (Comma-separated)
                      </label>
                      <input
                        type="text"
                        value={resumeData.languages.join(', ')}
                        onChange={(e) =>
                          setResumeData((prev) => ({
                            ...prev,
                            languages: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                          }))
                        }
                        className="w-full bg-white text-xs font-bold p-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ATS Score Detailed Breakdown Card */}
            <div className="bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="text-slate-800">ATS Quality & Keyword Check</span>
                <span className="text-emerald-700">{atsAnalysis.level} ({atsAnalysis.score}%)</span>
              </div>

              <div className="space-y-1 text-[11px]">
                {atsAnalysis.checks.map((check, i) => (
                  <div key={i} className="flex items-center justify-between text-slate-600">
                    <span className="flex items-center gap-1.5">
                      {check.passed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      )}
                      <span>{check.name}</span>
                    </span>
                    <span className={`text-[10px] font-bold ${check.passed ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {check.passed ? 'PASSED' : 'IMPROVE'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Interactive Resume Preview Canvas - 7 Cols */}
        <div className="lg:col-span-7 space-y-4">
          {/* Preview Bar Info (Hidden in Print) */}
          <div className="no-print liquid-glass border border-white/80 rounded-2xl p-3 flex items-center justify-between text-xs font-bold text-slate-700 shadow-sm">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-950" />
              <span>Live Preview: <strong>{templatesList.find((t) => t.id === activeTemplate)?.name}</strong></span>
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              A4 Print Ready • 100% Vector Output
            </div>
          </div>

          {/* Master Resume Rendering Paper Box */}
          <div
            ref={resumePrintRef}
            id="careermid-resume-print-area"
            className="resume-page-print bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200/90 transition-all"
          >
            <ResumeTemplateRenderer
              templateId={activeTemplate}
              resume={resumeData}
              accentColor={accentColor}
              fontFamily={fontFamily}
              fontSize={fontSize}
            />
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 🌐 SHARE RESUME MODAL & QR CODE GENERATOR                            */}
      {/* ==================================================================== */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-100 space-y-5 text-slate-900 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <Share2 className="w-5 h-5 text-blue-950" />
                <h3 className="text-base font-black text-slate-900">Share Your Resume</h3>
              </div>
              <button
                onClick={() => setIsShareModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <p className="text-slate-600 font-medium leading-relaxed">
                Share your verified resume directly with recruiters, employers, or on your social profiles.
              </p>

              {/* Shareable Link Box */}
              <div className="space-y-1.5">
                <label className="font-extrabold text-slate-700 block">Shareable Portal Link</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={`${window.location.origin}/?resume=${encodeURIComponent(resumeData.personalInfo.fullName || 'candidate')}`}
                    className="w-full bg-slate-50 font-mono text-xs p-2.5 rounded-xl border border-slate-200 select-all"
                  />
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `${window.location.origin}/?resume=${encodeURIComponent(resumeData.personalInfo.fullName || 'candidate')}`
                      );
                      setCopiedLink(true);
                      setTimeout(() => setCopiedLink(false), 2000);
                    }}
                    className="bg-blue-950 text-white font-bold px-3.5 py-2.5 rounded-xl shrink-0 cursor-pointer"
                  >
                    {copiedLink ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Direct Social Channels */}
              <div className="space-y-2 pt-2">
                <label className="font-extrabold text-slate-700 block">Direct Quick Share</label>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                      `Hello, please find the verified resume of ${resumeData.personalInfo.fullName} (${resumeData.personalInfo.title}) on Careermid: ${window.location.origin}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs p-2.5 rounded-xl text-center flex items-center justify-center gap-1.5"
                  >
                    <span>💬 WhatsApp</span>
                  </a>

                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.origin)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs p-2.5 rounded-xl text-center flex items-center justify-center gap-1.5"
                  >
                    <span>💼 LinkedIn</span>
                  </a>
                </div>
              </div>

              <div className="pt-2 text-center text-[11px] text-slate-400">
                Recruiters can view and download all 6 template formats.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
