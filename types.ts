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
  /** Filters this case appears under (GTM Enablement, Learning Design). */
  disciplines: Discipline[];
  /** Featured view: one flagship case and two secondary ones. */
  featured?: 'flagship' | 'secondary';
  /** Executive summary at the top of the case (falls back to the card description). */
  summary?: string;
  /** One-line hook for the featured cards. */
  tagline?: string;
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

export interface GalleryItem {
  title: string;
  caption: string;
  /** Poster image; also the full image when there is no video. */
  image: string;
  imageAlt: string;
  video?: string;
}
