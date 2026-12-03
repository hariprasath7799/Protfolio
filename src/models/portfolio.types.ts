export type ProjectCategory = 'All' | 'SaaS & AI' | 'Enterprise' | 'E-Commerce & Travel';

export type TimelineTab = 'experience' | 'education';

export type SkillCategory = 'All' | 'Core Stack' | 'UI & Design Systems' | 'Data Viz & Maps' | 'Engineering';

export interface NavItem {
  id: string;
  label: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  accent: 'teal' | 'purple' | 'orange' | 'emerald';
}

export interface HeroData {
  name: string;
  role: string;
  availabilityBadge: string;
  headline: string;
  subheadline: string;
  portraitSrc: string;
  resumeSrc: string;
  metrics: HeroMetric[];
}

export interface ExpertiseItem {
  id: string;
  title: string;
  summary: string;
  highlight: string;
  iconKey: 'code' | 'layers' | 'git';
}

export interface LanguageItem {
  name: string;
  proficiency: number;
  levelLabel: string;
}

export interface AboutData {
  eyebrow: string;
  title: string;
  bio: string;
  secondaryBio: string;
  location: string;
  currentCompany: string;
  focusAreas: string[];
  expertise: ExpertiseItem[];
  languages: LanguageItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  impact: string;
  role: string;
  year: string;
  featured: boolean;
  accentColor: 'teal' | 'purple' | 'orange';
  technologies: string[];
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  companyOrProduct: string;
  role: string;
  period: string;
  location: string;
  description: string;
  stack: string[];
  status: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  level: number;
  category: Exclude<SkillCategory, 'All'>;
}

export interface ContactChannel {
  key: 'email' | 'phone' | 'github' | 'linkedin';
  label: string;
  value: string;
  copyable: boolean;
}

export interface ContactData {
  eyebrow: string;
  title: string;
  subtitle: string;
  location: string;
  company: string;
  availability: string;
  channels: ContactChannel[];
}

export interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormStatus {
  type: 'idle' | 'error' | 'success';
  message: string;
}
