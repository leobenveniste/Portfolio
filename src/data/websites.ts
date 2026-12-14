export type WebsiteStatus =
  | 'selected'
  | 'building'
  | 'demo_ready'
  | 'first_contact'
  | 'contacted'
  | 'negotiating'
  | 'sold'
  | 'delivered'
  | 'paused';

export interface WebsiteShowcaseItem {
  id: string;
  company: string;
  location: string;
  logoUrl: string;
  status: WebsiteStatus;
  originalUrl?: string;
  demoUrl: string;
}

export const WEBSITE_STATUS_LIST: WebsiteStatus[] = [
  'selected',
  'building',
  'demo_ready',
  'first_contact',
  'contacted',
  'negotiating',
  'sold',
  'delivered',
  'paused',
];

export const WEBSITE_STATUS_META: Record<
  WebsiteStatus,
  {
    label: { es: string; en: string };
    accent: string;
    accentSoft: string;
    border: string;
  }
> = {
  selected: {
    label: { es: 'Elegido', en: 'Selected' },
    accent: '#64748b',
    accentSoft: 'rgba(100, 116, 139, 0.14)',
    border: 'rgba(100, 116, 139, 0.45)',
  },
  building: {
    label: { es: 'Armando demo', en: 'Building Demo' },
    accent: '#3b82f6',
    accentSoft: 'rgba(59, 130, 246, 0.14)',
    border: 'rgba(59, 130, 246, 0.45)',
  },
  demo_ready: {
    label: { es: 'Demo lista', en: 'Demo Ready' },
    accent: '#06b6d4',
    accentSoft: 'rgba(6, 182, 212, 0.14)',
    border: 'rgba(6, 182, 212, 0.45)',
  },
  first_contact: {
    label: { es: 'Primer contacto', en: 'First Contact' },
    accent: '#f97316',
    accentSoft: 'rgba(249, 115, 22, 0.14)',
    border: 'rgba(249, 115, 22, 0.45)',
  },
  contacted: {
    label: { es: 'Contactado', en: 'Contacted' },
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(245, 158, 11, 0.45)',
  },
  negotiating: {
    label: { es: 'En negociación', en: 'Negotiating' },
    accent: '#8b5cf6',
    accentSoft: 'rgba(139, 92, 246, 0.14)',
    border: 'rgba(139, 92, 246, 0.45)',
  },
  sold: {
    label: { es: 'Vendido', en: 'Sold' },
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.14)',
    border: 'rgba(16, 185, 129, 0.45)',
  },
  delivered: {
    label: { es: 'Entregado', en: 'Delivered' },
    accent: '#1ce783',
    accentSoft: 'rgba(28, 231, 131, 0.16)',
    border: 'rgba(28, 231, 131, 0.55)',
  },
  paused: {
    label: { es: 'Pausado', en: 'Paused' },
    accent: '#f43f5e',
    accentSoft: 'rgba(244, 63, 94, 0.14)',
    border: 'rgba(244, 63, 94, 0.45)',
  },
};

export const WEBSITES_SHOWCASE: WebsiteShowcaseItem[] = [
  {
    id: 'induplast',
    company: 'Induplast S.A.',
    location: 'Don Torcuato, Buenos Aires',
    logoUrl: '/logos/induplast.png',
    status: 'demo_ready',
    originalUrl: 'http://www.induplast.com.ar',
    demoUrl: 'https://induplast-demo.pages.dev',
  },
  {
    id: 'luca-cocinas',
    company: 'Luca Cocinas',
    location: 'Av. Libertador 6189, CABA / El Palomar',
    logoUrl: '/logos/luca-cocinas.svg',
    status: 'demo_ready',
    originalUrl: 'https://lucacocinas.com.ar',
    demoUrl: 'https://luca-cocinas-demo.pages.dev',
  },
];
