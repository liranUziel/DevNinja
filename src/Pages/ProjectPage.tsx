import type { ProjectItem } from '../data/content';

import { BackBar } from '../components/BackBar';
import { TechTagRect } from '../components/TechTagRect';
import { PrevNextNav } from '../components/PrevNextNav';
import { getProjects } from '../data/content';
import { Link } from '../router';
import { CodeBlock } from '../components/CodeBlock';
import { ProjectCard } from '../components/ProjectCard';


interface ProjectPageProps { project: ProjectItem; }

export function ProjectPage({ project }: ProjectPageProps){
    
    const allProjects = getProjects();

    const relatedProjects = allProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 2);

    return (
        <article className="max-w-[1140px] mx-auto px-6 py-14 md:py-20">
            <BackBar backTo="/projects" backLabel="Portfolio Index" crumb={project.title}>
                <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
                <span className="opacity-65">
                    {project.client} · Updated {project.updatedAt}
                </span>
                </div>
            </BackBar>

            {/* Top: Large H1 and Color-Coded Rectangular Tech Tags */}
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
            </header>

            {/* Bottom: Narrow Centralized Reading Column (max-width: 720px) for Architectural Breakdowns */}
            <div className="max-w-[720px] mx-auto space-y-14">
                {/* Classic Editorial Benchmark Table */}
                <section className="py-6 border-y border-line">
                <div className="font-mono text-xs opacity-60 mb-5">
                    Verified Production Benchmarks — {project.impactMetric}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {project.benchmarks.map((bm) => (
                    <div key={bm.label}>
                        <div className="text-xs mb-1 text-subtle">
                        {bm.label}
                        </div>
                        <div className="font-mono text-2xl font-semibold tabular-nums">
                        {bm.value}
                        </div>
                        <div className="font-mono text-xs mt-1 tabular-nums text-accent">
                        {bm.delta}
                        </div>
                    </div>
                    ))}
                </div>
                </section>

                {/* Executive Architecture Summary */}
                <section className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
                    Architectural Overview
                </h2>
                <p className="text-base leading-[1.75] text-muted">
                    {project.architectureSummary}
                </p>
                </section>

                {/* Deep-Dive Architectural Sections + Syntax-Highlighted Code Blocks */}
                {project.sections.map((sec) => (
                <section key={sec.heading} className="space-y-4">
                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight">
                    {sec.heading}
                    </h3>
                    {sec.paragraphs.map((p, i) => (
                    <p
                        key={i}
                        className="text-base leading-[1.75] text-muted"
                    >
                        {p}
                    </p>
                    ))}

                    {sec.codeBlock && (
                        <CodeBlock
                            code={sec.codeBlock.code}
                            language={sec.codeBlock.language}
                            title={sec.codeBlock.filename}
                            caption={sec.codeBlock.caption}
                        />
                    )}
                </section>
                ))}

                <PrevNextNav items={allProjects} currentId={project.id} basePath="/projects" noun="Case Study" />

                {/* Continue Exploring Other Case Studies */}
                <footer className="pt-2">
                <div className="flex items-center justify-between mb-6">
                    <h4 className="font-display text-base font-semibold">
                    Further Architectural Case Studies
                    </h4>
                    <Link to="/projects" className="font-mono text-xs hover:underline text-accent">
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