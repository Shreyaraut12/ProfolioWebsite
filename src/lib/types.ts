import type { LucideIcon } from 'lucide-react';

export type NavLink = {
  name: string;
  hash: string;
};

export type SkillCategory = 'Frontend' | 'Backend' | 'Machine Learning / Data' | 'Tools & Platforms';

export type Skill = {
  name: string;
  category: SkillCategory;
};

export type Experience = {
  type: 'Open Source' | 'Campus Role' | 'Virtual Experience';
  title: string;
  organization: string;
  location: string;
  duration: string;
  description: string;
  responsibilities: string[];
  skills: string[];
};

export type Project = {
  title: string;
  description: string;
  techStack: string[];
  imageUrlId: string;
  githubUrl: string;
  liveDemoUrl: string;
  isFeatured: boolean;
  category: 'Development' | 'ML' | 'Design';
};

export type Interest = {
  name: string;
  icon: LucideIcon;
};

export type ContactInfo = {
  name: string;
  value: string;
  icon: LucideIcon;
};

export type SocialLink = {
  name: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
};
