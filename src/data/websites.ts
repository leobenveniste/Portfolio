export interface WebsiteShowcaseItem {
  id: string;
  company: string;
  location: string;
  logoUrl: string;
  status: 'demo' | 'live';
  originalUrl?: string;
  demoUrl: string;
}

export const WEBSITES_SHOWCASE: WebsiteShowcaseItem[] = [
  {
    id: 'induplast',
    company: 'Induplast S.A.',
    location: 'Don Torcuato, Buenos Aires',
    logoUrl: '/logos/induplast.png',
    status: 'demo',
    originalUrl: 'http://www.induplast.com.ar',
    demoUrl: 'https://induplast-demo.pages.dev',
  },
];
