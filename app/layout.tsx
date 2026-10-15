import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'THE ROYAL WATCH | Luxury Swiss Watches & Horology Agency',
  description:
    'Exclusive luxury watch agency and boutique. Timeless elegance, royal precision, certified authentic timepieces, bespoke collections, and white-glove delivery.',
  openGraph: {
    title: 'THE ROYAL WATCH | Luxury Swiss Watches & Horology Agency',
    description:
      'Discover exceptional timepieces that define your style, ambition, and legacy. Every Second Deserves Royalty.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'THE ROYAL WATCH | Luxury Swiss Watches & Horology Agency',
    description:
      'Exclusive luxury watch agency and boutique. Every Second Deserves Royalty.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#090a0c] text-neutral-100 antialiased selection:bg-amber-500/30 selection:text-amber-200" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
