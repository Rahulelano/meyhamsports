import { type LucideIcon } from 'lucide-react';

export type Page =
  | 'home'
  | 'about'
  | 'branches'
  | 'sports'
  | 'training'
  | 'gallery'
  | 'events'
  | 'achievements'
  | 'contact'
  | 'admin';

export interface GalleryMediaItem {
  _id: string;
  heading: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  alt: string;
  createdAt?: string;
}

export interface AcademyEvent {
  _id: string;
  title: string;
  category: string;
  eventDate: string;
  eventTime?: string;
  location: string;
  description: string;
  status: 'Upcoming' | 'Open for Registration' | 'Completed';
  imageUrl: string;
  createdAt?: string;
}

export interface NavItem {
  id: Page;
  label: string;
  path: string;
}

export interface BranchSport {
  id: string;
  name: string;
  age: string;
  category: string;
}

export interface BranchItem {
  id: string;
  name: string;
  shortName: string;
  area: string;
  landmark?: string;
  sports: BranchSport[];
  phone: string;
  phoneRaw: string;
  phone2?: string;
  phone2Raw?: string;
  instructor: string;
  credentials: string;
  schedule: string;
  highlights: string[];
}

export interface BranchMentor {
  id: string;
  name: string;
  dan: string;
  credentials: string;
  honorBadge?: string;
  role: string;
  image?: string;
  disciplines: string[];
}

export interface SportsProgram {
  id: string;
  title: string;
  tag: string;
  category: 'Martial Arts' | 'Precision' | 'Combat & Fitness' | 'Speed & Agility';
  detail: string;
  icon: LucideIcon;
  ageGroup: string;
  schedule?: string;
  benefits: string[];
}

export interface SportBeltLevel {
  name: string;
  badge: string;
  color: string;
  syllabus: string;
}

export interface SportPillar {
  title: string;
  japaneseOrTamil?: string;
  desc: string;
  keyPoints: string[];
}

export interface SportBatch {
  name: string;
  days?: string;
  time?: string;
  focus: string;
}

export interface SportDetail {
  id: string;
  title: string;
  kicker: string;
  category: 'Martial Arts' | 'Precision' | 'Combat & Fitness' | 'Speed & Agility';
  tagline: string;
  overview: string;
  coachNote: string;
  highlights: string[];
  beltProgression?: SportBeltLevel[];
  pillars: SportPillar[];
  ageGroups: { title: string; age: string; desc: string }[];
  batches: SportBatch[];
  gearProvided: string[];
  faqs: FaqItem[];
}

export interface AchievementItem {
  title: string;
  year?: string;
  category: 'International' | 'National' | 'State' | 'District' | 'Special Honor';
  discipline?: 'Karate' | 'Silambam' | 'Archery' | 'Multi-Sport' | 'Coaching';
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
