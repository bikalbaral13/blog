export interface Profile {
  name: string;
  tagline: string;
  photo: string;
  location: string;
  bio: string;
  resume: string;
}

export interface Contact {
  email: string;
  phone: string;
  phone_alt: string;
  blog: string;
  github: string;
  linkedin: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMedia {
  type: 'video' | 'image';
  src: string;
  poster?: string;
  caption?: string;
}

export interface Project {
  title: string;
  summary: string;
  bullets?: string[];
  tags: string[];
  links?: ProjectLink[];
  media?: ProjectMedia[];
}

export interface ProjectGroup {
  group: string;
  blurb?: string;
  projects: Project[];
}

export interface Algorithm {
  name: string;
  summary: string;
}

export interface AlgorithmGroup {
  group: string;
  blurb?: string;
  items: Algorithm[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  details: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  score: string;
}

export interface Achievement {
  title: string;
  context: string;
}

export interface Data {
  profile: Profile;
  contact: Contact;
  skills: SkillGroup[];
  projectGroups: ProjectGroup[];
  algorithms: AlgorithmGroup[];
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements: Achievement[];
  interests: string[];
}
