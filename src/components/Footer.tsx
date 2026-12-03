'use client';

import { ArrowUp, MapPin } from 'lucide-react';
import { NavItem } from '@/models/portfolio.types';

interface FooterProps {
  name: string;
  location: string;
  navItems: NavItem[];
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ name, location, navItems, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0B192C] text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0D9488] to-[#7C3AED] font-mono text-xs font-bold text-white">
              HP
            </span>
            <span className="text-base font-semibold text-white">{name}</span>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-[#0D9488]" />
            {location} · Built with Next.js App Router, Three.js & GSAP
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('hero')}
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#F97316] hover:text-[#F97316]"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
