'use client';

import { CheckCircle2, Layers, X } from 'lucide-react';
import { ProjectItem } from '@/models/portfolio.types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192C]/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0B192C] p-6 text-white shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0D9488]/20 px-3 py-1 font-mono text-xs font-medium text-[#10B981]">
                {project.category}
              </span>
              <span className="font-mono text-xs text-slate-400">{project.year}</span>
            </div>
            <h3 id="project-modal-title" className="text-2xl font-bold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[#0D9488]">{project.role}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          {project.summary}
        </p>

        <div className="mt-5 rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c4b5fd]">
            <Layers className="h-4 w-4 text-[#7C3AED]" />
            Architectural Impact
          </div>
          <p className="mt-1.5 text-sm text-slate-200">{project.impact}</p>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Key Deliverables
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-white/10 pt-5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Technology Stack
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
