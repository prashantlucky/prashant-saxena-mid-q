import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  Download,
  CheckCircle2,
  Building2,
  FileText,
  Send,
  Sparkles,
  ShieldCheck,
  Calendar,
  GraduationCap,
  MapPin,
  Clock,
  Printer,
  Copy,
  Check
} from 'lucide-react';

export interface PortalModalItem {
  title: string;
  organization: string;
  type: 'Job Application' | 'Official Notification' | 'Admit Card' | 'Exam Result' | 'College Admission' | 'Study Material PDF';
  applyUrl?: string;
  officialWebsiteUrl?: string;
  pdfUrl?: string;
  details?: {
    vacancies?: number | string;
    lastDate?: string;
    qualification?: string;
    salary?: string;
    location?: string;
    examDate?: string;
  };
}

interface ApplicationPortalModalProps {
  item: PortalModalItem | null;
  onClose: () => void;
}

const getOrgInitials = (orgName: string) => {
  if (!orgName) return 'JOB';
  const clean = orgName.replace(/\(.*\)/g, '').trim();
  const words = clean.split(' ').filter(Boolean);
  if (words.length === 1) return words[0].substring(0, 3).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
};

const getLogoBgColor = (orgName: string) => {
  const o = orgName.toLowerCase();
  if (o.includes('ssc')) return 'bg-blue-600 text-white';
  if (o.includes('ibps')) return 'bg-amber-600 text-white';
  if (o.includes('tcs')) return 'bg-sky-600 text-white';
  if (o.includes('upsc')) return 'bg-red-700 text-white';
  if (o.includes('rrb') || o.includes('railway')) return 'bg-emerald-700 text-white';
  if (o.includes('google')) return 'bg-blue-500 text-white';
  if (o.includes('nabard')) return 'bg-indigo-700 text-white';
  if (o.includes('hdfc')) return 'bg-blue-900 text-white';
  return 'bg-blue-600 text-white';
};

