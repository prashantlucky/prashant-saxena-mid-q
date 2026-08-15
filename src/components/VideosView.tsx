import React, { useState } from 'react';
import {
  Video,
  Play,
  Tv,
  Radio,
  Search,
  ExternalLink,
  Award,
  Clock,
  Eye,
  X,
  Bookmark,
  CheckCircle2,
  Share2,
  Sparkles,
  UserCheck,
  ThumbsUp,
  Tag
} from 'lucide-react';
import { YouTubeVideo, VideoCategory } from '../types';

interface VideosViewProps {
  videos: YouTubeVideo[];
  globalSearchQuery: string;
}

export const VideosView: React.FC<VideosViewProps> = ({ videos, globalSearchQuery }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All Levels');
  const [showLiveOnly, setShowLiveOnly] = useState<boolean>(false);
  const [localQuery, setLocalQuery] = useState<string>('');
  const [activeVideoModal, setActiveVideoModal] = useState<YouTubeVideo | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const categories: string[] = [
    'All',
    'Technology Courses',
    'Educational Courses',
    'Govt Exam Prep',
    'Interview & Soft Skills',
    'Live Events & Webinars'
  ];

  const levels: string[] = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

  // Effective query combines global header search and local filter
  const effectiveQuery = (localQuery || globalSearchQuery).toLowerCase().trim();

  const filteredVideos = videos.filter((video) => {
    // Category match
    if (selectedCategory !== 'All' && video.category !== selectedCategory) {
      return false;
    }

    // Level match
    if (selectedLevel !== 'All Levels' && video.level !== selectedLevel) {
      return false;
    }

    // Live or upcoming match
    if (showLiveOnly && !video.isLive && !video.isUpcoming) {
      return false;
    }

    // Search query match
    if (effectiveQuery) {
      const matchTitle = video.title.toLowerCase().includes(effectiveQuery);
      const matchChannel = video.channelName.toLowerCase().includes(effectiveQuery);
      const matchInstructor = video.instructor.toLowerCase().includes(effectiveQuery);
      const matchCategory = video.category.toLowerCase().includes(effectiveQuery);
      const matchTags = video.tags.some((t) => t.toLowerCase().includes(effectiveQuery));
      return matchTitle || matchChannel || matchInstructor || matchCategory || matchTags;
    }

    return true;
  });

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleShare = (video: YouTubeVideo) => {
    const shareUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Category Header Banner */}
      <div className="bg-[#1e293b] rounded-2xl p-6 text-white shadow-sm border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest">
            <Video className="w-4 h-4 text-blue-400" />
            100% Free YouTube Courses & Live Educational Events
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Free Career Video Courses, Tech Bootcamps & Live Webinars
          </h1>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-normal">
            Master high-demand tech skills, government exam strategies, corporate communication, and live Q&A webinars directly from verified educators on YouTube — completely free of cost.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold">
            <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30 flex items-center gap-1.5">
              <Tv className="w-3.5 h-3.5 text-blue-400" />
              {videos.length} Verified Full Courses
            </span>

            <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full border border-red-500/30 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-red-400 animate-pulse" />
              {videos.filter((v) => v.isLive || v.isUpcoming).length} Live & Scheduled Events
            </span>
          </div>
        </div>
      </div>

      {/* Filter Control Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 text-slate-900 shadow-sm space-y-4">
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

        {/* Search, Level & Live Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search course title, channel name, or skill (e.g. Python, UPSC, React)..."
              className="w-full bg-slate-50 text-slate-900 text-xs pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Level Select */}
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="bg-slate-50 text-slate-700 text-xs px-3 py-2 rounded-xl border border-slate-200 font-bold focus:outline-none focus:border-blue-500"
            >
              {levels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>

            {/* Live Only Toggle */}
            <button
              onClick={() => setShowLiveOnly(!showLiveOnly)}
              className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition-all flex items-center gap-1.5 ${
                showLiveOnly
                  ? 'bg-red-50 text-red-600 border-red-300 shadow-sm'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-red-600 hover:bg-red-50'
              }`}
            >
              <Radio className={`w-3.5 h-3.5 ${showLiveOnly ? 'text-red-600 animate-pulse' : 'text-slate-400'}`} />
              <span>Live Events Only</span>
            </button>
          </div>
        </div>
      </div>

      {/* Videos Cards Grid */}
      {filteredVideos.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-2 shadow-sm">
          <Video className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No video courses found</h3>
          <p className="text-xs text-slate-500">Try adjusting your topic search, level filter, or category selection.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredVideos.map((video) => {
            const isBookmarked = bookmarkedIds.includes(video.id);

            return (
              <div
                key={video.id}
                className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-4 text-slate-900 shadow-sm transition-all flex flex-col justify-between space-y-3"
              >
                {/* Thumbnail Preview with Play Overlay */}
                <div
                  onClick={() => setActiveVideoModal(video)}
                  className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 cursor-pointer group shadow-sm"
                >
                  <img
                    src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  {/* Play Icon Badge Center Overlay */}
                  <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Live or Duration Badge */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    {video.isLive ? (
                      <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 animate-pulse shadow-md">
                        <Radio className="w-3 h-3 text-white" />
                        LIVE NOW
                      </span>
                    ) : video.isUpcoming ? (
                      <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md">
                        <Clock className="w-3 h-3" />
                        UPCOMING
                      </span>
                    ) : (
                      <span className="bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-700/50">
                        {video.duration}
                      </span>
                    )}

                    {video.freeCertificateAvailable && (
                      <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm">
                        <Award className="w-3 h-3 text-amber-300" />
                        Free Certificate
                      </span>
                    )}
                  </div>

                  {/* Bookmark Toggle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmark(video.id);
                    }}
                    className={`absolute top-2.5 right-2.5 p-2 rounded-xl backdrop-blur-md transition-all ${
                      isBookmarked
                        ? 'bg-blue-950 text-white shadow-md'
                        : 'bg-slate-900/60 text-slate-200 hover:text-white'
                    }`}
                    title={isBookmarked ? 'Remove Bookmark' : 'Save to My Courses'}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-white' : ''}`} />
                  </button>
                </div>

                {/* Video Title & Meta */}
                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] font-bold text-blue-950 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-300">
                        {video.category}
                      </span>

                      <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                        {video.level}
                      </span>
                    </div>

                    <h3
                      onClick={() => setActiveVideoModal(video)}
                      className="font-bold text-sm text-slate-900 leading-snug cursor-pointer hover:text-blue-900 transition-colors line-clamp-2"
                    >
                      {video.title}
                    </h3>

                    <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-blue-900 shrink-0" />
                      <span>{video.channelName} • {video.instructor}</span>
                    </p>
                  </div>

                  {/* Stats Ribbon */}
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 font-medium">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      {video.viewsCount} views
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {video.scheduledTime || video.publishedDate}
                    </span>
                  </div>

                  {/* Tag Chips */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {video.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-50 text-slate-600 font-semibold px-2 py-0.5 rounded border border-slate-200"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => setActiveVideoModal(video)}
                    className="flex-1 bg-blue-950 hover:bg-slate-900 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Watch Free Course</span>
                  </button>

                  <a
                    href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-200 transition-all"
                    title="Open directly on YouTube"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Embedded YouTube Player Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full text-slate-900 shadow-2xl relative flex flex-col max-h-[92vh] overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50 rounded-t-2xl shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <div className="p-2 rounded-xl bg-red-600 text-white shadow-sm shrink-0">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-slate-900 truncate">
                    {activeVideoModal.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium truncate">
                    {activeVideoModal.channelName} • Instructor: {activeVideoModal.instructor}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveVideoModal(null)}
                className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-xl transition-all border border-slate-200 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Container */}
            <div className="bg-black aspect-video w-full shrink-0">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoModal.youtubeId}?autoplay=1&rel=0`}
                title={activeVideoModal.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Video Details Body */}
            <div className="p-5 space-y-4 overflow-y-auto flex-1 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    {activeVideoModal.category}
                  </span>

                  <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
                    Level: {activeVideoModal.level}
                  </span>

                  {activeVideoModal.freeCertificateAvailable && (
                    <span className="font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-lg border border-green-200 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-green-600" />
                      Free Completion Badge
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleShare(activeVideoModal)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-200 transition-all font-bold flex items-center gap-1.5"
                  >
                    <Share2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
                  </button>

                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideoModal.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all font-bold flex items-center gap-1.5 shadow-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Watch on YouTube</span>
                  </a>
                </div>
              </div>

              {/* Description & Overview */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">Course Overview & Description</h4>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {activeVideoModal.description}
                </p>
              </div>

              {/* Tags & Key Metadata */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-slate-700 font-bold">
                  <Tag className="w-3.5 h-3.5 text-blue-600" />
                  <span>Topics Covered & Tags</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeVideoModal.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-white text-slate-700 font-semibold px-2.5 py-1 rounded-lg border border-slate-200 text-[11px]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
