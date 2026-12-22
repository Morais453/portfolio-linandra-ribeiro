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

export interface BrownieProductItem {
  id: string;
  title: string;
  imageUrl: string;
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
  brownie: BrownieSectionConfig;
  contact: ContactConfig;
}
