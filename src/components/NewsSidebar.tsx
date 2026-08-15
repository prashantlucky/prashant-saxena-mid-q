import React from 'react';
import { CareerNews } from '../types';
import { Newspaper, Flame, Eye, Clock, Award, ExternalLink } from 'lucide-react';
import { AdSenseUnit } from './AdSenseUnit';

interface NewsSidebarProps {
  newsList: CareerNews[];
  onSelectNews?: (news: CareerNews) => void;
  onSelectTag?: (tag: string) => void;
}

export const NewsSidebar: React.FC<NewsSidebarProps> = ({ newsList, onSelectNews, onSelectTag }) => {
  const trendingTags = [
    { label: '#SSCCGL2026', query: 'SSC CGL' },
    { label: '#IBPSPO', query: 'IBPS PO' },
    { label: '#TCSNQT', query: 'TCS' },
    { label: '#NEETUG', query: 'NEET' },
    { label: '#UPSC2026', query: 'UPSC' },
    { label: '#PayCommission', query: 'Pay Commission' },
    { label: '#RRBNTPC', query: 'RRB NTPC' },
    { label: '#IITBombay', query: 'IIT Bombay' }
  ];

  return (
    <div className="space-y-4">
      {/* Latest Career News Card */}
      <div className="liquid-glass border border-white/80 rounded-3xl p-4 text-slate-900 shadow-md">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200/60">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-blue-950 text-white">
              <Newspaper className="w-4 h-4" />
            </div>
            <h3 className="font-extrabold text-xs text-slate-500 uppercase tracking-wider">Trending News</h3>
          </div>
          <span className="text-[10px] font-black text-emerald-800 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 backdrop-blur-xs flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            LIVE
          </span>
        </div>

        <div className="space-y-2.5">
          {newsList.map((news) => (
            <div
              key={news.id}
              onClick={() => onSelectNews && onSelectNews(news)}
              className="p-3 rounded-2xl liquid-pill hover:bg-white/90 border border-white/80 transition-all cursor-pointer group relative shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-extrabold text-blue-950 bg-white/80 px-2.5 py-0.5 rounded-full border border-slate-200">
                  {news.trendingTag}
                </span>
                <span className="text-[10px] text-slate-400 font-extrabold flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" /> {news.publishedTime}
                </span>
              </div>

              <h4 className="text-xs font-extrabold text-slate-900 group-hover:text-blue-950 transition-colors line-clamp-2 leading-snug flex items-start justify-between gap-1">
                <span>{news.title}</span>
                <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-blue-950 shrink-0 mt-0.5" />
              </h4>

              <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed font-medium">
                {news.summary}
              </p>

              <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2 pt-2 border-t border-slate-200/50">
                <span className="font-extrabold text-slate-600">{news.source}</span>
                <span className="flex items-center gap-1 font-bold">
                  <Eye className="w-3 h-3" /> {news.views.toLocaleString()} views
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bento Feature Glass Dark Banner */}
      <div className="liquid-glass-dark rounded-3xl p-5 text-white shadow-xl border border-white/20 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-300">
            <Award className="w-4 h-4 text-amber-300" />
            AI Skill Match
          </div>
          <h4 className="text-sm font-extrabold text-white">100% Verifiable Direct Portal Links</h4>
          <p className="text-[11px] text-slate-200 leading-relaxed font-medium">
            All notifications, cutoffs, and hall tickets are cross-checked directly with official central & state portals.
          </p>
        </div>
      </div>

      {/* Google AdSense Sidebar Placement */}
      <AdSenseUnit slot="3002509988" format="rectangle" label="Sponsored Career Partner" />

      {/* Trending Hashtags */}
      <div className="liquid-glass border border-white/80 rounded-3xl p-4 text-slate-900 shadow-md">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-4 h-4 text-orange-500" />
          <h3 className="font-extrabold text-xs text-slate-500 uppercase tracking-wider">
            Hot Keywords
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {trendingTags.map((tag) => (
            <button
              key={tag.label}
              onClick={() => onSelectTag && onSelectTag(tag.query)}
              className="text-xs font-extrabold liquid-pill hover:bg-blue-950 hover:text-white text-slate-800 px-3 py-1.5 rounded-full border border-white/80 cursor-pointer transition-all shadow-2xs"
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

