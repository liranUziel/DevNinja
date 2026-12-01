import type { ProjectItem } from '../data/content';

import { BackBar } from '../components/BackBar';
import { TechTagRect } from '../components/TechTagRect';
import { PrevNextNav } from '../components/PrevNextNav';
import { getProjects } from '../data/content';
import { Link } from '../router';
import { CodeBlock } from '../components/CodeBlock';
import { RichText } from '../components/RichText';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectPageProps {
  project: ProjectItem;
}

/**
 * A project's own page, at `/projects/<id>`: the back bar, the tags and the
 * title, the benchmarks, the overview, the deep-dive sections with their
 * code, then links to the previous and the next project, and two more
 * projects.
 */
export function ProjectPage({ project }: ProjectPageProps) {
  const allProjects = getProjects();

  const relatedProjects = allProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 2);

  return (
    <article className="max-w-[1140px] mx-auto px-6 py-14 md:py-20">
      <BackBar
        backTo="/projects"
        backLabel="Portfolio Index"
        crumb={project.title}
      >
        <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
          <span className="opacity-65">
            {project.category} · Updated {project.updatedAt}
          </span>
        </div>
      </BackBar>

      <header className="mb-12">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {project.tags.map((tag) => (
            <TechTagRect key={tag} tag={tag} />
          ))}
        </div>

        <h1
          className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-5"
          style={{ textWrap: 'balance' }}
        >
          {project.title}
        </h1>

                <p className="text-base sm:text-lg max-w-3xl leading-relaxed text-muted">
          {project.shortDescription}
        </p>

        {(project.repoUrl || project.liveUrl) && (
          <div className="flex flex-wrap items-center gap-3 mt-8">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap bg-accent text-on-accent hover:bg-accent-hover"
              >
                Open the live site
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg text-sm font-medium border whitespace-nowrap border-line-strong text-ink hover:border-ink"
              >
                View the code
              </a>
            )}
          </div>
        )}
      </header>

      <div className="max-w-[720px] mx-auto space-y-14">
        {project.architectureSummary && (
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
              Overview
            </h2>
            <p className="text-base leading-[1.75] text-muted">
              {project.architectureSummary}
            </p>
          </section>
        )}

        <RichText value={project.body} />

        <PrevNextNav
          items={allProjects}
          currentId={project.id}
          basePath="/projects"
          noun="Case Study"
        />

        <footer className="pt-2">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-display text-base font-semibold">
              Further Architectural Case Studies
            </h4>
            <Link
              to="/projects"
              className="font-mono text-xs hover:underline text-accent"
            >
              Complete Archive ({allProjects.length})
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedProjects.map((related) => (
              <ProjectCard key={related.id} project={related} />
            ))}
          </div>
        </footer>
      </div>
    </article>
  );
}
