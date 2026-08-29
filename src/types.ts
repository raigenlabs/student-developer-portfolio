export interface PersonalInfo {
  name: string;
  role: string;
  secondaryRole: string;
  location: string;
  pronouns: string;
  email: string;
  bio: string;
  shortBio: string;
  positioningStatement: string;
  longerIntroduction: string;
  currentStatus: string;
  currentFocus: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  xUrl: string;
  instagramUrl: string;
  nowPlaying: {
    song: string;
    artist: string;
    isPlaying: boolean;
  };
}

export interface SongTrack {
  id: string;
  song: string;
  artist: string;
  periodName: string;
  startHour: number;
  endHour: number;
}

export interface TechItem {
  name: string;
  category: 'language' | 'frontend' | 'backend' | 'tool' | 'ai';
  color?: string;
  iconType: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  year: string;
  status: 'LIVE' | 'IN DEVELOPMENT' | 'EXPERIMENTAL' | 'COMPLETED';
  role: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  previewTheme: 'dark' | 'light' | 'gradient';
  mockupType: 'qr' | 'ai' | 'dashboard' | 'civicsense' | 'portfolio';
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  type: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  isCurrent: boolean;
  url?: string;
}

export interface Achievement {
  id: string;
  number: string;
  title: string;
  organization: string;
  duration: string;
  year?: string;
  result?: string;
  shortDescription?: string;
  description?: string;
  institution?: string;
  teamId?: string;
  expandedContent: string;
  url?: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  status: string;
  focus: string[];
}

export interface SkillsCategory {
  title: string;
  skills: string[];
}

export interface LeetCodeData {
  username: string;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  globalRank: string;
  acceptanceRate: string;
  contestRating?: string;
}

export interface GitHubData {
  username: string;
  repositories: number;
  followers: number;
  following: number;
  contributions: number;
  pullRequests: number;
  issuesClosed: number;
  recentActivity: Array<{
    type: 'push' | 'pr_open' | 'pr_merge' | 'repo_create' | 'issue' | 'release';
    repo: string;
    detail: string;
    timeAgo: string;
  }>;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  url?: string;
}
