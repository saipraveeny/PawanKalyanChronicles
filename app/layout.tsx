import './globals.css';
import type { Metadata } from 'next';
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
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#060607] text-white antialiased selection:bg-[#E50914] selection:text-white">
        <ScrollProgressBar />
        {children}
      </body>
    </html>
  );
}
