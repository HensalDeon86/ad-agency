import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LenisProvider } from '@/components/lenis-provider';
import { Navbar } from '@/components/navbar';
import { Cursor } from '@/components/cursor';
import { Footer } from '@/components/footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Lumina | Premium Creative Agency',
  description: 'An award-winning digital creative agency specializing in branding, design, and immersive digital experiences.',
  openGraph: {
    title: 'Lumina | Premium Creative Agency',
    description: 'An award-winning digital creative agency specializing in branding, design, and immersive digital experiences.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body className="bg-background text-foreground min-h-screen flex flex-col selection:bg-foreground selection:text-background">
        <LenisProvider>
          <Cursor />
          <Navbar />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
