import React, { useState } from 'react';
import { CareerBlog } from '../types';
import {
  BookOpen,
  Video,
  Clock,
  ThumbsUp,
  Eye,
  Share2,
  Bookmark,
  Sparkles,
  Search,
  CheckCircle2,
  X,
  Play,
  Volume2,
  VolumeX,
  ExternalLink,
  ArrowRight,
  User,
  Calendar,
  Flame,
  Tag,
  FileText
} from 'lucide-react';

interface CareerBlogsSectionProps {
  blogs: CareerBlog[];
  onOpenBlogModal?: (blog: CareerBlog) => void;
}

export const CareerBlogsSection: React.FC<CareerBlogsSectionProps> = ({
  blogs,
  onOpenBlogModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeBlogModal, setActiveBlogModal] = useState<CareerBlog | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState<CareerBlog | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [copiedToast, setCopiedToast] = useState<boolean>(false);

  const categories = [
    'All',
    '🎥 Video Blogs',
    'Govt Exam Strategy',
    'Tech & Coding',
    'Salary & Growth',
    'Interview & Soft Skills'
  ];

  const filteredBlogs = blogs.filter((b) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        b.title.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q)) ||
        b.author.name.toLowerCase().includes(q);
      if (!match) return false;
    }

    if (selectedCategory === '🎥 Video Blogs') {
      return b.type === 'video_blog';
    }

    if (selectedCategory !== 'All' && b.category !== selectedCategory) {
      return false;
    }

    return true;
  });

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleShare = (blog: CareerBlog, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(
      `Check out this career guide on Careermid: "${blog.title}"`
    );
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 3000);
  };

  const handleTextToSpeech = (text: string) => {
    if (!window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const closeModals = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveBlogModal(null);
    setActiveVideoModal(null);
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Toast Notification */}
      {copiedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2 rounded-2xl shadow-xl border border-slate-700 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Article link copied to clipboard!</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="liquid-glass border border-white/80 rounded-3xl p-5 sm:p-6 text-slate-900 shadow-md space-y-3 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 text-blue-950 font-black text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
              Expert Career Blogs, Guidance & Video Masterclasses
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Verified Career Insights, Exam Blueprints & Video Vlogs
            </h2>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Read actionable strategies from former civil servants, senior engineers, compensation analysts, and exam toppers. Includes video guides, syllabus breakdowns, and career roadmaps.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="bg-blue-50 text-blue-950 px-3.5 py-1.5 rounded-full border border-blue-200 text-xs font-extrabold flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-blue-800" />
              {blogs.length} Articles & Video Blogs
            </span>
          </div>
        </div>

        {/* Filters & Search Row */}
        <div className="pt-3 border-t border-slate-200/60 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-extrabold px-3.5 py-1.5 rounded-2xl whitespace-nowrap transition-all border cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-950 text-white border-blue-950 shadow-xs'
                    : 'bg-white/80 text-slate-700 hover:text-blue-950 border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative min-w-[220px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blogs, topics, authors..."
              className="w-full bg-white/90 text-xs font-bold text-slate-800 pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950"
            />
          </div>
        </div>
      </div>

      {/* Blogs Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredBlogs.map((blog) => {
          const isBookmarked = bookmarkedIds.includes(blog.id);
          const isLiked = likedIds.includes(blog.id);
          const currentLikes = blog.likesCount + (isLiked ? 1 : 0);

          return (
            <div
              key={blog.id}
              onClick={() => {
                if (blog.type === 'video_blog') {
                  setActiveVideoModal(blog);
                } else {
                  setActiveBlogModal(blog);
                }
              }}
              className="liquid-glass border border-white/80 rounded-3xl overflow-hidden text-slate-900 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group cursor-pointer hover:border-blue-300"
            >
              {/* Media Header Container */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Top Badge: Category & Video Indicator */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black px-2.5 py-1 rounded-full shadow-xs border border-white">
                    {blog.category}
                  </span>
                  {blog.type === 'video_blog' && (
                    <span className="bg-rose-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1">
                      <Video className="w-3 h-3" />
                      VIDEO BLOG
                    </span>
                  )}
                </div>

                {/* Top Right Action: Bookmark */}
                <button
                  onClick={(e) => toggleBookmark(blog.id, e)}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
                    isBookmarked
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'bg-black/40 text-white hover:bg-black/60'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-slate-950' : ''}`} />
                </button>

                {/* Video Play Overlay Indicator if Video Blog */}
                {blog.type === 'video_blog' && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </div>
                  </div>
                )}

                {/* Bottom Overlay Info (Read Time & Date) */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white/90 font-bold">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-300" />
                    {blog.readTimeMinutes} min {blog.type === 'video_blog' ? 'watch' : 'read'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3 text-sky-300" />
                    {(blog.viewsCount / 1000).toFixed(1)}k views
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-extrabold text-base text-slate-900 leading-snug group-hover:text-blue-950 transition-colors">
                    {blog.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                    {blog.summary}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {blog.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200/60"
                    >
                      #{tag}
                    </span>
                  ))}
                  {blog.tags.length > 3 && (
                    <span className="text-[10px] font-bold text-slate-500">
                      +{blog.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Footer: Author info & Read/Watch Button */}
                <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between gap-2 text-xs">
                  {/* Author Avatar & Name */}
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={blog.author.avatar}
                      alt={blog.author.name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                    <div className="truncate">
                      <div className="font-extrabold text-[11px] text-slate-900 truncate">
                        {blog.author.name}
                      </div>
                      <div className="text-[9px] text-slate-500 truncate font-medium">
                        {blog.author.role}
                      </div>
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => toggleLike(blog.id, e)}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-colors ${
                        isLiked
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <ThumbsUp className={`w-3 h-3 ${isLiked ? 'fill-rose-600' : ''}`} />
                      <span>{currentLikes}</span>
                    </button>

                    <span className="text-blue-950 font-extrabold text-xs flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      {blog.type === 'video_blog' ? 'Watch' : 'Read'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredBlogs.length === 0 && (
        <div className="liquid-glass border border-white/80 rounded-3xl p-10 text-center text-slate-600 space-y-3">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="font-extrabold text-sm text-slate-900">No career blogs found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try searching for a different keyword or select "All" from the category filter.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="text-xs font-bold bg-blue-950 text-white px-4 py-2 rounded-xl"
          >
            View All Career Blogs
          </button>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 📖 ARTICLE READER MODAL                                              */}
      {/* ==================================================================== */}
      {activeBlogModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative animate-scale-up">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-5 sm:p-6 relative">
              <button
                onClick={closeModals}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2 pr-8">
                <div className="flex items-center gap-2">
                  <span className="bg-blue-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full">
                    {activeBlogModal.category}
                  </span>
                  <span className="text-slate-300 text-xs flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    {activeBlogModal.readTimeMinutes} min read • Published {activeBlogModal.publishedDate}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-black text-white leading-snug">
                  {activeBlogModal.title}
                </h2>

                {/* Author Credentials */}
                <div className="flex items-center gap-3 pt-2">
                  <img
                    src={activeBlogModal.author.avatar}
                    alt={activeBlogModal.author.name}
                    className="w-9 h-9 rounded-full object-cover border border-white/40"
                  />
                  <div>
                    <div className="text-xs font-black text-white">
                      {activeBlogModal.author.name}
                    </div>
                    <div className="text-[10px] text-slate-300 font-medium">
                      {activeBlogModal.author.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Utility Bar (Text-to-Speech + Share + Copy Takeaways) */}
            <div className="bg-slate-50 border-b border-slate-200 px-5 py-2.5 flex items-center justify-between gap-3 text-xs font-bold text-slate-700">
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    handleTextToSpeech(
                      `${activeBlogModal.title}. Summary: ${activeBlogModal.summary}. Key Takeaways: ${activeBlogModal.keyTakeaways.join('. ')}`
                    )
                  }
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                    isSpeaking
                      ? 'bg-blue-950 text-amber-300 border-blue-950 animate-pulse'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-amber-400" />
                      <span>Stop Audio</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-blue-950" />
                      <span>Listen to Audio Summary</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleShare(activeBlogModal)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Modal Scrollable Article Body */}
            <div className="p-5 sm:p-7 overflow-y-auto space-y-6 flex-1 text-slate-800 text-sm leading-relaxed">
              {/* Cover Banner Image */}
              <div className="rounded-2xl overflow-hidden max-h-60 w-full shadow-sm border border-slate-200">
                <img
                  src={activeBlogModal.coverImage}
                  alt={activeBlogModal.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Key Takeaways Card */}
              <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-4 sm:p-5 space-y-2">
                <h4 className="font-black text-xs text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500" />
                  Executive Summary & Actionable Key Takeaways
                </h4>
                <ul className="space-y-2 text-xs text-amber-950 font-medium">
                  {activeBlogModal.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Structured Article Text */}
              <div className="space-y-4 whitespace-pre-line font-normal text-slate-800">
                {activeBlogModal.content}
              </div>

              {/* Tags Cloud */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-500 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" /> Tags:
                </span>
                {activeBlogModal.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-md text-xs border border-slate-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 border-t border-slate-200 p-4 px-6 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">
                Careermid Official Career Guidance Publication
              </span>
              <button
                onClick={closeModals}
                className="bg-blue-950 hover:bg-slate-900 text-white font-extrabold text-xs px-5 py-2 rounded-xl transition-all cursor-pointer shadow-sm"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 🎥 VIDEO BLOG PLAYER MODAL                                           */}
      {/* ==================================================================== */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-slate-900 text-white border border-slate-800 rounded-3xl max-w-4xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden relative animate-scale-up">
            {/* Modal Top Bar */}
            <div className="p-4 sm:p-5 flex items-center justify-between border-b border-slate-800 bg-slate-950">
              <div className="flex items-center gap-2 pr-6">
                <Video className="w-5 h-5 text-rose-500 shrink-0" />
                <h3 className="font-black text-sm sm:text-base text-white truncate">
                  {activeVideoModal.title}
                </h3>
              </div>
              <button
                onClick={closeModals}
                className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-all cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Embedded Responsive Video Player */}
            <div className="relative w-full aspect-video bg-black">
              {activeVideoModal.youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideoModal.youtubeId}?autoplay=1`}
                  title={activeVideoModal.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                  Video stream loading...
                </div>
              )}
            </div>

            {/* Video Details & Transcript Body */}
            <div className="p-5 sm:p-6 space-y-4 overflow-y-auto max-h-60 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={activeVideoModal.author.avatar}
                    alt={activeVideoModal.author.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-700"
                  />
                  <div>
                    <div className="font-black text-white text-xs">
                      {activeVideoModal.author.name}
                    </div>
                    <div className="text-[10px] text-slate-400 font-medium">
                      {activeVideoModal.author.role}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-400 font-bold">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    {activeVideoModal.readTimeMinutes} Mins
                  </span>
                  <span>•</span>
                  <span>{activeVideoModal.viewsCount.toLocaleString()} views</span>
                </div>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 space-y-2">
                <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider block">
                  Key Topics & Strategy Points
                </span>
                <ul className="space-y-1.5 text-slate-200">
                  {activeVideoModal.keyTakeaways.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Bottom Bar */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => handleShare(activeVideoModal)}
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Video Blog</span>
              </button>

              <button
                onClick={closeModals}
                className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs px-5 py-2 rounded-xl transition-all cursor-pointer"
              >
                Close Video Player
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
