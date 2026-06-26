import type {Metadata} from 'next';
import Link from 'next/link';
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';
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
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-on-surface font-manrope min-h-screen selection:bg-secondary-container selection:text-on-secondary-container overflow-x-hidden" suppressHydrationWarning>
        <ClerkProvider>
          <header className="bg-[#041329]/90 backdrop-blur-xl fixed top-0 w-full z-[60] flex justify-between items-center px-6 h-16 border-b border-white/10">
            <Link href="/" className="text-lg font-black tracking-widest text-[#e7ecff] font-manrope">INVESTIGATOR</Link>
            <nav className="flex items-center gap-4 text-xs font-bold tracking-widest uppercase">
              <Link href="/" className="text-cyan-400 hover:opacity-80">Collect</Link>
              <Link href="/data" className="text-cyan-400 hover:opacity-80">Data</Link>
              <Link href="/dashboard" className="text-cyan-400 hover:opacity-80">Dashboard</Link>
              <Show when="signed-out">
                <SignInButton />
                <SignUpButton />
              </Show>
              <Show when="signed-in">
                <UserButton />
              </Show>
            </nav>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
