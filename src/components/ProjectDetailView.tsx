import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { LiveProjectSandbox } from './LiveProjectSandbox';
import { TechTagRect } from './TechTagRect';

interface ProjectDetailViewProps {
  project: ProjectItem;
  isLight: boolean;
  onBack: () => void;
  onSelectProject: (project: ProjectItem) => void;
  allProjects: ProjectItem[];
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  isLight,
  onBack,
  onSelectProject,
  allProjects,
}) => {
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  const handleCopyCode = (filename: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedFile(filename);
    setTimeout(() => setCopiedFile(null), 1800);
  };

  const renderHighlightedCode = (code: string) => {
    const lines = code.split('\n');
    return lines.map((line, lineIdx) => {
      const isComment = line.trim().startsWith('//');
      return (
        <div key={lineIdx} className="table-row">
          <span className="table-cell pr-5 select-none text-right opacity-30 tabular-nums text-xs">
            {lineIdx + 1}
          </span>
          <span
            className={`table-cell whitespace-pre ${
              isComment ? 'text-emerald-400/90 italic' : 'text-zinc-100'
            }`}
          >
            {line}
          </span>
        </div>
      );
    });
  };

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0
      ? allProjects[currentIndex - 1]
      : allProjects[allProjects.length - 1];
  const nextProject =
    currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : allProjects[0];

  const relatedProjects = allProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 2);

  return (
    <article className="max-w-[1140px] mx-auto px-6 py-14 md:py-20">
      {/* Top Breadcrumb & Back Navigation */}
      <div className="mb-10 pb-6 border-b border-current/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <button
            type="button"
            onClick={onBack}
            className={`inline-flex items-center gap-2 font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isLight
                ? 'text-slate-600 hover:text-[#0D6EFD]'
                : 'text-zinc-400 hover:text-[#4D96FF]'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Portfolio Index</span>
          </button>
          <span aria-hidden="true" className="opacity-35">
            /
          </span>
          <span className="font-mono text-xs opacity-75 truncate max-w-[240px]">
            {project.title}
          </span>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
          <span className="opacity-65">
            {project.client} · Updated {project.updatedAt}
          </span>
        </div>
      </div>

      {/* Top: Large H1 and Color-Coded Rectangular Tech Tags */}
      <header className="mb-12">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {project.tags.map((tag) => (
            <TechTagRect key={tag} tag={tag} isLight={isLight} />
          ))}
        </div>

        <h1
          className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-5"
          style={{ textWrap: 'balance' }}
        >
          {project.title}
        </h1>

        <p
          className={`text-base sm:text-lg max-w-3xl leading-relaxed ${
            isLight ? 'text-slate-600' : 'text-zinc-300'
          }`}
        >
          {project.shortDescription}
        </p>
      </header>

      {/* Middle: Prominent 16:9 Container for Live Demo */}
      <section className="mb-16" aria-label="Interactive Live Preview">
        <LiveProjectSandbox project={project} isLight={isLight} />
      </section>

      {/* Bottom: Narrow Centralized Reading Column (max-width: 720px) for Architectural Breakdowns */}
      <div className="max-w-[720px] mx-auto space-y-14">
        {/* Classic Editorial Benchmark Table */}
        <section
          className={`py-6 border-y ${
            isLight ? 'border-slate-200' : 'border-white/10'
          }`}
        >
          <div className="font-mono text-xs opacity-60 mb-5">
            Verified Production Benchmarks — {project.impactMetric}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {project.benchmarks.map((bm) => (
              <div key={bm.label}>
                <div
                  className={`text-xs mb-1 ${
                    isLight ? 'text-slate-500' : 'text-zinc-400'
                  }`}
                >
                  {bm.label}
                </div>
                <div className="font-mono text-2xl font-semibold tabular-nums">
                  {bm.value}
                </div>
                <div
                  className={`font-mono text-xs mt-1 tabular-nums ${
                    isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
                  }`}
                >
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
          <p
            className={`text-base leading-[1.75] ${
              isLight ? 'text-slate-700' : 'text-zinc-300'
            }`}
          >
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
                className={`text-base leading-[1.75] ${
                  isLight ? 'text-slate-700' : 'text-zinc-300'
                }`}
              >
                {p}
              </p>
            ))}

            {sec.codeBlock && (
              <div className="my-8 rounded-xl overflow-hidden border border-white/10 bg-[#0D1017] text-zinc-100 shadow-sm">
                <div className="flex items-center justify-between px-4 py-3 bg-[#141821] border-b border-white/10 font-mono text-xs">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <span>{sec.codeBlock.filename}</span>
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                    <span className="text-[#4D96FF]">{sec.codeBlock.language}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyCode(sec.codeBlock!.filename, sec.codeBlock!.code)
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 hover:bg-white/15 text-zinc-300 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedFile === sec.codeBlock.filename ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-5 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed">
                  <code className="table w-full">
                    {renderHighlightedCode(sec.codeBlock.code)}
                  </code>
                </pre>

                <div className="px-5 py-2.5 bg-[#10131A] border-t border-white/5 font-mono text-xs text-zinc-400">
                  {sec.codeBlock.caption}
                </div>
              </div>
            )}
          </section>
        ))}

        {/* Sequential Previous / Next Project Stepper */}
        <div
          className={`py-6 border-y flex items-center justify-between gap-4 ${
            isLight ? 'border-slate-200' : 'border-white/10'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              onSelectProject(prevProject);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-left group cursor-pointer"
          >
            <div className="font-mono text-[11px] opacity-55 flex items-center gap-1 mb-1">
              <ArrowLeft className="w-3 h-3" />
              <span>Previous Case Study</span>
            </div>
            <div
              className={`font-display text-sm font-semibold transition-colors ${
                isLight
                  ? 'group-hover:text-[#0D6EFD]'
                  : 'group-hover:text-[#4D96FF]'
              }`}
            >
              {prevProject.title}
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectProject(nextProject);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-right group cursor-pointer"
          >
            <div className="font-mono text-[11px] opacity-55 flex items-center justify-end gap-1 mb-1">
              <span>Next Case Study</span>
              <ArrowRight className="w-3 h-3" />
            </div>
            <div
              className={`font-display text-sm font-semibold transition-colors ${
                isLight
                  ? 'group-hover:text-[#0D6EFD]'
                  : 'group-hover:text-[#4D96FF]'
              }`}
            >
              {nextProject.title}
            </div>
          </button>
        </div>

        {/* Continue Exploring Other Case Studies */}
        <footer className="pt-2">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-display text-base font-semibold">
              Further Architectural Case Studies
            </h4>
            <button
              type="button"
              onClick={onBack}
              className={`font-mono text-xs hover:underline cursor-pointer ${
                isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
              }`}
            >
              Complete Archive ({allProjects.length})
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedProjects.map((next) => (
              <div
                key={next.id}
                onClick={() => {
                  onSelectProject(next);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-5 rounded-xl text-left transition-all duration-150 hover:-translate-y-0.5 cursor-pointer border ${
                  isLight
                    ? 'bg-white border-slate-200/90 hover:border-slate-300 shadow-xs'
                    : 'bg-[#1E1E1E] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                  {next.tags.map((tag) => (
                    <TechTagRect key={tag} tag={tag} isLight={isLight} />
                  ))}
                </div>
                <div className="font-display font-semibold text-base mb-1.5 flex items-center justify-between">
                  <span>{next.title}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50 shrink-0" />
                </div>
                <p
                  className={`text-xs leading-relaxed line-clamp-2 ${
                    isLight ? 'text-slate-600' : 'text-zinc-400'
                  }`}
                >
                  {next.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </footer>
      </div>
    </article>
  );
};
