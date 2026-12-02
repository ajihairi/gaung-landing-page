import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GAUNG — Dari ide ke film, dalam satu jendela.',
  description:
    'Workstation video AI local-first untuk macOS. Satukan naskah, aset karakter @mention, render video AI berantai, dan timeline di Mac kamu.',
  openGraph: {
    title: 'GAUNG — Dari ide ke film, dalam satu jendela.',
    description:
      'Workstation video AI local-first untuk macOS dengan naskah, aset karakter @mention, render berantai, dan timeline.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GAUNG — Dari ide ke film, dalam satu jendela.',
    description:
      'Workstation video AI local-first untuk macOS dengan naskah, aset karakter @mention, render berantai, dan timeline.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`dark ${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-canvas text-text-primary font-body antialiased selection:bg-primary/30 selection:text-text-primary"
      >
        {children}
      </body>
    </html>
  );
}
