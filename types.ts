export type Language = 'en' | 'ar';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  techStack: string[];
  challenge: string;
  solution: string;
}

export interface Translations {
  companyName: string;
  nav: {
    services: string;
    portfolio: string;
    process: string;
    contact: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  services: {
    title: string;
    items: ServiceItem[];
  };
  process: {
    title: string;
    steps: { title: string, desc: string }[];
  };
  portfolio: {
    title: string;
    items: ProjectItem[];
  };
  footer: {
    tagline: string;
    hq: string;
    social: string;
    legal: string;
  };
  /** Fix: Add ai property to Translations to resolve errors in AIAssistant */
  ai: {
    button: string;
    heading: string;
    instruction: string;
    statusActive: string;
    statusConnecting: string;
    idleText: string;
  };
  /** Fix: Move tech and reviews into Translations interface for better type safety */
  reviews: { name: string, role: string, text: string, avatar: string }[];
  tech: string[];
}