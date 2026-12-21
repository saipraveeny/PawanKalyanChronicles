import './globals.css';
import type { Metadata } from 'next';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { ScrollProgressBar } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'PK Chronicles — Pawan Kalyan',
  description:
    'Celebrating the journey of Pawan Kalyan — 31 iconic films, the Jana Sena movement, and the philosophy that shaped a leader.',
  keywords: [
    'Pawan Kalyan',
    'Jana Sena Party',
    'JSP',
    'PSPK',
    'Deputy Chief Minister Andhra Pradesh',
    'Telugu Cinema',
    'Gabbar Singh',
    'Kushi',
    'Jalsa',
    'They Call Him OG',
    'Hari Hara Veera Mallu',
  ],
  authors: [{ name: 'PK Chronicles' }],
  openGraph: {
    title: 'PK Chronicles — Pawan Kalyan',
    description:
      'Explore the filmography, political journey, and personal philosophy of Pawan Kalyan.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#060607] text-white antialiased selection:bg-[#E50914] selection:text-white overflow-x-hidden">
        <ScrollProgressBar />
        {/* Subtle cinematic film grain overlay */}
        <div className="film-grain pointer-events-none fixed inset-0 z-[90] opacity-[0.032]" aria-hidden />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
