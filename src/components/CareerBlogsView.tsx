import React, { useState, useEffect, useRef } from 'react';
import { CareerBlog } from '../types';
import { INITIAL_CAREER_BLOGS, generateInfiniteBlogs } from '../data/blogAndExamData';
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
  FileText,
  Infinity as InfinityIcon,
  Filter,
  Check,
  Award,
  Compass,
  MessageSquareQuote,
  Layers,
  ChevronRight,
  Send
} from 'lucide-react';

interface CareerBlogsViewProps {
  onNavigateToTab?: (tab: string) => void;
}

export const CareerBlogsView: React.FC<CareerBlogsViewProps> = ({
  onNavigateToTab
}) => {
  const [blogsList, setBlogsList] = useState<CareerBlog[]>(INITIAL_CAREER_BLOGS);
  const [page, setPage] = useState<number>(1);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState<boolean>(false);

  const [activeBlogModal, setActiveBlogModal] = useState<CareerBlog | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState<CareerBlog | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [copiedToast, setCopiedToast] = useState<boolean>(false);

  // Community discussion / feedback state inside article
  const [articleComments, setArticleComments] = useState<{ [blogId: string]: Array<{ name: string; text: string; date: string }> }>({
    'blog-1': [
      { name: 'Siddharth Roy', text: 'The 4-stage timetable is genuinely helpful. Specially the CSAT accuracy drills tip.', date: 'Yesterday' },
      { name: 'Megha Sharma', text: 'Are Spectrum 2026 edition changes significant for Mains GS1?', date: '2 days ago' }
    ]
  });
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');

  const categories = [
    'All',
    '🎥 Video Vlogs',
    'Govt Exam Strategy',
    'Tech & Coding',
    'Salary & Growth',
    'Interview & Soft Skills'
  ];

  // Infinite Scroll Intersection Observer
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const handleLoadMore = () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);

    setTimeout(() => {
      const nextBlogs = generateInfiniteBlogs(page, 6);
      setBlogsList((prev) => [...prev, ...nextBlogs]);
      setPage((prev) => prev + 1);
      setIsLoadingMore(false);
    }, 450);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore && hasMore) {
          handleLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [page, isLoadingMore, hasMore]);

  const filteredBlogs = blogsList.filter((b) => {
    if (showBookmarkedOnly && !bookmarkedIds.includes(b.id)) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        b.title.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q)) ||
        b.author.name.toLowerCase().includes(q);
      if (!match) return false;
    }

    if (selectedTag) {
      if (!b.tags.includes(selectedTag)) return false;
    }

    if (selectedCategory === '🎥 Video Vlogs') {
      return b.type === 'video_blog';
    }

    if (selectedCategory !== 'All' && b.category !== selectedCategory) {
      return false;
    }

    return true;
  });

  const featuredBlog = blogsList.find((b) => b.featured) || blogsList[0];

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
    if (navigator.clipboard) {
      navigator.clipboard.writeText(
        `Check out this career guide on Careermid: "${blog.title}"`
      );
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 3000);
    }
  };

  const handleTextToSpeech = (text: string) => {
    if (!window.speechSynthesis) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const cleanText = text.replace(/#|\*|-/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleAddComment = (blogId: string) => {
    if (!newCommentText.trim()) return;
    const author = newCommentName.trim() || 'Aspirant';
    setArticleComments((prev) => ({
      ...prev,
      [blogId]: [
        ...(prev[blogId] || []),
        { name: author, text: newCommentText.trim(), date: 'Just now' }
      ]
    }));
    setNewCommentText('');
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {copiedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-950 text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Article link copied to clipboard!</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="liquid-glass-dark rounded-3xl p-6 sm:p-7 text-white relative overflow-hidden border border-white/20 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2 text-amber-300 font-extrabold text-xs uppercase tracking-wider">
              <Award className="w-4 h-4 text-amber-300" />
              Careermid Editorial • Infinite Career Guides & Video Vlogs
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Career Blogs, Topper Blueprints & Video Vlogs
            </h1>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
              Explore in-depth exam preparation strategies, FAANG & tech system design masterclasses, salary growth breakdowns, and ATS secrets curated by IAS officers, senior architects, and recruitment leaders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
              className={`text-xs font-black px-4 py-2.5 rounded-2xl border transition-all flex items-center gap-2 cursor-pointer ${
                showBookmarkedOnly
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md'
                  : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${showBookmarkedOnly ? 'fill-slate-950' : ''}`} />
              <span>Saved ({bookmarkedIds.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Featured Editor's Choice Hero Card */}
      {featuredBlog && !searchQuery && selectedCategory === 'All' && !showBookmarkedOnly && (
        <div className="liquid-glass rounded-3xl p-6 sm:p-7 border border-white/80 shadow-lg relative overflow-hidden group">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            <div className="w-full lg:w-5/12 relative aspect-video sm:aspect-16/10 rounded-2xl overflow-hidden shadow-md">
              <img
                src={featuredBlog.coverImage}
                alt={featuredBlog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-blue-950/90 backdrop-blur-md text-amber-300 text-[10px] font-black px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5 shadow-md">
                <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                <span>EDITOR'S CHOICE</span>
              </div>

              {featuredBlog.type === 'video_blog' && (
                <button
                  onClick={() => setActiveVideoModal(featuredBlog)}
                  className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer"
                >
                  <Play className="w-6 h-6 fill-white ml-1" />
                </button>
              )}
            </div>

            <div className="w-full lg:w-7/12 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black px-3 py-1 rounded-full bg-blue-50 text-blue-950 border border-blue-200 uppercase">
                  {featuredBlog.category}
                </span>
                <span className="text-slate-400 font-bold text-xs flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredBlog.readTimeMinutes} min read
                </span>
                <span className="text-slate-400 font-bold text-xs flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {featuredBlog.publishedDate}
                </span>
              </div>

              <h2
                onClick={() => setActiveBlogModal(featuredBlog)}
                className="text-xl sm:text-2xl font-black text-slate-900 leading-snug hover:text-blue-900 cursor-pointer transition-colors"
              >
                {featuredBlog.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 font-medium">
                {featuredBlog.summary}
              </p>

              {/* Author and Action */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200/80">
                <div className="flex items-center gap-3">
                  <img
                    src={featuredBlog.author.avatar}
                    alt={featuredBlog.author.name}
                    className="w-10 h-10 rounded-full object-cover border border-white shadow-xs"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="text-xs font-black text-slate-900">{featuredBlog.author.name}</div>
                    <div className="text-[11px] text-slate-500 font-medium">{featuredBlog.author.role}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveBlogModal(featuredBlog)}
                    className="bg-blue-950 hover:bg-slate-900 active:scale-95 text-white font-black text-xs px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search & Category Filter Controls */}
      <div className="liquid-glass rounded-3xl p-4 sm:p-5 border border-white/80 shadow-md space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by exam, technology, salary, or author..."
              className="w-full bg-white text-slate-900 text-xs font-bold pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-950/20 shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Counter Info */}
          <div className="flex items-center gap-2 self-start md:self-auto text-xs font-black text-slate-600">
            <span className="bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs flex items-center gap-1.5">
              <InfinityIcon className="w-3.5 h-3.5 text-blue-950" />
              <span>{filteredBlogs.length} Articles Loaded</span>
            </span>
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="bg-blue-50 text-blue-950 text-xs font-black px-3 py-1.5 rounded-xl border border-blue-200 flex items-center gap-1.5 hover:bg-blue-100"
              >
                <span>Tag: {selectedTag}</span>
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setSelectedTag(null);
              }}
              className={`text-xs font-black px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-950 text-white shadow-md'
                  : 'bg-white/80 text-slate-700 hover:text-blue-950 hover:bg-white border border-slate-200/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid (Infinite Feed) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBlogs.map((blog) => {
          const isLiked = likedIds.includes(blog.id);
          const isBookmarked = bookmarkedIds.includes(blog.id);

          return (
            <div
              key={blog.id}
              onClick={() => setActiveBlogModal(blog)}
              className="liquid-glass rounded-3xl p-5 border border-white/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div className="space-y-3.5">
                {/* Cover Image */}
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xs">
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />

                  <div className="absolute top-2.5 left-2.5 bg-blue-950/90 backdrop-blur-md text-white text-[9px] font-black px-2.5 py-0.5 rounded-full border border-white/20 uppercase">
                    {blog.category}
                  </div>

                  {blog.type === 'video_blog' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveVideoModal(blog);
                      }}
                      className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </button>
                  )}

                  {/* Bookmark Button */}
                  <button
                    onClick={(e) => toggleBookmark(blog.id, e)}
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md text-slate-700 hover:text-amber-500 flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
                  </button>
                </div>

                {/* Meta info */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {blog.readTimeMinutes} min read
                  </span>
                  <span>{blog.publishedDate}</span>
                </div>

                {/* Title */}
                <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug group-hover:text-blue-900 transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                {/* Summary */}
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-medium">
                  {blog.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {blog.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTag(tag);
                      }}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-950 transition-colors cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Author & Footer Stats */}
              <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={blog.author.avatar}
                    alt={blog.author.name}
                    className="w-7 h-7 rounded-full object-cover border border-white shadow-2xs"
                    referrerPolicy="no-referrer"
                  />
                  <div className="truncate max-w-[110px]">
                    <div className="text-xs font-black text-slate-900 truncate">{blog.author.name}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                  <button
                    onClick={(e) => toggleLike(blog.id, e)}
                    className={`flex items-center gap-1 transition-colors cursor-pointer ${
                      isLiked ? 'text-blue-900 font-black' : 'hover:text-blue-900'
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${isLiked ? 'fill-blue-900' : ''}`} />
                    <span>{blog.likesCount + (isLiked ? 1 : 0)}</span>
                  </button>

                  <button
                    onClick={(e) => handleShare(blog, e)}
                    className="hover:text-blue-900 transition-colors p-1 cursor-pointer"
                    title="Share Guide"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Infinite Scroll Trigger & Load More */}
      <div ref={loadMoreRef} className="py-6 flex flex-col items-center justify-center gap-3">
        {isLoadingMore ? (
          <div className="liquid-glass border border-white/80 px-6 py-3 rounded-2xl shadow-md flex items-center gap-2.5 text-xs font-black text-blue-950 animate-pulse">
            <InfinityIcon className="w-4 h-4 animate-spin text-amber-500" />
            <span>Loading More Career Insights & Guides...</span>
          </div>
        ) : (
          <button
            onClick={handleLoadMore}
            className="liquid-glass border border-white/80 hover:bg-white text-blue-950 text-xs font-black px-8 py-3.5 rounded-2xl shadow-md transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <InfinityIcon className="w-4 h-4 text-amber-500" />
            <span>Load More Articles (Infinite Insights)</span>
          </button>
        )}
        <p className="text-[11px] text-slate-400 font-medium">
          Showing {filteredBlogs.length} articles • Auto-generating endless preparation guides as you explore
        </p>
      </div>

      {/* ==================================================================== */}
      {/* 📖 FULL ARTICLE READER MODAL WITH AUDIO & COMMENTS                   */}
      {/* ==================================================================== */}
      {activeBlogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
          <div className="liquid-glass border border-white/90 rounded-3xl max-w-3xl w-full p-6 sm:p-8 text-slate-900 shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-950 border border-blue-200 uppercase">
                    {activeBlogModal.category}
                  </span>
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {activeBlogModal.readTimeMinutes} min read
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                  {activeBlogModal.title}
                </h2>
              </div>

              <button
                onClick={() => {
                  if (isSpeaking && window.speechSynthesis) {
                    window.speechSynthesis.cancel();
                    setIsSpeaking(false);
                  }
                  setActiveBlogModal(null);
                }}
                className="text-slate-400 hover:text-slate-900 p-2 rounded-2xl hover:bg-white/80 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Author bar + Audio Reader */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white/80 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3">
                <img
                  src={activeBlogModal.author.avatar}
                  alt={activeBlogModal.author.name}
                  className="w-10 h-10 rounded-full object-cover border border-white shadow-2xs"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="text-xs font-black text-slate-900">{activeBlogModal.author.name}</div>
                  <div className="text-[11px] text-slate-500 font-medium">{activeBlogModal.author.role}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleTextToSpeech(activeBlogModal.content)}
                  className={`text-xs font-black px-3.5 py-2 rounded-xl border flex items-center gap-2 transition-all cursor-pointer ${
                    isSpeaking
                      ? 'bg-rose-50 text-rose-700 border-rose-200 animate-pulse'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-4 h-4 text-rose-600" />
                      <span>Stop Audio</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-blue-900" />
                      <span>Listen to Audio</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleShare(activeBlogModal)}
                  className="bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 text-xs font-black px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Key Takeaways Box */}
            {activeBlogModal.keyTakeaways && activeBlogModal.keyTakeaways.length > 0 && (
              <div className="bg-amber-50/90 border border-amber-200/80 rounded-2xl p-4 sm:p-5 space-y-2">
                <div className="flex items-center gap-1.5 text-amber-900 font-black text-xs uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 fill-amber-500 text-amber-600" />
                  <span>Key Strategic Takeaways & Action Points</span>
                </div>
                <ul className="space-y-1.5 text-xs text-amber-950 font-semibold">
                  {activeBlogModal.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Main Content Markdown */}
            <div className="text-slate-800 text-xs sm:text-sm leading-relaxed space-y-4 whitespace-pre-line font-medium">
              {activeBlogModal.content}
            </div>

            {/* Tags */}
            <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-1.5">
              {activeBlogModal.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs font-bold px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 border border-slate-200"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Community Comments Section */}
            <div className="pt-4 border-t border-slate-200 space-y-4">
              <h3 className="text-xs font-black uppercase text-slate-900 flex items-center gap-2">
                <MessageSquareQuote className="w-4 h-4 text-blue-950" />
                <span>Discussion & Questions ({articleComments[activeBlogModal.id]?.length || 0})</span>
              </h3>

              {/* Add Comment Input */}
              <div className="bg-white/80 p-3 rounded-2xl border border-slate-200 space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Your Name (Optional)"
                    value={newCommentName}
                    onChange={(e) => setNewCommentName(e.target.value)}
                    className="text-xs bg-white px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-950 font-semibold"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ask a question or share your exam prep feedback..."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddComment(activeBlogModal.id)}
                    className="flex-1 text-xs bg-white px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-950 font-medium"
                  />
                  <button
                    onClick={() => handleAddComment(activeBlogModal.id)}
                    className="bg-blue-950 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <span>Post</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Comments List */}
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {(articleComments[activeBlogModal.id] || []).map((comm, cIdx) => (
                  <div key={cIdx} className="bg-white/60 p-3 rounded-xl border border-slate-200/70 text-xs space-y-0.5">
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>{comm.name}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{comm.date}</span>
                    </div>
                    <p className="text-slate-600 font-medium">{comm.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 🎥 EMBEDDED VIDEO BLOG MASTERCLASS PLAYER MODAL                      */}
      {/* ==================================================================== */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="liquid-glass-dark border border-white/20 rounded-3xl max-w-3xl w-full p-6 text-white shadow-2xl relative space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="bg-red-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Play className="w-3 h-3 fill-white" />
                  <span>VIDEO MASTERCLASS</span>
                </span>
                <span className="text-xs font-bold text-slate-300">{activeVideoModal.readTimeMinutes} Mins Masterclass</span>
              </div>

              <button
                onClick={() => setActiveVideoModal(null)}
                className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-lg font-black text-white">{activeVideoModal.title}</h3>

            {/* Embedded YouTube Iframe */}
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-black">
              {activeVideoModal.youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideoModal.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideoModal.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400 text-xs">
                  Video stream loading...
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <img
                  src={activeVideoModal.author.avatar}
                  alt={activeVideoModal.author.name}
                  className="w-8 h-8 rounded-full object-cover border border-white/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="text-xs font-black text-white">{activeVideoModal.author.name}</div>
                  <div className="text-[10px] text-slate-300">{activeVideoModal.author.role}</div>
                </div>
              </div>

              <a
                href={activeVideoModal.videoUrl || `https://youtube.com/watch?v=${activeVideoModal.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white text-xs font-black px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors border border-white/20"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
