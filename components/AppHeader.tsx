'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';
import { BarChart3, ClipboardList, Database, Menu, ShieldCheck, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Collect', icon: ClipboardList },
  { href: '/data', label: 'Data', icon: Database },
  { href: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { href: '/account', label: 'Account', icon: ShieldCheck },
];

export default function AppHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-[70] border-b border-white/10 bg-[#041329]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" onClick={() => setOpen(false)} className="min-w-0 text-sm font-black tracking-[0.16em] text-[#e7ecff] sm:text-lg sm:tracking-widest">
          INVESTIGATOR
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label, icon: Icon }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return <Link key={href} href={href} aria-current={active ? 'page' : undefined} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider transition ${active ? 'bg-cyan-300/10 text-cyan-300' : 'text-on-surface-variant hover:bg-white/5 hover:text-primary'}`}><Icon className="h-4 w-4" />{label}</Link>;
          })}
          <div className="ml-2 flex items-center gap-2 border-l border-white/10 pl-3">
            <Show when="signed-out">
              <SignInButton mode="modal"><button type="button" className="rounded-lg px-3 py-2 text-xs font-bold text-primary hover:bg-white/5">Sign in</button></SignInButton>
              <SignUpButton mode="modal"><button type="button" className="rounded-lg bg-secondary px-3 py-2 text-xs font-bold text-on-secondary">Create account</button></SignUpButton>
            </Show>
            <Show when="signed-in"><UserButton /></Show>
          </div>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <Show when="signed-in"><UserButton /></Show>
          <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-primary active:bg-white/10">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-white/10 bg-[#07182e] p-3 shadow-2xl md:hidden">
          <div className="grid gap-2">
            {links.map(({ href, label, icon: Icon }) => {
              const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
              return <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined} className={`flex min-h-12 items-center gap-3 rounded-xl px-4 text-sm font-bold uppercase tracking-wider ${active ? 'bg-cyan-300/10 text-cyan-300' : 'text-primary active:bg-white/10'}`}><Icon className="h-5 w-5" />{label}</Link>;
            })}
            <Show when="signed-out">
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <SignInButton mode="modal"><button type="button" onClick={() => setOpen(false)} className="min-h-12 rounded-xl border border-white/15 text-sm font-bold text-primary">Sign in</button></SignInButton>
                <SignUpButton mode="modal"><button type="button" onClick={() => setOpen(false)} className="min-h-12 rounded-xl bg-secondary text-sm font-bold text-on-secondary">Create account</button></SignUpButton>
              </div>
            </Show>
          </div>
        </nav>
      )}
    </header>
  );
}
