import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
  variant: 'orange' | 'blue' | 'green';
}

export interface ExperienceItem {
  title: string;
  role: string;
  period: string;
  description: string;
  icon: LucideIcon;
}
