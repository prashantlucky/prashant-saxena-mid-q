import React, { useState } from 'react';
import { AdmitCard } from '../types';
import {
  Download,
  FileText,
  Search,
  ExternalLink,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Clock
} from 'lucide-react';

import { PortalModalItem } from './ApplicationPortalModal';

interface AdmitCardsViewProps {
  admitCards: AdmitCard[];
  globalSearchQuery: string;
  onOpenPortalModal?: (item: PortalModalItem) => void;
}

export const AdmitCardsView: React.FC<AdmitCardsViewProps> = ({ admitCards, globalSearchQuery, onOpenPortalModal }) => {
  const [localQuery, setLocalQuery] = useState('');

  const filteredCards = admitCards.filter((ac) => {
    const query = (globalSearchQuery || localQuery).toLowerCase().trim();
    if (query) {
      return (
        ac.examName.toLowerCase().includes(query) ||
        ac.organization.toLowerCase().includes(query)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Category Header Banner */}
      <div className="bg-[#1e293b] rounded-2xl p-6 text-white shadow-sm border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest">
            <Download className="w-4 h-4" />
            Admit Cards & Free Study Material Vault
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Direct Admit Card Hall Tickets & Syllabus PDFs
          </h1>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-normal">
            Download verified e-Admit Cards, exam day hall ticket instructions, previous 5-year solved question paper PDFs, and official exam pattern syllabus.
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 text-slate-900 shadow-sm flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Search admit card by exam name (e.g. SSC, IBPS, UPSC)..."
            className="w-full bg-slate-50 text-slate-900 text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium"
          />
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 font-semibold">
          <ShieldCheck className="w-4 h-4 text-green-600" />
          <span>Direct Government Server Mirror Links</span>
        </div>
      </div>

      {/* Admit Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCards.map((ac) => (
          <div
            key={ac.id}
            className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 text-slate-900 shadow-sm transition-all flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-blue-600" />
                  {ac.organization}
                </span>

                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                    ac.status === 'Available Now'
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}
                >
                  {ac.status}
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 leading-snug">{ac.examName}</h3>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Admit Card Release Date:</span>
                  <span className="font-bold text-amber-600">{ac.releaseDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Exam Window:</span>
                  <span className="font-bold text-slate-800">{ac.examStartDates}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  if (onOpenPortalModal) {
                    onOpenPortalModal({
                      title: `${ac.examName} Hall Ticket / Admit Card Direct Portal`,
                      organization: ac.organization,
                      type: 'Admit Card',
                      applyUrl: ac.downloadUrl,
                      details: {
                        examDate: ac.examStartDates,
                        lastDate: ac.releaseDate
                      }
                    });
                  } else {
                    window.open(ac.downloadUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                className="w-full bg-blue-950 hover:bg-slate-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Download Admit Card Direct</span>
              </button>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => {
                    if (onOpenPortalModal) {
                      onOpenPortalModal({
                        title: `${ac.examName} Official Syllabus PDF`,
                        organization: ac.organization,
                        type: 'Official Notification',
                        pdfUrl: ac.syllabusPdfUrl
                      });
                    } else {
                      window.open(ac.syllabusPdfUrl, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold p-2 rounded-xl border border-slate-200 transition-all flex items-center justify-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5 text-red-500" />
                  Syllabus PDF
                </button>

                <button
                  onClick={() => {
                    if (onOpenPortalModal) {
                      onOpenPortalModal({
                        title: `${ac.examName} Previous Year Papers & Answer Keys`,
                        organization: ac.organization,
                        type: 'Study Material PDF',
                        pdfUrl: ac.previousPapersUrl
                      });
                    } else {
                      window.open(ac.previousPapersUrl, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold p-2 rounded-xl border border-slate-200 transition-all flex items-center justify-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-500" />
                  Previous Papers
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
