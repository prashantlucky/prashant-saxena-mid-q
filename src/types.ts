export type JobSector = 'Govt Central' | 'Govt State' | 'Bank & Finance' | 'Railways' | 'Defence' | 'IT & Tech' | 'Corporate' | 'Healthcare';

export type JobStatus = 'Active' | 'Closing Soon' | 'Upcoming' | 'Expired';

export interface Job {
  id: string;
  title: string;
  organization: string;
  logoUrl?: string;
  sector: JobSector;
  category: 'Govt' | 'Private';
  location: string;
  state: string;
  vacancies: number;
  salaryMonthly: string;
  salaryMinLpa: number;
  salaryMaxLpa: number;
  qualification: string;
  experience: 'Fresher' | '1-3 Years' | '3-5 Years' | '5+ Years';
  postedDate: string;
  lastDateToApply: string;
  status: JobStatus;
  officialNotificationUrl: string;
  applyDirectUrl: string;
  studyMaterialUrl?: string;
  selectionProcess: string[];
  description: string;
  featured?: boolean;
}

export interface ExamResult {
  id: string;
  organization: string;
  examName: string;
  category: 'Govt Exam' | 'Entrance Test' | 'Bank/Insurance' | 'University';
  resultDate: string;
  status: 'Declared' | 'Answer Key Released' | 'Cutoff Out' | 'Awaited';
  cutoffGeneral: string;
  cutoffObc: string;
  cutoffScSt: string;
  directResultUrl: string;
  answerKeyPdfUrl?: string;
  meritListUrl?: string;
  totalCandidates?: string;
}

export interface DeadlineAlert {
  id: string;
  title: string;
  organization: string;
  type: 'Application Deadline' | 'Exam Date' | 'Admit Card Release' | 'Result Date';
  date: string;
  daysRemaining: number;
  urgent: boolean;
  category: string;
  actionUrl: string;
  subscribed?: boolean;
}

export interface AdmitCard {
  id: string;
  examName: string;
  organization: string;
  releaseDate: string;
  examStartDates: string;
  downloadUrl: string;
  hallTicketGuideUrl: string;
  syllabusPdfUrl: string;
  previousPapersUrl: string;
  status: 'Available Now' | 'Releasing Today' | 'Expected Soon';
}

export interface CollegeCourse {
  name: string;
  degree: string;
  durationYears: number;
  annualFeeInr: number;
  seats: number;
}

export interface Institution {
  id: string;
  name: string;
  code: string;
  category: 'Engineering' | 'Medical' | 'Management (MBA)' | 'Arts & Science' | 'Law' | 'Central University';
  type: 'Public / Govt' | 'Private' | 'Deemed';
  location: string;
  state: string;
  rating: number; // 0 to 5
  totalReviews: number;
  naacGrade: string;
  nirfRank: number;
  estYear: number;
  coursesAvailable: CollegeCourse[];
  minFeeLpa: number;
  maxFeeLpa: number;
  highestPlacementLpa: number;
  avgPlacementLpa: number;
  topRecruiters: string[];
  campusArea: string;
  hostelAvailable: boolean;
  websiteUrl: string;
  overview: string;
}

export interface CareerRoadmapStage {
  stepNumber: number;
  title: string;
  duration: string;
  description: string;
  keySkills: string[];
  topExamsOrTools: string[];
}

export interface CareerRoadmap {
  id: string;
  title: string;
  category: 'Civil Services' | 'Software Engineering' | 'Banking & Finance' | 'Defence & Armed Forces' | 'Data & AI' | 'Medical & Healthcare';
  averageSalary: string;
  demandTrend: 'Very High' | 'High' | 'Growing';
  overview: string;
  prerequisites: string;
  stages: CareerRoadmapStage[];
}

export interface CareerNews {
  id: string;
  title: string;
  category: 'Govt Job Policy' | 'Exam Update' | 'Private Hiring' | 'Education';
  publishedTime: string;
  source: string;
  summary: string;
  views: number;
  readTime: string;
  trendingTag: string;
}

export interface JobFilterState {
  searchQuery: string;
  sector: string;
  category: 'All' | 'Govt' | 'Private';
  location: string;
  qualification: string;
  minSalaryLpa: number;
  maxSalaryLpa: number;
  status: string;
  freshness: 'All' | '7' | '15' | '30' | '60';
}

export type VideoCategory =
  | 'Technology Courses'
  | 'Educational Courses'
  | 'Govt Exam Prep'
  | 'Interview & Soft Skills'
  | 'Live Events & Webinars'
  | 'Career Guidance';

