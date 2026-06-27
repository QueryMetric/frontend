import { ReactNode } from "react";

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically map Lucide Icons
  isNew?: boolean;
}

export interface StepItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  mockQuery: string;
  mockAction: string;
  mockOutcome: string;
}

export interface BenefitItem {
  id: string;
  stat: string;
  value: number; // For clean count-up visual triggers
  suffix: string;
  label: string;
  description: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarSeed: string; // Used to render constant, clean high-quality avatars
  metric: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}
