import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProjectChallenge {
  title: string;
  description: string;
}

/** Work filters on the home page. */
export type Discipline = 'gtm' | 'learning';

export interface Project {
  id: number;
  /** Filters this case appears under (GTM Enablement, Learning Experience). */
  disciplines: Discipline[];
  /** Executive summary at the top of the case (falls back to the card description). */
  summary?: string;
  /** Executive summary fields shown at the top of the case. */
  scope?: string;
  audience?: string;
  keyInsight?: string;
  /** Length of the interactive demo, when there is one. */
  demoDuration?: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Visual at the top of the case, before the summary (falls back to image). */
  hero?: string;
  heroAlt?: string;
  /** Screen recording shown as the top visual, with image as its poster. */
  video?: string;
  videoLabel?: string;
  // Detail View Fields
  role: string;
  timeline: string;
  tools: string[];
  overview: string;
  challenges: ProjectChallenge[];
  solution?: string;
  outcome?: string;
  detailImages: string[];
  link?: { href: string; label: string; note?: string };
  decisions?: { eyebrow: string; heading: string; items: ProjectChallenge[] };
  accessibility?: { done: string[]; next: string[] };
  detailCaptions?: string[];
}

export interface ExperienceCard {
  title: string;
  problem: string;
  solution: string;
  benefit: string;
  icon: LucideIcon;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  location: string;
  cv: string;
}
