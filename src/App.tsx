import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SidebarMenu } from './components/SidebarMenu';
import { TrendingTicker } from './components/TrendingTicker';
import { NewsSidebar } from './components/NewsSidebar';
import { JobsView } from './components/JobsView';
import { ResultsView } from './components/ResultsView';
import { DeadlinesView } from './components/DeadlinesView';
import { AdmitCardsView } from './components/AdmitCardsView';
import { CollegesView } from './components/CollegesView';
import { CareerRoadmapsView } from './components/CareerRoadmapsView';
import { VideosView } from './components/VideosView';
import { StudyMaterialView } from './components/StudyMaterialView';
import { W3CoursesView } from './components/W3CoursesView';
import { ResumeBuilderView } from './components/ResumeBuilderView';
import { CompetitiveExamsView } from './components/CompetitiveExamsView';
import { CareerBlogsView } from './components/CareerBlogsView';
import { AdSenseUnit } from './components/AdSenseUnit';
import { AICareerAdvisorModal } from './components/AICareerAdvisorModal';
import { FloatingAIChatBox } from './components/FloatingAIChatBox';
import { ApplicationPortalModal, PortalModalItem } from './components/ApplicationPortalModal';

import {
  INITIAL_JOBS,
  INITIAL_RESULTS,
  INITIAL_DEADLINES,
  INITIAL_ADMIT_CARDS,
  INITIAL_INSTITUTIONS,
  INITIAL_ROADMAPS,
  INITIAL_NEWS,
  INITIAL_VIDEOS,
  INITIAL_STUDY_MATERIALS,
  getFreshJobsList,
  getFreshResultsList
} from './data/mockData';

import { INITIAL_COMPETITIVE_EXAMS } from './data/blogAndExamData';

