import React from 'react';
import { ArrowRight, Zap, ExternalLink } from 'lucide-react';
import { PortalModalItem } from './ApplicationPortalModal';

export interface TrendingItem {
  id: string;
  text: string;
  targetTab: string;
  portalItem: PortalModalItem;
  directUrl: string;
}

interface TrendingTickerProps {
  onSelectTrending: (item: TrendingItem) => void;
  onViewAllClick: () => void;
}

export const TRENDING_ITEMS: TrendingItem[] = [
  {
    id: 'trend-ssc-cgl',
    text: '🔥 SSC CGL 2026: 17,727 Vacancies Notification Out - Apply Before August 25!',
    targetTab: 'jobs',
    directUrl: 'https://ssc.gov.in',
    portalItem: {
      title: 'SSC CGL 2026 Combined Graduate Level Exam (17,727 Vacancies)',
      organization: 'Staff Selection Commission (SSC)',
      type: 'Job Application',
      applyUrl: 'https://ssc.gov.in/candidate-portal/apply',
      officialWebsiteUrl: 'https://ssc.gov.in',
      details: {
        vacancies: 17727,
        lastDate: '25 August 2026',
        qualification: 'Bachelor Degree in Any Discipline',
        salary: '₹25,500 - ₹1,42,400 (Pay Level 4 to 8)',
        location: 'Pan-India Central Govt Offices'
      }
    }
  },
  {
    id: 'trend-ibps-po',
    text: '⚡ IBPS PO 2026: Registration Link Active for 4,455 Probationary Officer Posts.',
    targetTab: 'jobs',
    directUrl: 'https://ibps.in',
    portalItem: {
      title: 'IBPS PO / Management Trainee XIV Recruitment 2026 (4,455 Posts)',
      organization: 'Institute of Banking Personnel Selection (IBPS)',
      type: 'Job Application',
      applyUrl: 'https://ibps.in/careers/po-2026',
      officialWebsiteUrl: 'https://ibps.in',
      details: {
        vacancies: 4455,
        lastDate: '21 August 2026',
        qualification: 'Graduation in Any Stream',
        salary: '₹52,000 - ₹75,000 + Perks',
        location: 'Pan-India Public Sector Banks'
      }
    }
  },
  {
    id: 'trend-rrb-ntpc',
    text: '📌 RRB NTPC CBT-2 Provisional Answer Key Released - Submit Objections by Aug 2.',
    targetTab: 'results',
    directUrl: 'https://rrbcdg.gov.in',
    portalItem: {
      title: 'RRB NTPC CBT-2 Provisional Answer Key & Scorecard Verification 2026',
      organization: 'Railway Recruitment Board (RRB)',
      type: 'Exam Result',
      applyUrl: 'https://rrbcdg.gov.in/ntpc-cbt2-key-login',
      officialWebsiteUrl: 'https://rrbcdg.gov.in',
      details: {
        vacancies: 35280,
        lastDate: '02 August 2026',
        qualification: '12th Pass / Graduate',
        salary: 'Level 2 to Level 6 Pay Matrix',
        location: 'All Indian Railway Zones'
      }
    }
  },
  {
    id: 'trend-neet-ug',
    text: '🎓 NEET UG 2026: Revised All-India Merit List & Cutoff Score Published by NTA.',
    targetTab: 'results',
    directUrl: 'https://nta.ac.in',
    portalItem: {
      title: 'NEET UG 2026 All-India Rank Scorecard & JoSAA Medical Counseling Schedule',
      organization: 'National Testing Agency (NTA)',
      type: 'Exam Result',
      applyUrl: 'https://neet.nta.nic.in/scorecard-2026',
      officialWebsiteUrl: 'https://nta.ac.in',
      details: {
        qualification: '10+2 PCB (Physics, Chemistry, Biology)',
        lastDate: 'Counseling Starts Aug 10',
        salary: 'MBBS / BDS Admissions',
        location: 'Pan-India Medical Colleges'
      }
    }
  },
  {
    id: 'trend-tcs-nqt',
    text: '💻 TCS Off-Campus Drive 2026: NQT Registration Open for Fresh Engineering Batches.',
    targetTab: 'jobs',
    directUrl: 'https://www.tcs.com/careers',
    portalItem: {
      title: 'TCS National Qualifier Test (NQT) 2026 - Ninja & Digital Developer Roles',
      organization: 'Tata Consultancy Services (TCS)',
      type: 'Job Application',
      applyUrl: 'https://www.tcs.com/careers/nqt-2026',
      officialWebsiteUrl: 'https://www.tcs.com',
      details: {
        vacancies: 12000,
        lastDate: '15 August 2026',
        qualification: 'B.E / B.Tech / MCA / B.Sc CS (2025 & 2026 Passed Out)',
        salary: '₹3.36 LPA - ₹9.0 LPA',
        location: 'Bengaluru, Hyderabad, Pune, Chennai, Delhi NCR'
      }
    }
  }
];

export const TrendingTicker: React.FC<TrendingTickerProps> = ({ onSelectTrending, onViewAllClick }) => {
  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 py-1.5 mt-1">
      <div className="liquid-glass rounded-2xl px-4 py-2 border border-white/80 shadow-xs flex items-center gap-3">
        <div className="flex items-center gap-1.5 bg-rose-500/10 text-rose-600 font-black px-2.5 py-1 rounded-full border border-rose-500/20 shrink-0 text-[11px] backdrop-blur-xs">
          <Zap className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
          TRENDING
        </div>

        <div className="overflow-hidden relative flex-1">
          <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
            {TRENDING_ITEMS.map((item) => (
              <div key={item.id} className="inline-flex items-center gap-1.5 group">
                <button
                  onClick={() => onSelectTrending(item)}
                  className="hover:text-blue-950 text-slate-800 cursor-pointer font-bold transition-colors hover:underline flex items-center gap-1"
                >
                  <span>{item.text}</span>
                </button>
                <a
                  href={item.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 text-slate-400 hover:text-blue-950 transition-colors rounded-full hover:bg-white/60"
                  title="Open Official Website in New Tab"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onViewAllClick}
          className="hidden md:flex items-center gap-1 text-slate-600 hover:text-blue-950 text-[11px] font-bold shrink-0 cursor-pointer px-2 py-1 rounded-xl hover:bg-white/60 transition-colors"
        >
          <span>View All Updates</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

