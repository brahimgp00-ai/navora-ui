export type ActiveTab = 'agency' | 'services' | 'atelier' | 'estimator' | 'contact';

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

export interface EstimatorFeature {
  id: string;
  name: string;
  description: string;
  basePrice: number;
}

export interface EstimatorAddon {
  id: string;
  name: string;
  description: string;
  flatPrice: number;
}
