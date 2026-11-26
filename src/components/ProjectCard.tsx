import { Link } from 'react-router-dom';
import { ArrowUpRight, Image as ImageIcon, Film, Layers } from 'lucide-react';
import type { PortfolioProject } from '../types';

interface ProjectCardProps {
  project: PortfolioProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const MediaIcon =
    project.mediaType === 'Videos'
      ? Film
      : project.mediaType === 'Others'
        ? Layers
        : ImageIcon;

  return (
    <Link
      to={`/work/${project.id}`}
      className="group block rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all duration-300 shadow-[var(--card-shadow)]"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-secondary)]">
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Subtle Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="glass-pill inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-[var(--text-primary)]">
            <MediaIcon className="w-3.5 h-3.5" />
            <span>{project.mediaType}</span>
          </span>

          {project.isDemoSample && (
            <span className="glass-pill px-2.5 py-1 rounded-full text-[11px] font-medium text-[var(--text-secondary)]">
              Sample Concept
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]">
            {project.industry}
          </span>
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {project.serviceType}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:opacity-80 transition-opacity leading-snug">
            {project.title}
          </h3>
          <span className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center border border-[var(--border-subtle)] group-hover:bg-[#C9F36B] group-hover:text-[#111318] group-hover:border-[#C9F36B] transition-all duration-200">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
