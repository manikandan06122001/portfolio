export interface SkillItem {
  name: string;
  level?: number; // 1 to 100
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
  iconName: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  architecture: string;
  challenges: string;
  contribution: string;
  imageUrl: string;
  isFeatured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  teamSize?: number;
  role: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  isLeader?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  achievements?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  score?: string;
}

export interface DevProcessStep {
  step: number;
  title: string;
  description: string;
  iconName: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface WhyHireReason {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  avatarUrl: string;
}
