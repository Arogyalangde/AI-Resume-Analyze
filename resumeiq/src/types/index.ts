export type PageView = 'landing' | 'upload' | 'dashboard' | 'roadmap' | 'recruiter';

export interface ResumeSection {
  name: string;
  score: number;
  feedback: string;
  items: string[];
}

export interface Keyword {
  term: string;
  frequency: number;
  importance: 'critical' | 'high' | 'medium' | 'low';
  found: boolean;
}

export interface Skill {
  name: string;
  level: number;
  category: 'technical' | 'soft' | 'domain';
  trending: boolean;
}

export interface ATSTrendPoint {
  month: string;
  score: number;
  industry: number;
}

export interface SectionBreakdown {
  section: string;
  score: number;
  weight: number;
  maxScore: number;
}

export interface JobMatch {
  jobTitle: string;
  company: string;
  matchScore: number;
  location: string;
  salary: string;
  missingSkills: string[];
  strongMatches: string[];
  postedDate: string;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  description: string;
  timeframe: string;
  skills: string[];
  resources: RoadmapResource[];
  status: 'completed' | 'in-progress' | 'upcoming';
  priority: 'high' | 'medium' | 'low';
}

export interface RoadmapResource {
  title: string;
  type: 'course' | 'certification' | 'project' | 'book';
  provider: string;
  duration: string;
  free: boolean;
}

export interface RecruiterMetric {
  label: string;
  value: number | string;
  change: number;
  unit?: string;
}

export interface CandidatePool {
  stage: string;
  count: number;
  percentage: number;
  color: string;
}

export interface HiringTrend {
  week: string;
  applications: number;
  interviews: number;
  offers: number;
}

export interface AnalysisResult {
  atsScore: number;
  resumeScore: number;
  keywordMatch: number;
  sections: ResumeSection[];
  keywords: Keyword[];
  skills: Skill[];
  atsTrend: ATSTrendPoint[];
  sectionBreakdown: SectionBreakdown[];
  improvements: Improvement[];
  jobMatches: JobMatch[];
  healthStatus: 'excellent' | 'good' | 'needs-work' | 'critical';
}

export interface Improvement {
  id: string;
  category: 'content' | 'format' | 'keywords' | 'structure';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: number;
}
