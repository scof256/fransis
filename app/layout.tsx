import type {Metadata} from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { Manrope } from 'next/font/google';
import AppHeader from '@/components/AppHeader';
import './globals.css'; // Global styles

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'Investigator',
  description: 'Field Intelligence and Data Collection',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${manrope.variable} dark`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-on-surface font-manrope min-h-screen selection:bg-secondary-container selection:text-on-secondary-container overflow-x-hidden" suppressHydrationWarning>
        <ClerkProvider>
          <AppHeader />
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
