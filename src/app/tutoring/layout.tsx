import type { Metadata, Viewport } from 'next';
import { Atkinson_Hyperlegible_Next } from 'next/font/google';
import { TUITION_ORIGIN } from '@/lib/sites';
import './tutor.css';

// Designed for legibility (Braille Institute): clear figures and unambiguous l/I/1, which matters in worked maths
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  variable: '--font-atkinson',
  display: 'swap',
  adjustFontFallback: false,
});

// Written for search results: what, where, who, then the brand
const title = 'Maths & Physics Home Tutor in Bangalore | Classes 8–10';
const description =
  'One-to-one Maths and Physics home tuition for Classes 8–10 (CBSE, ICSE, IGCSE) in Indiranagar, Sadashivanagar, Koramangala & nearby. ₹600/hr, first class free.';

// The browser bar matches the sky-blue top band
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#E8F3FF',
};

// The tutoring business has its own identity and lives at tuition.hafeezstudio.com
export const metadata: Metadata = {
  metadataBase: new URL(TUITION_ORIGIN),
  title,
  description,
  keywords: [
    'home tuition Bangalore',
    'home tutor Bangalore',
    'private home tutor Bangalore',
    '1 to 1 home tuition Bangalore',
    'maths and physics home tutor Bangalore',
    'maths home tutor Bangalore',
    'physics home tutor Bangalore',
    'Class 8 maths physics tutor Bangalore',
    'Class 9 maths physics home tuition Bangalore',
    'Class 10 maths physics home tuition Bangalore',
    'CBSE maths physics tuition Bangalore',
    'ICSE maths physics home tutor Bangalore',
    'ICSE Class 10 physics numericals tutor',
    'IGCSE maths physics tutor Bangalore',
    'Cambridge IGCSE home tutor Bangalore',
    'maths tuition Indiranagar',
    'home tutor Koramangala',
    'home tutor Sadashivanagar',
    'home tutor Jayanagar',
    'home tutor Malleshwaram',
    'home tutor Hebbal',
    'home tutor Rajajinagar',
    'home tutor RT Nagar',
    'Hafeez Tutor',
  ],
  authors: [{ name: 'Hafeez Tutor' }],
  creator: 'Hafeez Tutor',
  publisher: 'Hafeez Tutor',
  alternates: { canonical: '/' },
  // Keeps the tutoring business's own mark, separate from the studio's
  icons: {
    icon: [{ url: '/tutoring-favicon.svg', type: 'image/svg+xml' }],
    apple: '/tutoring-apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    url: TUITION_ORIGIN,
    siteName: 'Hafeez Tutor',
    title,
    description,
  },
  twitter: { card: 'summary_large_image', title, description },
};

export default function TutoringLayout({ children }: { children: React.ReactNode }) {
  return <div className={`tutor ${atkinson.variable}`}>{children}</div>;
}
