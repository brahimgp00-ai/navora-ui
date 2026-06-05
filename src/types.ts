export type ActiveTab = 'agency' | 'services' | 'atelier' | 'estimator' | 'contact' | 'studio' | 'faq' | 'service' | 'industry' | 'results';

export interface Project {
  id: string;
  title: string;
  client: string;
  sector: string;
  year: string;
  description: string;
  scope: string[];
  results: string[];
  imageUrl: string;
  mockupBgClass: string;
}

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  modules: string[];
  badge: string;
}