export interface YouTubeVideo {
  id: string;
  title: string;
  youtubeId: string;
  channelName: string;
  category: VideoCategory;
  duration: string;
  viewsCount: string;
  publishedDate: string;
  isLive?: boolean;
  isUpcoming?: boolean;
  scheduledTime?: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  instructor: string;
  description: string;
  tags: string[];
  playlistUrl?: string;
  freeCertificateAvailable?: boolean;
  likeCount?: string;
}

export type StudyMaterialType =
  | 'Notes & E-Books'
  | 'Previous Year Papers'
  | 'Formula Cheat Sheets'
  | 'Current Affairs Capsule'
  | 'Mock Practice Sets';

export interface StudyMaterial {
  id: string;
  title: string;
  category: 'Govt Exam' | 'Software & Tech' | 'Banking' | 'UPSC & Civil Services' | 'General Aptitude' | 'Engineering & Entrance';
  materialType: StudyMaterialType;
  examName: string;
  fileSize: string;
  format: 'PDF' | 'Interactive Quiz' | 'Zip Package';
  authorOrSource: string;
  downloadCount: number;
  rating: number;
  pagesCount?: number;
  publishedYear: string;
  description: string;
  keyTopics: string[];
  downloadUrl?: string;
  freeAccess: boolean;
}

export interface ResumeExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface ResumeEducation {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string;
  scoreOrGpa: string;
  details?: string;
}

export interface ResumeProject {
  id: string;
  title: string;
  subtitle?: string;
  liveUrl?: string;
  githubUrl?: string;
  date?: string;
  bullets: string[];
}

export interface ResumeCertification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface ResumeSkillCategory {
  category: string;
  skills: string[];
}

export interface ResumeData {
  personalInfo: {
    fullName: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    website?: string;
    linkedin?: string;
    github?: string;
    summary: string;
  };
  experiences: ResumeExperience[];
  education: ResumeEducation[];
  skills: ResumeSkillCategory[];
  projects: ResumeProject[];
  certifications: ResumeCertification[];
  achievements: string[];
  languages: string[];
}

export type ResumeTemplateId =
  | 'modern-tech'
  | 'ats-classic'
  | 'executive-corporate'
  | 'minimalist-nordic'
  | 'govt-academic'
  | 'compact-onepage';

export interface CareerBlog {
  id: string;
  title: string;
  slug: string;
  type: 'article' | 'video_blog';
  category:
    | 'Govt Exam Strategy'
    | 'Tech & Coding'
    | 'Career Guidance'
    | 'Salary & Growth'
    | 'Interview & Soft Skills'
    | 'College Admissions';
  coverImage: string;
  videoUrl?: string;
  youtubeId?: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedDate: string;
  readTimeMinutes: number;
  summary: string;
  content: string;
  keyTakeaways: string[];
  tags: string[];
  likesCount: number;
  viewsCount: number;
  featured?: boolean;
}

export interface CompetitiveExam {
  id: string;
  name: string;
  shortName: string;
  conductingBody: string;
  subjectStream:
    | 'Civil Services'
    | 'Engineering'
    | 'Medical'
    | 'Banking & Finance'
    | 'Staff Selection (SSC)'
    | 'Railways (RRB)'
    | 'Law & Judiciary'
    | 'Management (MBA)'
    | 'Teaching & Research'
    | 'Defence & Armed Forces'
    | 'Commerce & Professional'
    | 'All Subjects / General';
  eligibility: {
    qualification: string;
    minAge: number;
    maxAge: number;
    ageRelaxation?: string;
    minPercentage?: string;
  };
  importantDates: {
    notificationDate: string;
    applicationStart: string;
    applicationEnd: string;
    admitCardDate: string;
    examDate: string;
    resultDate?: string;
  };
  examPattern: {
    mode: 'Computer Based Test (CBT)' | 'Offline Pen-Paper' | 'Hybrid / Multi-Tier';
    stages: string[];
    totalDurationMinutes: number;
    totalMarks: number;
    totalQuestions: number;
    negativeMarking: string;
    sections: { name: string; questions: number; marks: number; duration?: string }[];
  };
  syllabusTopics: { subject: string; weightage: string; topics: string[] }[];
  preparationTips: string[];
  officialWebsite: string;
  notificationPdfUrl?: string;
  previousPapersUrl?: string;
  status: 'Registration Open' | 'Upcoming' | 'Admit Card Released' | 'Exam Ongoing' | 'Result Announced';
  totalApplicantsEstimate: string;
  recommendedRole: string;
  vacanciesEstimate?: string;
}
