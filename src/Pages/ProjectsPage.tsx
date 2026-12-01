import { useState } from 'react';
import { Search } from 'lucide-react';
import { ButtonGroup } from '../components/ButtonGroup';
import { Container } from '../components/Container';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { TechTagRect } from '../components/TechTagRect';
import { getProjects } from '../data/content';

/**
 * The Projects page: every project, with three filters that work together:
 * the category buttons, the stack tags and the search box.
 */
export const ProjectsPage = () => {
  const [category, setCategory] = useState('All');
  const [tag, setTag] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const projects = getProjects();
  // The category buttons, made from the projects' own categories. 'All'
  // turns the category filter off.
  const categories = [
    'All',
    ...new Set(projects.map((project) => project.category)),
  ];
  const allTags = [...new Set(projects.flatMap((project) => project.tags))];
  const query = search.trim().toLowerCase();

  // A project is shown only if it passes all three filters. A filter that's
  // off ('All', no tag, an empty search) lets every project through.
  const shown = projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    const matchesTag = !tag || project.tags.includes(tag);
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.shortDescription.toLowerCase().includes(query) ||
      project.tags.some((t) => t.toLowerCase().includes(query));
    return matchesCategory && matchesTag && matchesSearch;
  });

  const resetFilters = () => {
    setCategory('All');
    setTag(null);
    setSearch('');
  };
  return (
    <main className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-current/10">
          <SectionHeading
            as="h1"
            kicker={`I. Complete Works Archive · ${shown.length} of ${projects.length} Systems`}
            title="Selected Engineering"
            italic="Portfolio"
          />
          <ButtonGroup
            label="Filter projects by category"
            options={categories}
            selected={category}
            onSelect={setCategory}
          />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-xs opacity-55 mr-1.5">
              Filter by Stack:
            </span>
            {allTags.map((t) => (
              <TechTagRect
                key={t}
                tag={t}
                active={tag === t}
                onClick={() => setTag(tag === t ? null : t)}
              />
            ))}
            {tag && (
              <button
                type="button"
                onClick={() => setTag(null)}
                className="ml-2 font-mono text-xs underline opacity-70 hover:opacity-100 cursor-pointer"
              >
                Clear ({tag})
              </button>
            )}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search systems or tags..."
              aria-label="Search portfolio projects"
              className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs font-mono border outline-none transition-colors bg-surface border-line focus:border-accent"
            />
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="p-12 rounded-xl border text-center space-y-3 bg-surface border-line">
            <div className="font-display text-lg font-semibold">
              No matching systems found
            </div>
            <p className="text-xs font-mono opacity-65">
              Try clearing the active tag or search query.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg text-xs font-mono cursor-pointer bg-accent text-on-accent font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shown.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </Container>
    </main>
  );
};
