'use client';

import Image from 'next/image';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import HeroCanvasDynamic from '@/components/HeroCanvasDynamic';
import { HeroData, HeroMetric } from '@/models/portfolio.types';

interface HeroSectionProps {
  data: HeroData;
  onExploreProjects: () => void;
}

const METRIC_ACCENT_CLASSES: Record<HeroMetric['accent'], string> = {
  teal: 'text-[#0D9488] border-[#0D9488]/30 bg-[#0D9488]/10',
  purple: 'text-[#a78bfa] border-[#7C3AED]/30 bg-[#7C3AED]/10',
  orange: 'text-[#F97316] border-[#F97316]/30 bg-[#F97316]/10',
  emerald: 'text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10',
};

export default function HeroSection({ data, onExploreProjects }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0B192C] pt-12 pb-20 text-white sm:pt-16 sm:pb-24"
    >
      {/* Ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#0D9488]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-medium text-[#10B981]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#10B981]" />
              {data.availabilityBadge}
            </div>

            <div className="hero-stagger mt-6 flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-2xl border-2 border-[#0D9488] shadow-lg shadow-[#0D9488]/20">
                <Image
                  src={data.portraitSrc}
                  alt={data.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#0D9488]">
                  {data.role}
                </p>
                <p className="text-lg font-semibold text-white">{data.name}</p>
              </div>
            </div>

            <h1 className="hero-stagger mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {data.headline}
            </h1>

            <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {data.subheadline}
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#F97316]/25 transition hover:-translate-y-0.5 hover:bg-[#ea580c]"
              >
                Explore Selected Work
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={data.resumeSrc}
                download
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-[#0D9488] hover:bg-white/10"
              >
                <Download className="h-4 w-4 text-[#0D9488]" />
                Download CV
              </a>
            </div>
          </div>

          <div className="hero-stagger relative lg:col-span-5">
            <div className="relative mx-auto aspect-square max-h-[430px] w-full max-w-[430px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl backdrop-blur-md">
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B192C]/75 px-3 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-[#F97316]" />
                Interactive WebGL Mesh
              </div>
              <HeroCanvasDynamic />
            </div>
          </div>
        </div>

        <div className="hero-stagger mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {data.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition hover:border-white/20"
            >
              <span
                className={`inline-block rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${METRIC_ACCENT_CLASSES[metric.accent]}`}
              >
                {metric.value}
              </span>
              <p className="mt-3 text-sm font-medium text-slate-200">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
