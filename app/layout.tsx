import type {Metadata} from 'next';
import { Manrope } from 'next/font/google';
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
      <body className="bg-background text-on-surface font-manrope min-h-screen selection:bg-secondary-container selection:text-on-secondary-container overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
