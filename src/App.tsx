/**
 * @license
 * MIT License
 * Copyright (c) 2024 Dev Ninja
 */
import React, { useState, useRef, useEffect } from 'react';

import {
  ArrowRight,
  Download,
  Menu,
  X,
  Search,
} from 'lucide-react';
import {
  ThemeMode,
  PhosphorColor,
} from './data/portfolioData';
import { TerminalMode } from './components/TerminalMode';
import { ProjectDetailView } from './components/ProjectDetailView';
import { BlogDetailView } from './components/BlogDetailView';
import { TechTagRect } from './components/TechTagRect';
import Pagenotfound from './PageNotFound/pagenotfound.jsx';
import { Container } from './components/Container';
import { SectionHeading } from './components/SectionHeading.js';

import ProjectCard from './components/ProjectCard';
import { ButtonGroup } from './components/ButtonGroup.js';
import BlogRow from './components/BlogRow';

import { getProjects, getProject, getPosts, getPost, getAboutBlocks } from './data/content';
import { Link, navigate, usePath } from './router';
import { AboutGrid } from './components/AboutGrid.js';
import { ContactSection } from './components/ContactSection';
import { Hero } from './components/Hero.js';
import { ThemeToggle } from './Layout/ThemeToggle.js';

import { MobileMenu } from './Layout/MobileMenu';
import { NAV_LINKS, isCurrent } from './Layout/navLinks';
import { Header } from './Layout/Header.js';
import { Footer } from './Layout/Footer.js';
import HomePage from './Pages/HomePage.js';

type ActivePage = 'home' | 'portfolio' | 'blog' | 'about' | 'notfound';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
];

function readSavedTheme():ThemeMode {
  try {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }
  } catch (e) {
    // Storage is blocked (some private windows): use the default.
  }
  return 'dark';
}

