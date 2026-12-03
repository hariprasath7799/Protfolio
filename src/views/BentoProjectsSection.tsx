'use client';

import { ArrowUpRight, Layers } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '@/models/portfolio.types';

interface BentoProjectsSectionProps {
  categories: ProjectCategory[];
  activeCategory: ProjectCategory;
  projects: ProjectItem[];
  onSelectCategory: (category: ProjectCategory) => void;
  onInspectProject: (project: ProjectItem) => void;
}

const ACCENT_BORDER_MAP: Record<ProjectItem['accentColor'], string> = {
  teal: 'from-[#0D9488]/25 via-[#0D9488]/5 to-transparent border-[#0D9488]/30',
  purple: 'from-[#7C3AED]/25 via-[#7C3AED]/5 to-transparent border-[#7C3AED]/30',
  orange: 'from-[#F97316]/25 via-[#F97316]/5 to-transparent border-[#F97316]/30',
};

const ACCENT_BADGE_MAP: Record<ProjectItem['accentColor'], string> = {
  teal: 'bg-[#0D9488]/20 text-[#2dd4bf]',
  purple: 'bg-[#7C3AED]/20 text-[#c4b5fd]',
  orange: 'bg-[#F97316]/20 text-[#fdba74]',
};

export default function BentoProjectsSection({
  categories,
  activeCategory,
  projects,
  onSelectCategory,
  onInspectProject,
}: BentoProjectsSectionProps) {
  return (
    <section id="projects" className="bg-[#0B192C] py-20 text-white sm:py-24">
      <div className="reveal-group mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-card flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/20 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#c4b5fd]">
              <Layers className="h-3.5 w-3.5 text-[#7C3AED]" />
              Selected Work
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Production systems &amp; interfaces shipped
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-[#0D9488] text-white shadow-lg shadow-[#0D9488]/30'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {projects.map((project, index) => {
            const isWide = project.featured || index % 5 === 0;
            return (
              <article
                key={project.id}
                className={`reveal-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-gradient-to-br p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 ${
                  ACCENT_BORDER_MAP[project.accentColor]
                } ${isWide ? 'md:col-span-3' : 'md:col-span-2'}`}
              >
                {/* Local decorative geometric grid */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-32 w-32 opacity-20 transition group-hover:opacity-35"
                  viewBox="0 0 120 120"
                  fill="none"
                >
                  <circle cx="96" cy="24" r="46" stroke="currentColor" strokeWidth="1" />
                  <circle cx="96" cy="24" r="24" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                </svg>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${ACCENT_BADGE_MAP[project.accentColor]}`}
                    >
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{project.year}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-[#0B192C]/60 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectProject(project)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316] transition group-hover:translate-x-0.5"
                  >
                    Inspect Architecture
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
