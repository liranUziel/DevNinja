import type { ProjectItem } from '../data/content';
import { Link } from '../router';
import { ResilientImage } from './ResilientImage';
import { TechTagRect } from './TechTagRect';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectItem;
}

/**
 * A project's card in the project lists: the thumbnail, the tech tags, the
 * title, a three-line description, then the client and the update date. The
 * whole card is one link to the project's page.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="group rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 border bg-surface border-line hover:border-line-strong shadow-xs hover:shadow-lg"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-current/5">
        <ResilientImage
          src={project.thumbnail}
          alt={project.thumbnailAlt || project.title}
          fallbackTitle={project.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
            {project.tags.map((tag) => (
              <TechTagRect key={tag} tag={tag} />
            ))}
          </div>

          <h3 className="font-display text-lg font-semibold tracking-tight mb-2.5 flex items-start justify-between gap-3">
            <span>{project.title}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </h3>

          <p className="text-sm leading-relaxed line-clamp-3 text-muted">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums border-line text-subtle">
          <span className="truncate">{project.category}</span>
          <span className="shrink-0 opacity-75">
            Updated {project.updatedAt}
          </span>
        </div>
      </div>
    </Link>
  );
}