export default function App() {
  // 1. Strict 3-Mode Theme Architecture (Dark Mode is Default State: (    O))
  const [theme, setTheme] = useState<ThemeMode>(readSavedTheme);
  const [phosphor, setPhosphor] = useState<PhosphorColor>('green');



  // Dark Mode = class="dark" on <html>. index.css swaps every theme colour based on it.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    if (theme === 'terminal') return;
    try {
      localStorage.setItem('theme', theme);
    }catch (e) {
      // Storage is blocked (some private windows): use the default.
    }
  }, [theme]);

  // Page & View State
  const path = usePath();
  const [section,id] = path.split('/').filter(Boolean);
  const selectedProject = section === 'projects' && id ? getProject(id) : null;
  const selectedBlogPost = section === 'blog' && id ? getPost(id) : null;
  let activePage: ActivePage = 'notfound';
  if (!section) activePage = 'home';
  else if (section === 'projects' && !id) activePage = 'portfolio';
  else if (section === 'blog' && !id) activePage = 'blog';
  else if (section === 'about' && !id) activePage = 'about';

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedTechTag, setSelectedTechTag] = useState<string | null>(null);
  const [projectSearch, setProjectSearch] = useState('');
  const [blogTopicFilter, setBlogTopicFilter] = useState<string>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  // Consecutive clicks on the right side of the toggle while already in Dark Mode (    O)
  const rightSideDarkClicksRef = useRef<number>(0);

  /**
   * Left side of toggle switch:
   * - When at (O    ) [Light Mode]: don't change, stay at Light Mode
   * - When at (    O) [Dark Mode]: switch mode to Light Mode (O    )
   */
  const handleToggleLeftClick = () => {
    rightSideDarkClicksRef.current = 0;
    if (theme === 'dark') {
      setTheme('light');
    }
  };

  /**
   * Right side of toggle switch:
   * - When at (O    ) [Light Mode]: switch mode to Dark Mode (    O)
   * - When at (    O) [Dark Mode]: don't change, stay at Dark Mode;
   *   if clicked 3 times in a row on the right side while in Dark Mode, move to Terminal Mode!
   */
  const handleToggleRightClick = () => {
    if (theme === 'light') {
      rightSideDarkClicksRef.current = 0;
      setTheme('dark');
      return;
    }

    if (theme === 'dark') {
      rightSideDarkClicksRef.current += 1;
      if (rightSideDarkClicksRef.current >= 3) {
        rightSideDarkClicksRef.current = 0;
        setTheme('terminal');
        setMobileMenuOpen(false);
      }
    }
  };

  // Unmount standard UI completely when in Terminal Mode
  if (theme === 'terminal') {
    return (
      <TerminalMode
        phosphor={phosphor}
        onChangePhosphor={setPhosphor}
        onExit={() => {
          rightSideDarkClicksRef.current = 0;
          setTheme('dark');
        }}
      />
    );
  }

  const isLight = theme === 'light';

  // Sort by updatedAt descending so the latest 3 created/updated items appear on Home
  const sortedProjects = getProjects();
  const latestThreeProjects = sortedProjects.slice(0, 3);

  const allUniqueTechTags = Array.from(
    new Set(sortedProjects.flatMap((p) => p.tags))
  );

  const filteredAllProjects = sortedProjects.filter((p) => {
    const matchesCategory =
      categoryFilter === 'All' || p.category === categoryFilter;
    const matchesTag = !selectedTechTag || p.tags.includes(selectedTechTag);
    const matchesSearch =
      !projectSearch.trim() ||
      p.title.toLowerCase().includes(projectSearch.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(projectSearch.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(projectSearch.toLowerCase()));
    return matchesCategory && matchesTag && matchesSearch;
  });

  const sortedBlogs = getPosts();

  const latestThreeBlogs = sortedBlogs.slice(0, 3);

  const allBlogTopics = [
    'All',
    ...Array.from(new Set(sortedBlogs.map((b) => b.topic))),
  ];

  const filteredAllBlogs =
    blogTopicFilter === 'All'
      ? sortedBlogs
      : sortedBlogs.filter((b) => b.topic === blogTopicFilter);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) return;
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setTimeout(() => setContactSent(false), 4000);
  };

  


  return (
    <div className="min-h-screen transition-colors duration-200">
      {/* Top Navigation Bar — Sticky Glassmorphism + Classic 3-Zone Contract */}
      <Header theme={theme} onThemeChange={setTheme} />

      {/* Main Content Area: Project Detail View OR Blog Detail View (/blogs?blog_id=...) OR Page Views */}
      {selectedProject ? (
        <ProjectDetailView
          project={selectedProject}
          onBack={() => navigate('/projects')}
          onSelectProject={(project) => navigate(`/projects/${project.id}`)}
          allProjects={sortedProjects}
        />
      ) : selectedBlogPost ? (
        <BlogDetailView
          post={selectedBlogPost}
          onBack={() => navigate('/blog')}
          onSelectPost={(post) => navigate(`/blog/${post.id}`)}
          allPosts={sortedBlogs}
        />
      ) : activePage === 'notfound' ? (
        <Pagenotfound onGoHome={() => navigate('/')} />
      ) : activePage === 'portfolio' ? (
        /* Dedicated Full Portfolio Page (All Projects + Search + Color Rectangular Tag Filters) */
        <main className="py-16 md:py-24">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-current/10">
              <SectionHeading
                as="h1"
                kicker={`I. Complete Works Archive · ${filteredAllProjects.length} of ${sortedProjects.length} Systems`}
                title="Selected Engineering"
                italic="Portfolio"
              />

              <ButtonGroup
                label="Filter projects by category"
                options={['All', 'Systems', 'Creative WebGL', 'Edge Compute']}
                selected={categoryFilter}
                onSelect={setCategoryFilter}
              />
            </div>

            {/* Search & Interactive Color-Based Rectangular Tech Tag Filter Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-12">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-xs opacity-55 mr-1.5">
                  Filter by Stack:
                </span>
                {allUniqueTechTags.map((tag) => (
                  <TechTagRect
                    key={tag}
                    tag={tag}
                    active={selectedTechTag === tag}
                    onClick={() =>
                      setSelectedTechTag((prev) => (prev === tag ? null : tag))
                    }
                  />
                ))}
                {selectedTechTag && (
                  <button
                    type="button"
                    onClick={() => setSelectedTechTag(null)}
                    className="ml-2 font-mono text-xs underline opacity-70 hover:opacity-100 cursor-pointer"
                  >
                    Clear ({selectedTechTag})
                  </button>
                )}
              </div>

              <div className="relative w-full lg:w-64 shrink-0">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-45" />
                <input
                  type="text"
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  placeholder="Search systems or tags..."
                  aria-label="Search portfolio projects"
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs font-mono border outline-none transition-colors bg-surface border-line focus:border-accent"
                />
              </div>
            </div>

            {filteredAllProjects.length === 0 ? (
              <div className="p-12 rounded-xl border text-center space-y-3 bg-surface border-line">
                <div className="font-display text-lg font-semibold">
                  No matching systems found
                </div>
                <p className="text-xs font-mono opacity-65">
                  Try clearing the active tag or search query.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter('All');
                    setSelectedTechTag(null);
                    setProjectSearch('');
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-mono cursor-pointer bg-accent text-on-accent font-semibold"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAllProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </Container>
        </main>
      ) : activePage === 'blog' ? (
        /* Dedicated Full Blog Page (All Blog Posts + Topic Filtering) */
        <main className="py-16 md:py-24">
          <Container>
            <div className="mb-10 pb-8 border-b border-current/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="font-mono text-xs mb-3 text-subtle">
                  II. Engineering Journal · {filteredAllBlogs.length} Published
                  Dispatches
                </div>
                <h1
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  Technical Essays &amp;{' '}
                  <span className="font-serif italic font-normal">
                    Field Notes
                  </span>
                </h1>
                <p className="text-base max-w-2xl leading-relaxed text-muted">
                  Long-form writing on lock-free Rust data structures, 120Hz
                  WebGPU rendering pipelines, and deterministic simulation
                  testing.
                </p>
              </div>

              <ButtonGroup
                label="Filter blog posts by topic"
                options={allBlogTopics}
                selected={blogTopicFilter}
                onSelect={setBlogTopicFilter}
              />
            </div>

            <div className="divide-y divide-current/10">
              {filteredAllBlogs.map((post) => (
                <BlogRow key={post.id} post={post} />
              ))}
            </div>
          </Container>
        </main>
      ) : activePage === 'about' ? (
        /* Dedicated About Me & Contact Page */
        <main className="py-16 md:py-24 space-y-20">
          <Container>
            <section>
              <div className="mb-12 pb-10 border-b border-current/10">
                <div className="font-mono text-xs mb-3 text-subtle">
                  III. Profile &amp; Studio
                </div>
                <h1
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  About Dev Ninja &amp;{' '}
                  <span className="font-serif italic font-normal">
                    Philosophy
                  </span>
                </h1>
              </div>

            <AboutGrid />
            </section>
          </Container>
        </main>
      ) : (
        /* Main Home Page: Classic Editorial Hero + Latest 3 Projects + Latest 3 Blogs + About + Contact */
        <main id="top">
          {/* 1. Classic Editorial Hero Section */}
          
          <HomePage />
        </main>
      )}

      {/* Clean Classic Editorial Footer */}
      <Footer />
    </div>
  );
}