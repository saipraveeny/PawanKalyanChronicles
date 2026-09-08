import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PK CHRONICLES // Pawan Kalyan Digital Museum & Archive',
  description:
    'An editorial light-mode digital museum and historical archive tracing Pawan Kalyan’s 30-film journey across Cinema, Politics (Jana Sena Party), and Personal Philosophy.',
  keywords: [
    'Pawan Kalyan',
    'Jana Sena Party',
    'JSP',
    'PSPK',
    'Deputy Chief Minister Andhra Pradesh',
    'Kushi',
    'Jalsa',
    'Gabbar Singh',
    'They Call Him OG',
    'Hari Hara Veera Mallu',
    'Indian Cinema Archive',
    'Digital Museum',
  ],
  authors: [{ name: 'PK Chronicles Archival Initiative' }],
  openGraph: {
    title: 'PK CHRONICLES // Pawan Kalyan Digital Museum & Archive',
    description:
      'Explore the structural filmography, political blueprint, and literary influences of Pawan Kalyan in an editorial gallery layout.',
    type: 'website',
    url: 'https://pk-chronicles.live',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light scroll-smooth">
      <body className="bg-white text-slate-900 antialiased selection:bg-slate-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
