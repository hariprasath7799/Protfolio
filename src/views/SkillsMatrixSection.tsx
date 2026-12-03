'use client';

import { Cpu } from 'lucide-react';
import { SkillCategory, SkillItem } from '@/models/portfolio.types';

interface SkillsMatrixSectionProps {
  categories: SkillCategory[];
  activeCategory: SkillCategory;
  skills: SkillItem[];
  onSelectCategory: (category: SkillCategory) => void;
}

export default function SkillsMatrixSection({
  categories,
  activeCategory,
  skills,
  onSelectCategory,
}: SkillsMatrixSectionProps) {
  return (
    <section id="skills" className="bg-[#0B192C] py-20 text-white sm:py-24">
      <div className="reveal-group mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-card flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/20 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#2dd4bf]">
              <Cpu className="h-3.5 w-3.5 text-[#0D9488]" />
              Technical Matrix
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frameworks, Visualization &amp; Tooling
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-[#7C3AED] text-white shadow-lg shadow-[#7C3AED]/30'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="reveal-card rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition hover:border-[#0D9488]/50 hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">{skill.name}</span>
                <span className="font-mono text-xs font-bold text-[#10B981]">
                  {skill.level}%
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0D9488] via-[#7C3AED] to-[#F97316]"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <p className="mt-2 font-mono text-[11px] text-slate-400">{skill.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