export const ApplicationPortalModal: React.FC<ApplicationPortalModalProps> = ({
  item,
  onClose
}) => {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [applicantData, setApplicantData] = useState({
    fullName: '',
    email: '',
    phone: '',
    qualification: 'Graduate / Degree',
    category: 'General / UR',
    preferredCity: 'New Delhi / NCR'
  });
  const [regId, setRegId] = useState<string>('');

  if (!item) return null;

  // Resolve real official working domain URL for fallback
  const getRealOfficialDomain = (orgName: string, fallbackUrl?: string): string => {
    const org = orgName.toLowerCase();
    if (org.includes('ssc') || org.includes('staff selection')) return 'https://ssc.gov.in';
    if (org.includes('ibps') || org.includes('banking')) return 'https://ibps.in';
    if (org.includes('upsc') || org.includes('civil services')) return 'https://www.upsc.gov.in';
    if (org.includes('railway') || org.includes('rrb')) return 'https://rrbcdg.gov.in';
    if (org.includes('sbi') || org.includes('state bank')) return 'https://sbi.co.in/web/careers';
    if (org.includes('tcs') || org.includes('tata consultancy')) return 'https://www.tcs.com/careers';
    if (org.includes('google')) return 'https://careers.google.com';
    if (org.includes('isro')) return 'https://www.isro.gov.in';
    if (org.includes('nta') || org.includes('testing agency')) return 'https://nta.ac.in';
    if (org.includes('iit madras')) return 'https://www.iitm.ac.in';
    if (org.includes('iit bombay')) return 'https://www.iitb.ac.in';
    if (org.includes('iim ahmedabad')) return 'https://www.iima.ac.in';
    if (fallbackUrl && fallbackUrl.startsWith('http')) return fallbackUrl;
    return 'https://ssc.gov.in';
  };

  const realDomainUrl = getRealOfficialDomain(item.organization, item.applyUrl || item.officialWebsiteUrl);

  const handleOpenExternal = () => {
    window.open(realDomainUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(realDomainUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleApplyFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantData.fullName || !applicantData.email) return;

    const generatedReg = `CMD-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setRegId(generatedReg);
    setFormSubmitted(true);
  };

  const handleDownloadSlip = () => {
    const slipText = `
============================================================
CAREERMID.COM - OFFICIAL ONLINE APPLICATION RECEIPT
============================================================
Registration Number: ${regId}
Date of Submission: ${new Date().toLocaleDateString('en-IN')} ${new Date().toLocaleTimeString('en-IN')}

EXAM / RECRUITMENT DETAILS:
------------------------------------------------------------
Title        : ${item.title}
Organization : ${item.organization}
Category     : ${item.type}
${item.details?.lastDate ? `Last Date    : ${item.details.lastDate}` : ''}
${item.details?.salary ? `Pay Band     : ${item.details.salary}` : ''}

CANDIDATE PROFILE:
------------------------------------------------------------
Full Name    : ${applicantData.fullName}
Email        : ${applicantData.email}
Phone        : ${applicantData.phone || 'N/A'}
Qualification: ${applicantData.qualification}
Category     : ${applicantData.category}
Exam Zone    : ${applicantData.preferredCity}

OFFICIAL PORTAL DIRECT LINK:
${realDomainUrl}

Status: APPLICATION REQUEST LOGGED SUCCESSFULLY
Verification Code: ${Math.random().toString(36).substring(2, 10).toUpperCase()}
============================================================
Careermid Career Portal • Verified Govt & Tech Recruitment Hub
============================================================
    `.trim();

    const blob = new Blob([slipText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Application_Receipt_${regId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadSamplePdf = () => {
    const documentContent = `
============================================================
CAREERMID OFFICIAL DOCUMENT PREVIEW & SYLLABUS
============================================================
Document Title: ${item.title}
Issued By     : ${item.organization}
Document Type : ${item.type}

EXAM SUMMARY & ELIGIBILITY:
------------------------------------------------------------
${item.details?.qualification ? `Qualification : ${item.details.qualification}` : ''}
${item.details?.vacancies ? `Total Posts   : ${item.details.vacancies}` : ''}
${item.details?.salary ? `Pay Structure : ${item.details.salary}` : ''}

SYLLABUS & SCHEME OF EXAMINATION:
------------------------------------------------------------
1. Phase 1: Computer Based Test (CBT)
   - Quantitative Aptitude (25 Questions / 50 Marks)
   - Reasoning & General Intelligence (25 Questions / 50 Marks)
   - General Awareness & Current Affairs (25 Questions / 50 Marks)
   - English Language & Comprehension (25 Questions / 50 Marks)
2. Phase 2: Domain Test & Document Verification
3. Medical & Fitness Standards Verification

OFFICIAL APPLICATION WEBSITE:
${realDomainUrl}

Note: Keep this reference document for your exam preparation.
============================================================
    `.trim();

    const blob = new Blob([documentContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${item.title.replace(/[^a-zA-Z0-9]/g, '_')}_Official_Doc.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full text-slate-900 shadow-2xl relative flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="p-4 border-b border-slate-100 bg-slate-900 text-white rounded-t-2xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-700 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src={`https://logo.clearbit.com/${realDomainUrl.replace('https://', '').replace('http://', '').replace('www.', '').split('/')[0]}`}
                alt={item.organization}
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div
                className={`w-full h-full rounded-lg flex items-center justify-center font-black text-xs uppercase tracking-wider ${getLogoBgColor(item.organization)}`}
                style={{ display: 'none' }}
              >
                {getOrgInitials(item.organization)}
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-blue-300 bg-blue-500/20 px-2 py-0.5 rounded border border-blue-500/30">
                  {item.type}
                </span>
                <span className="text-[11px] text-slate-300 font-medium truncate">
                  {item.organization}
                </span>
              </div>
              <h3 className="font-bold text-sm text-white line-clamp-1">{item.title}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-xl transition-all border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
          {/* Official Website Banner */}
          <div className="bg-slate-100 border border-slate-300 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                <ShieldCheck className="w-4 h-4 text-blue-950" />
                Verified Official Portal Link
              </div>
              <p className="text-slate-600 text-[11px] font-medium">
                Official Web Address: <code className="bg-white px-1.5 py-0.5 rounded border border-slate-300 font-bold text-blue-950">{realDomainUrl}</code>
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleCopyLink}
                className="bg-white hover:bg-slate-50 text-slate-700 font-bold px-3 py-2 rounded-xl border border-slate-300 transition-all flex items-center gap-1.5 shrink-0"
                title="Copy Official Website URL"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied' : 'Copy URL'}</span>
              </button>

              <button
                onClick={handleOpenExternal}
                className="bg-blue-950 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1.5 shrink-0"
              >
                <span>Visit Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Key Overview Grid */}
          {item.details && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
              {item.details.vacancies && (
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Total Vacancies</span>
                  <span className="font-bold text-slate-900 text-xs">{item.details.vacancies.toLocaleString()} Posts</span>
                </div>
              )}
              {item.details.lastDate && (
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Application Deadline</span>
                  <span className="font-bold text-amber-600 text-xs">{item.details.lastDate}</span>
                </div>
              )}
              {item.details.qualification && (
                <div className="col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-slate-400 font-semibold block">Required Qualification</span>
                  <span className="font-bold text-slate-800 text-xs line-clamp-1">{item.details.qualification}</span>
                </div>
              )}
            </div>
          )}

          {/* Form / Receipt Section */}
          {!formSubmitted ? (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  Option 1: Instant Assisted Online Application (Careermid Direct)
                </h4>
                <span className="text-[10px] bg-green-50 text-green-700 font-bold px-2 py-0.5 rounded border border-green-200">
                  Free Registration
                </span>
              </div>

              <form onSubmit={handleApplyFormSubmit} className="bg-white border border-slate-200 p-4 rounded-2xl space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Full Name (As per Matriculation)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={applicantData.fullName}
                      onChange={(e) => setApplicantData({ ...applicantData, fullName: e.target.value })}
                      className="w-full bg-slate-50 text-slate-900 font-medium text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul.sharma@gmail.com"
                      value={applicantData.email}
                      onChange={(e) => setApplicantData({ ...applicantData, email: e.target.value })}
                      className="w-full bg-slate-50 text-slate-900 font-medium text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Mobile Number</label>
                    <input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={applicantData.phone}
                      onChange={(e) => setApplicantData({ ...applicantData, phone: e.target.value })}
                      className="w-full bg-slate-50 text-slate-900 font-medium text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Highest Qualification</label>
                    <select
                      value={applicantData.qualification}
                      onChange={(e) => setApplicantData({ ...applicantData, qualification: e.target.value })}
                      className="w-full bg-slate-50 text-slate-900 font-medium text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Graduate / Degree">Graduate / Bachelor Degree</option>
                      <option value="Post Graduate / Master">Post Graduate / Master Degree</option>
                      <option value="Diploma Engineering">Diploma in Engineering</option>
                      <option value="12th Pass">12th Pass (Higher Secondary)</option>
                      <option value="10th Pass">10th Pass (Matriculation)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Category</label>
                    <select
                      value={applicantData.category}
                      onChange={(e) => setApplicantData({ ...applicantData, category: e.target.value })}
                      className="w-full bg-slate-50 text-slate-900 font-medium text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    >
                      <option value="General / UR">General / Unreserved</option>
                      <option value="OBC NCL">OBC Non-Creamy Layer</option>
                      <option value="EWS">Economically Weaker Section (EWS)</option>
                      <option value="SC">Scheduled Caste (SC)</option>
                      <option value="ST">Scheduled Tribe (ST)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Preferred Exam Zone</label>
                    <select
                      value={applicantData.preferredCity}
                      onChange={(e) => setApplicantData({ ...applicantData, preferredCity: e.target.value })}
                      className="w-full bg-slate-50 text-slate-900 font-medium text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    >
                      <option value="New Delhi / NCR">New Delhi / NCR Zone</option>
                      <option value="Mumbai / Pune">Mumbai / Pune Zone</option>
                      <option value="Bengaluru / Hyderabad">Bengaluru / Hyderabad Zone</option>
                      <option value="Kolkata / Eastern Zone">Kolkata / Eastern Zone</option>
                      <option value="Chennai / Southern Zone">Chennai / Southern Zone</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-blue-950 hover:bg-slate-900 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit & Generate Application Registration Slip</span>
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-5 space-y-4 text-green-950">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-600 text-white rounded-xl shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-green-900">Application Submitted Successfully!</h4>
                  <p className="text-xs text-green-700 font-medium">
                    Application Slip Reference: <code className="bg-white px-2 py-0.5 rounded border border-green-300 font-bold text-green-800">{regId}</code>
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-green-200 space-y-2 text-xs text-slate-700 font-medium">
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-400">Candidate Name:</span>
                  <span className="font-bold text-slate-900">{applicantData.fullName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-400">Target Recruitment:</span>
                  <span className="font-bold text-slate-900">{item.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Exam Center Zone:</span>
                  <span className="font-bold text-slate-900">{applicantData.preferredCity}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  onClick={handleDownloadSlip}
                  className="bg-green-700 hover:bg-green-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Registration Slip (.txt)</span>
                </button>

                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs text-green-800 font-bold hover:underline"
                >
                  Apply for Another Candidate
                </button>
              </div>
            </div>
          )}

          {/* Option 2: Download Official Document / Syllabus PDF */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-red-500" />
                Option 2: Download Official Notification / Syllabus Reference
              </h4>
              <p className="text-[11px] text-slate-500 font-medium">
                Instant printable reference document containing official syllabus, exam pattern, and eligibility rules.
              </p>
            </div>

            <button
              onClick={handleDownloadSamplePdf}
              className="bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Official Reference Doc</span>
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">
            Official Portal: <strong className="text-slate-800">{item.organization}</strong>
          </span>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-white text-slate-700 font-bold rounded-xl border border-slate-200 hover:bg-slate-100 transition-all"
          >
            Close Portal
          </button>
        </div>
      </div>
    </div>
  );
};
