'use client';

import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { EducationItem, ExperienceItem, TimelineTab } from '@/models/portfolio.types';

interface ExperienceTimelineSectionProps {
  activeTab: TimelineTab;
  onSelectTab: (tab: TimelineTab) => void;
  experience: ExperienceItem[];
  education: EducationItem[];
}

export default function ExperienceTimelineSection({
  activeTab,
  onSelectTab,
  experience,
  education,
}: ExperienceTimelineSectionProps) {
  return (
    <section id="experience" className="bg-white py-20 text-[#0B192C] sm:py-24">
      <div className="reveal-group mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-card flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#0D9488]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              Career &amp; Academic Path
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
              Experience Timeline
            </h2>
          </div>

          <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => onSelectTab('experience')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === 'experience'
                  ? 'bg-[#0B192C] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B192C]'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              Experience
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('education')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === 'education'
                  ? 'bg-[#0B192C] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B192C]'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Education
            </button>
          </div>
        </div>

        <div className="relative mt-12 border-l-2 border-slate-200 pl-6 sm:pl-10">
          {activeTab === 'experience'
            ? experience.map((item) => (
                <article key={item.id} className="reveal-card relative mb-8 last:mb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-4 border-white bg-[#0D9488] shadow sm:-left-[49px]"
                  />
                  <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-[#0D9488]/40 hover:bg-white hover:shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-[#0B192C]">
                          {item.companyOrProduct}
                        </h3>
                        <p className="text-sm font-semibold text-[#7C3AED]">{item.role}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#10B981]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#047857]">
                          {item.status}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-[#0D9488]" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </article>
              ))
            : education.map((edu) => (
                <article key={edu.id} className="reveal-card relative mb-8 last:mb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-4 border-white bg-[#7C3AED] shadow sm:-left-[49px]"
                  />
                  <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-[#7C3AED]/40 hover:bg-white hover:shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-[#0B192C]">{edu.institution}</h3>
                        <p className="text-sm font-semibold text-[#0D9488]">{edu.degree}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#10B981]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#047857]">
                          {edu.score}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600">
                          {edu.period}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{edu.detail}</p>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}
