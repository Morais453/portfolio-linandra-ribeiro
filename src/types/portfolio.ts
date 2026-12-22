export type ServiceCategory = 'all' | 'vet' | 'brownie';

export interface ProfileConfig {
  name: string;
  initials: string;
  photoUrl: string; // Opcional: caminho em /public (ex: "/foto.jpg") ou vazio para usar iniciais
  role: string;
  tagline: string;
  shortBio: string;
  aboutParagraphs: string[];
  highlights: {
    label: string;
    value: string;
  }[];
}

export interface VetServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  whatsappMessage: string;
}

export interface VetSectionConfig {
  title: string;
  subtitle: string;
  badge: string;
  competencies: string[];
  technologies: string[];
  services: VetServiceItem[];
  customServiceNote: string;
}

export interface BrownieProductItem {
  id: string;
  title: string;
  description: string;
  options: string[];
  whatsappMessage: string;
}

export interface BrownieSectionConfig {
  title: string;
  subtitle: string;
  badge: string;
  availability: string;
  serviceArea: string;
  deliveryModes: {
    title: string;
    detail: string;
  }[];
  privacyNote: string;
  products: BrownieProductItem[];
}

export interface SkillGroup {
  category: string;
  accent: 'teal' | 'amber' | 'slate';
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  area: 'vet' | 'brownie';
  description: string;
  achievements: string[];
}

export interface ContactConfig {
  whatsappNumber: string;
  defaultWhatsappMessage: string;
  email: string;
  instagramUrl: string;
  responseTime: string;
  serviceRegion: string;
}

export interface PortfolioConfig {
  profile: ProfileConfig;
  vet: VetSectionConfig;
  brownie: BrownieSectionConfig;
  skills: SkillGroup[];
  experiences: ExperienceItem[];
  contact: ContactConfig;
}
