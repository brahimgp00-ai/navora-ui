import { Project, ServiceItem } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'bespoke-web',
    category: 'Ingénierie',
    title: 'Systèmes Web Sur-Mesure',
    tagline: 'High-Performance Flagship Architectures',
    description: 'Bespoke web engineering for prestigious Moroccan brands. We design and compile lightning-fast, highly-secure React architectures equipped with tailored content engines. Absent of templates or clunky page builders.',
    modules: [
      'Engineered React + Vite Architectures',
      'Proprietary Custom CMS Systems',
      'Ultra-dense Sub-50ms Global Load Times',
      'Native Accessibility & Custom Interactive Elements'
    ],
    badge: 'Flagship Core'
  },
  {
    id: 'haute-identity',
    category: 'Direction Artistique',
    title: 'Identité Numérique de Prestige',
    tagline: 'Exquisite Digital Brand Architecture',
    description: 'Establishing digital prestige for modern legacies. We build unified visual systems, editorial type pairing, custom design guidelines, and exquisite animations that define luxury digital standards.',
    modules: [
      'Creative Direction & Visual Systems',
      'Bespoke Motion Design & Storytelling',
      'Custom Corporate Style Guides',
      'Premium Typography & Icon Systems'
    ],
    badge: 'Creative Elite'
  },
  {
    id: 'elite-commerce',
    category: 'Transactions d\'Élite',
    title: 'E-Commerce de Haute Volée',
    tagline: 'Frictionless Luxury Transactions',
    description: "Architecting standard-shattering commercial systems for haute couture, hospitality, and artisanal exporters. Elegant and secure international checkout, VIP private pathway portals, and fluid multi-currency support.",
    modules: [
      'Bespoke Checkout Architectures',
      'Private Clients (VIP Only) Gateway Paths',
      'ERP & Logistics APIs Integrations',
      'Secure Multi-Currency Moroccan & International Gateway support'
    ],
    badge: 'Premium Commerce'
  },
  {
    id: 'secure-systems',
    category: 'Architecture Critique',
    title: 'Systèmes d\'Entreprise & Sûreté',
    tagline: 'Ironclad Infrastructure & Custom Dashboards',
    description: 'Heavyweight backend infrastructure, partner portals, and dashboards designed for financial, mining, and institutional leaders. Complete with detailed encryption, active monitoring, and near-zero latency.',
    modules: [
      'Bespoke Partner Portals & Intranets',
      'Encrypted Custom Database Interfaces',
      'Dedicated Threat Modeling & Security Auditing',
      '24/7 Redundant SLA Maintenance'
    ],
    badge: 'Enterprise Grade'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'royal-marrakech',
    title: 'Maison Royal Marrakech',
    client: 'Royal Marrakech Group',
    sector: 'Hôtellerie de Prestige',
    year: '2025',
    description: 'A completely custom digital residency for Marriott-aligned private royal riads. We combined luxury micro-interactions, custom interactive riad floorplan selectors, and fluid immersive audio tracks that invoke Moroccan hospitality standards.',
    scope: [
      'Complete Digital Strategy & Creative Direction',
      '3D Map Floorplan Bespoke Vector Engine',
      'Slick Custom Booking System Integration',
      'Atmospheric Ambient Sound Systems'
    ],
    results: [
      '+142% Direct online booking volume during first quarter after release',
      'Average session duration increased from 1.2m to 5.8m',
      'Awarded "Design de l\'Année" at Casablanca Digital Awards'
    ],
    imageUrl: 'royal-riad', // Will render customized procedural SVG preview representing Moroccan mosaic and pool lines
    mockupBgClass: 'from-[#1A1610] to-[#2D2418]'
  },
  {
    id: 'selma-alami',
    title: 'Selma Alami Haute Couture',
    client: 'Maison Alami',
    sector: 'Haute Couture & Luxe',
    year: '2026',
    description: 'Designing the flagship web presence for Morocco’s premium luxury fashion exporter. Implemented custom high-definition canvas runway elements, a private virtual wardrobe suite with secure access, and a bespoke appointment reservation interface.',
    scope: [
      'Interactive Canvas Runway Engine',
      'Private Atelier Gateways for Elite Clients',
      'International High-Performance Commerce Structure',
      'Multilingual Arabic-French-English Bespoke Interface'
    ],
    results: [
      '94% increase in international couture design requests',
      'Premium VIP lounge system utilized by +250 regional collectors',
      'Zero-latency visual clothing detail inspect viewer'
    ],
    imageUrl: 'alami-couture', // Procedural SVG depicting fabric gold and black threads
    mockupBgClass: 'from-[#0C0C0D] to-[#1E112A]'
  },
  {
    id: 'atlas-ore',
    title: 'Atlas Metals & Logistics',
    client: 'Atlas Minerals Corporation',
    sector: 'Industrie & Mines',
    year: '2025',
    description: 'A massive corporate systems overhaul for a foremost Moroccan resources provider. We created interactive logistics cargo telemetry maps, premium automated investor relations portals, and secure partner trading dashboards with strict performance parameters.',
    scope: [
      'Bespoke Shipping & Logistics Telco Telemetry Web Systems',
      'Automated Quarterly Investor Relations Publishing Modules',
      'Secure B2B Client Ordering Portal',
      'Interactive WebGL Resource Distribution Map'
    ],
    results: [
      'Export order processing operations time cut by 40%',
      'Seamless multi-platform data integrations under 100ms load times',
      'Completely eliminated dependencies on legacy database portals'
    ],
    imageUrl: 'atlas-metals', // Procedural SVG showing architectural orange/copper mine terrain layouts
    mockupBgClass: 'from-[#110E0C] to-[#2E1A12]'
  }
];

export const METHODOLOGY_STEPS = [
  {
    num: '01',
    title: 'L\'Étude (Deep Context Discovery)',
    description: 'We do not start with UI mockups. We spend two full weeks auditing your systems, analyzing your competitors, interviewing your elite cohorts, and dissecting your technical bottlenecks in Casablanca or Marrakech.'
  },
  {
    num: '02',
    title: 'Le Tracé (Visual & Code Architecture)',
    description: 'Every interface is engineered from a pure layout grid, aligning premium geometry with modern user psychology. We select custom typefaces, establish color coordinates, and map the component matrix.'
  },
  {
    num: '03',
    title: 'La Ciselure (Precision Crafting)',
    description: 'We code with surgical precision. Writing custom React components, fine-tuning HSL gradients, and animating element entry paths with precision motion models to guarantee an emotional impact.'
  },
  {
    num: '04',
    title: 'Le Rodage (Extreme Calibration)',
    description: 'Subjecting the core system to intense testing. We run mobile responsiveness assays, heavy network slowdown simulations, and custom browser viewport stresses to ensure flawless delivery under any condition.'
  }
];
