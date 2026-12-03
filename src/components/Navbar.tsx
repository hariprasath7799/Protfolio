'use client';

import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { NavItem } from '@/models/portfolio.types';

interface NavbarProps {
  name: string;
  resumeSrc: string;
  navItems: NavItem[];
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({
  name,
  resumeSrc,
  navItems,
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigate,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B192C]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          className="group flex items-center gap-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D9488] to-[#7C3AED] font-mono text-sm font-bold text-white shadow-lg shadow-[#0D9488]/25">
            HP
          </span>
          <div>
            <span className="block text-sm font-semibold tracking-tight text-white">
              {name}
            </span>
            <span className="block font-mono text-[11px] text-[#10B981]">
              Front-End Architect
            </span>
          </div>
        </button>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={resumeSrc}
            download
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#0D9488] hover:text-white"
          >
            <Download className="h-3.5 w-3.5 text-[#0D9488]" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-[#F97316]/25 transition hover:bg-[#ea580c]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0B192C] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-200 hover:bg-white/10"
              >
                {item.label}
              </button>
            ))}
            <div className="mt-3 flex gap-3 border-t border-white/10 pt-3">
              <a
                href={resumeSrc}
                download
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5 text-[#0D9488]" />
                Resume
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F97316] py-2.5 text-xs font-semibold text-white"
              >
                Hire Me
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
