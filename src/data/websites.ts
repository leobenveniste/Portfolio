import type { Lang } from './translations';

export interface WebsiteShowcaseItem {
  id: string;
  company: string;
  industry: Record<Lang, string>;
  summary: Record<Lang, string>;
  status: 'demo' | 'live';
  originalUrl?: string;
  demoUrl: string;
  stack: string[];
}

export const WEBSITES_SHOWCASE: WebsiteShowcaseItem[] = [
  {
    id: 'induplast',
    company: 'Induplast S.A.',
    industry: {
      es: 'Industria Plástica Integral · Don Torcuato',
      en: 'Integral Plastics Manufacturing · Buenos Aires',
    },
    summary: {
      es: 'Modernización de sitio institucional legado (2013) hacia una experiencia estática ultrarrápida con transiciones tipo SPA, vitrina interactiva de divisiones y contacto directo por WhatsApp.',
      en: 'Modernization of a legacy corporate website (2013) into a fast static experience with SPA-like transitions, interactive division showcase, and direct WhatsApp conversion.',
    },
    status: 'demo',
    originalUrl: 'http://www.induplast.com.ar',
    demoUrl: 'https://induplast-demo.pages.dev',
    stack: ['Astro', 'View Transitions', 'Tailwind CSS', 'Cloudflare Pages'],
  },
];