import { DeadlineAlert, Job } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('jobs');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Datasets
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [results, setResults] = useState(INITIAL_RESULTS);
  const [deadlines, setDeadlines] = useState<DeadlineAlert[]>(INITIAL_DEADLINES);
  const [admitCards, setAdmitCards] = useState(INITIAL_ADMIT_CARDS);
  const [institutions, setInstitutions] = useState(INITIAL_INSTITUTIONS);
  const [roadmaps, setRoadmaps] = useState(INITIAL_ROADMAPS);
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [studyMaterials, setStudyMaterials] = useState(INITIAL_STUDY_MATERIALS);
  const [newsList, setNewsList] = useState(INITIAL_NEWS);

  // AI Advisor Modal & Floating Chat Toggle
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState<boolean>(false);
  const [isFloatingChatOpen, setIsFloatingChatOpen] = useState<boolean>(false);

  // Official Application & Portal Modal State
  const [portalModalItem, setPortalModalItem] = useState<PortalModalItem | null>(null);

  // Calculate Subscribed Alerts Count
  const subscribedAlertsCount = deadlines.filter((d) => d.subscribed).length;

  // Toggle Deadline Notification Subscription
  const handleToggleSubscription = (id: string) => {
    setDeadlines((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, subscribed: !item.subscribed } : item
      )
    );
  };

  // Add Custom User Exam Deadline
  const handleAddCustomDeadline = (newDeadline: DeadlineAlert) => {
    setDeadlines((prev) => [newDeadline, ...prev]);
  };

  return (
    <div className="min-h-screen liquid-canvas text-slate-900 font-sans flex flex-col selection:bg-blue-950 selection:text-white relative">
      {/* Top Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        globalSearchQuery={globalSearchQuery}
        setGlobalSearchQuery={setGlobalSearchQuery}
        subscribedAlertsCount={subscribedAlertsCount}
        onOpenAiAdvisor={() => setIsFloatingChatOpen(true)}
        onToggleMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Breaking Trending News Ticker */}
      <TrendingTicker
        onSelectTrending={(item) => {
          setActiveTab(item.targetTab);
          setPortalModalItem(item.portalItem);
        }}
        onViewAllClick={() => setActiveTab('jobs')}
      />

      {/* Top Banner Leaderboard AdSense Slot */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 pt-2 pb-0 w-full">
        <AdSenseUnit slot="7289011223" format="horizontal" label="Google AdSense Banner • Top Educational Deals" />
      </div>

      {/* ==================================================================== */}
      {/* 🌟 MAIN APP LAYOUT: LEFT NAVIGATION MENU + MAIN WORKSPACE CANVAS     */}
      {/* ==================================================================== */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 py-4 flex gap-5 items-start">
        {/* 1. Left Sidebar Navigation Menu */}
        <SidebarMenu
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          subscribedAlertsCount={subscribedAlertsCount}
          onOpenAiAdvisor={() => setIsFloatingChatOpen(true)}
          isMobileOpen={isMobileMenuOpen}
          setIsMobileOpen={setIsMobileMenuOpen}
        />

        {/* 2. Main Content Center Stage & News Sidebar */}
        <main className="flex-1 min-w-0">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Primary Content View: 8 or 12 Columns based on view */}
            <div className={
              activeTab === 'w3-courses' ||
              activeTab === 'resume-builder' ||
              activeTab === 'competitive-exams' ||
              activeTab === 'career-blogs' ||
              activeTab === 'roadmaps' ||
              activeTab === 'study-material' ||
              activeTab === 'colleges' ||
              activeTab === 'videos'
                ? 'xl:col-span-12'
                : 'xl:col-span-8'
            }>
              {activeTab === 'jobs' && (
                <JobsView
                  jobs={jobs}
                  globalSearchQuery={globalSearchQuery}
                  onOpenPortalModal={(item) => setPortalModalItem(item)}
                  onRefreshJobs={() => setJobs(getFreshJobsList())}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === 'competitive-exams' && (
                <CompetitiveExamsView exams={INITIAL_COMPETITIVE_EXAMS} />
              )}

              {activeTab === 'career-blogs' && (
                <CareerBlogsView onNavigateToTab={(tab) => setActiveTab(tab)} />
              )}

              {activeTab === 'w3-courses' && (
                <W3CoursesView globalSearchQuery={globalSearchQuery} />
              )}

              {activeTab === 'resume-builder' && (
                <ResumeBuilderView globalSearchQuery={globalSearchQuery} />
              )}

              {activeTab === 'results' && (
                <ResultsView
                  results={results}
                  globalSearchQuery={globalSearchQuery}
                  onOpenPortalModal={(item) => setPortalModalItem(item)}
                  onRefreshResults={() => setResults(getFreshResultsList())}
                />
              )}

              {activeTab === 'deadlines' && (
                <DeadlinesView
                  deadlines={deadlines}
                  onToggleSubscription={handleToggleSubscription}
                  onAddCustomDeadline={handleAddCustomDeadline}
                  onOpenPortalModal={(item) => setPortalModalItem(item)}
                />
              )}

              {activeTab === 'admit-cards' && (
                <AdmitCardsView
                  admitCards={admitCards}
                  globalSearchQuery={globalSearchQuery}
                  onOpenPortalModal={(item) => setPortalModalItem(item)}
                />
              )}

              {activeTab === 'study-material' && (
                <StudyMaterialView
                  materials={studyMaterials}
                  globalSearchQuery={globalSearchQuery}
                />
              )}

              {activeTab === 'colleges' && (
                <CollegesView
                  institutions={institutions}
                  globalSearchQuery={globalSearchQuery}
                  onOpenPortalModal={(item) => setPortalModalItem(item)}
                />
              )}

              {activeTab === 'roadmaps' && (
                <CareerRoadmapsView roadmaps={roadmaps} />
              )}

              {activeTab === 'videos' && (
                <VideosView
                  videos={videos}
                  globalSearchQuery={globalSearchQuery}
                />
              )}
            </div>

            {/* Right News & Recruitment Trends Sidebar (Shown on 8-col tabs) */}
            {['jobs', 'results', 'deadlines', 'admit-cards'].includes(activeTab) && (
              <div className="xl:col-span-4 space-y-4">
                <NewsSidebar
                  newsList={newsList}
                  onSelectNews={(news) => {
                    setPortalModalItem({
                      title: news.title,
                      organization: news.source,
                      type: 'Official Notification',
                      applyUrl: 'https://ssc.gov.in',
                      officialWebsiteUrl: 'https://ssc.gov.in',
                      details: {
                        qualification: 'Relevant Eligibility Criteria Applicable',
                        salary: 'Central / State Govt & Corporate Scale',
                        lastDate: 'Active Recruitment Cycle 2026'
                      }
                    });
                  }}
                  onSelectTag={(query) => {
                    setGlobalSearchQuery(query);
                    setActiveTab('jobs');
                  }}
                />
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="liquid-glass text-slate-700 text-xs py-8 px-4 mt-12 border-t border-white/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-black text-slate-900">
                Careermid<span className="text-blue-950">.com</span>
              </span>
              <span className="bg-blue-950 text-amber-300 text-[10px] font-black px-2 py-0.5 rounded-full">
                2026 EDITION
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1 font-medium">
              India's premier portal for Government & Private job recruitment notifications, W3 Schools academy, exam schedules, admit cards, and AI career guidance.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-[11px] text-slate-600 font-semibold">
            <button onClick={() => setActiveTab('jobs')} className="hover:text-blue-950 transition-colors">Govt Jobs</button>
            <button onClick={() => setActiveTab('w3-courses')} className="hover:text-blue-950 transition-colors">W3 Academy</button>
            <button onClick={() => setActiveTab('results')} className="hover:text-blue-950 transition-colors">Exam Results</button>
            <button onClick={() => setActiveTab('deadlines')} className="hover:text-blue-950 transition-colors">Deadlines</button>
            <button onClick={() => setActiveTab('study-material')} className="hover:text-blue-950 transition-colors">Free Study Material</button>
            <button onClick={() => setActiveTab('colleges')} className="hover:text-blue-950 transition-colors">Colleges & Fees</button>
            <button onClick={() => setActiveTab('roadmaps')} className="hover:text-blue-950 transition-colors">AI Roadmaps</button>
            <button onClick={() => setActiveTab('videos')} className="hover:text-blue-950 transition-colors">Free Video Courses</button>
          </div>

          <div className="text-[11px] text-slate-400 text-center md:text-right font-medium">
            © 2026 Careermid.com. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* AI Career Advisor Floating Modal */}
      <AICareerAdvisorModal
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
      />

      {/* Official Application & Portal Gateway Modal */}
      <ApplicationPortalModal
        item={portalModalItem}
        onClose={() => setPortalModalItem(null)}
      />

      {/* Floating AI Chat Support Widget at Bottom-Right */}
      <FloatingAIChatBox
        isOpen={isFloatingChatOpen}
        onToggle={() => setIsFloatingChatOpen((prev) => !prev)}
        onClose={() => setIsFloatingChatOpen(false)}
      />
    </div>
  );
}
