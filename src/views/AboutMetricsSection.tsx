'use client';

import { Building2, Code2, GitBranch, Layers, MapPin } from 'lucide-react';
import { AboutData, ExpertiseItem } from '@/models/portfolio.types';

interface AboutMetricsSectionProps {
  data: AboutData;
}

function renderExpertiseIcon(iconKey: ExpertiseItem['iconKey']) {
  switch (iconKey) {
    case 'code':
      return <Code2 className="h-5 w-5 text-[#0D9488]" />;
    case 'layers':
      return <Layers className="h-5 w-5 text-[#7C3AED]" />;
    case 'git':
      return <GitBranch className="h-5 w-5 text-[#F97316]" />;
  }
}

export default function AboutMetricsSection({ data }: AboutMetricsSectionProps) {
  return (
    <section id="about" className="bg-white py-20 text-[#0B192C] sm:py-24">
      <div className="reveal-group mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="reveal-card lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#0D9488]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              {data.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
              {data.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">{data.bio}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">{data.secondaryBio}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700">
                <MapPin className="h-4 w-4 text-[#0D9488]" />
                {data.location}
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700">
                <Building2 className="h-4 w-4 text-[#7C3AED]" />
                {data.currentCompany}
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                Language Fluency
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {data.languages.map((lang) => (
                  <div key={lang.name} className="rounded-xl bg-white p-3.5 shadow-sm">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm font-semibold text-[#0B192C]">{lang.name}</span>
                      <span className="font-mono text-xs font-bold text-[#0D9488]">
                        {lang.proficiency}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#10B981]"
                        style={{ width: `${lang.proficiency}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-500">{lang.levelLabel}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-5">
              {data.expertise.map((item) => (
                <article
                  key={item.id}
                  className="reveal-card group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0D9488]/40 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 transition group-hover:bg-[#0D9488]/10">
                        {renderExpertiseIcon(item.iconKey)}
                      </div>
                      <h3 className="text-lg font-bold text-[#0B192C]">{item.title}</h3>
                    </div>
                    <span className="rounded-full bg-[#7C3AED]/10 px-3 py-1 font-mono text-xs font-semibold text-[#7C3AED]">
                      {item.highlight}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </article>
              ))}
            </div>

            <div className="reveal-card mt-5 rounded-3xl border border-slate-200 bg-[#0B192C] p-6 text-white">
              <p className="font-mono text-xs uppercase tracking-wider text-[#10B981]">
                Core Engineering Focus
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {data.focusAreas.map((focus) => (
                  <span
                    key={focus}
                    className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
