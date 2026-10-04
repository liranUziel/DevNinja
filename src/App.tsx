/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Send,
  CheckCircle2,
  Menu,
  X,
  Copy,
  Check,
  Search,
} from 'lucide-react';
import {
  PROJECTS,
  BLOG_POSTS,
  ABOUT_MASONRY,
  ThemeMode,
  PhosphorColor,
  ProjectItem,
  BlogPost,
} from './data/portfolioData';
import { TerminalMode } from './components/TerminalMode';
import { ProjectDetailView } from './components/ProjectDetailView';
import { BlogDetailView } from './components/BlogDetailView';
import { ResilientImage } from './components/ResilientImage';
import { ResumeModal } from './components/InteractiveModals';
import { TechTagRect } from './components/TechTagRect';
import Pagenotfound from './PageNotFound/pagenotfound.jsx';

type ActivePage = 'home' | 'portfolio' | 'blog' | 'about' | 'notfound';
type CategoryFilter = 'All' | 'Systems' | 'Creative WebGL' | 'Edge Compute';

export default function App() {
  // 1. Strict 3-Mode Theme Architecture (Dark Mode is Default State: (    O))
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [phosphor, setPhosphor] = useState<PhosphorColor>('green');

  // Page & View State
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(
    null
  );
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [selectedTechTag, setSelectedTechTag] = useState<string | null>(null);
  const [projectSearch, setProjectSearch] = useState('');
  const [blogTopicFilter, setBlogTopicFilter] = useState<string>('All');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  // Consecutive clicks on the right side of the toggle while already in Dark Mode (    O)
  const rightSideDarkClicksRef = useRef<number>(0);

  // Parse URL (/blogs?blog_id=... or /blogs?blod_id=... or /portfolio?project_id=...) on mount & popstate
  useEffect(() => {
    const syncStateFromUrl = () => {
      const path = window.location.pathname.toLowerCase();
      const params = new URLSearchParams(window.location.search);
      const blogIdParam = params.get('blog_id') || params.get('blod_id');
      const projectIdParam = params.get('project_id');

      if (blogIdParam) {
        const foundBlog = BLOG_POSTS.find(
          (b) => b.id.toLowerCase() === blogIdParam.toLowerCase()
        );
        if (foundBlog) {
          setSelectedBlogPost(foundBlog);
          setSelectedProject(null);
          setActivePage('blog');
          return;
        } else {
          setSelectedBlogPost(null);
          setSelectedProject(null);
          setActivePage('notfound');
          return;
        }
      }

      if (projectIdParam) {
        const foundProject = PROJECTS.find(
          (p) => p.id.toLowerCase() === projectIdParam.toLowerCase()
        );
        if (foundProject) {
          setSelectedProject(foundProject);
          setSelectedBlogPost(null);
          setActivePage('portfolio');
          return;
        } else {
          setSelectedBlogPost(null);
          setSelectedProject(null);
          setActivePage('notfound');
          return;
        }
      }

      setSelectedBlogPost(null);
      setSelectedProject(null);

      if (path === '/' || path === '' || path === '/home') {
        setActivePage('home');
      } else if (path === '/blogs' || path === '/blog') {
        setActivePage('blog');
      } else if (path === '/portfolio' || path === '/projects') {
        setActivePage('portfolio');
      } else if (path === '/about') {
        setActivePage('about');
      } else {
        setActivePage('notfound');
      }
    };

    syncStateFromUrl();
    window.addEventListener('popstate', syncStateFromUrl);
    return () => window.removeEventListener('popstate', syncStateFromUrl);
  }, []);

  const openBlogPostPage = (post: BlogPost) => {
    setSelectedProject(null);
    setSelectedBlogPost(post);
    setActivePage('blog');
    setMobileMenuOpen(false);
    const nextUrl = `/blogs?blog_id=${encodeURIComponent(post.id)}`;
    window.history.pushState({ blogId: post.id }, '', nextUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProjectPage = (project: ProjectItem) => {
    setSelectedBlogPost(null);
    setSelectedProject(project);
    setActivePage('portfolio');
    setMobileMenuOpen(false);
    const nextUrl = `/portfolio?project_id=${encodeURIComponent(project.id)}`;
    window.history.pushState({ projectId: project.id }, '', nextUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchPage = (page: ActivePage, scrollTargetId?: string) => {
    setSelectedProject(null);
    setSelectedBlogPost(null);
    setActivePage(page);
    setMobileMenuOpen(false);

    const urlMap: Record<ActivePage, string> = {
      home: '/',
      portfolio: '/portfolio',
      blog: '/blogs',
      about: '/about',
      notfound: '/404',
    };
    window.history.pushState({ page }, '', urlMap[page]);

    requestAnimationFrame(() => {
      if (scrollTargetId) {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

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
  const sortedProjects = [...PROJECTS].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );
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

  const sortedBlogs = [...BLOG_POSTS].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );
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

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('alex@devninja.dev');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const renderProjectCard = (project: ProjectItem) => (
    <article
      key={project.id}
      onClick={() => openProjectPage(project)}
      className={`group rounded-xl overflow-hidden flex flex-col cursor-pointer transition-all duration-200 hover:-translate-y-1 border ${
        isLight
          ? 'bg-[#FFFFFF] border-slate-200/90 hover:border-slate-300 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-[0_16px_32px_-12px_rgba(15,23,42,0.1)]'
          : 'bg-[#1E1E1E] border-white/[0.08] hover:border-white/20 hover:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.6)]'
      }`}
    >
      {/* 16:9 Thumbnail Area at the Top */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-current/5">
        <ResilientImage
          src={project.thumbnail}
          alt={project.title}
          fallbackTitle={project.title}
          isLight={isLight}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Card Body: Color-Coded Rectangular Tech Tags, H3 Title, 3-Line Description */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
            {project.tags.map((tag) => (
              <TechTagRect
                key={tag}
                tag={tag}
                isLight={isLight}
                active={selectedTechTag === tag}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTechTag((prev) => (prev === tag ? null : tag));
                  if (activePage !== 'portfolio' || selectedProject) {
                    switchPage('portfolio');
                  }
                }}
              />
            ))}
          </div>

          <h3 className="font-display text-lg font-semibold tracking-tight mb-2.5 flex items-start justify-between gap-3">
            <span>{project.title}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </h3>

          <p
            className={`text-sm leading-relaxed line-clamp-3 ${
              isLight ? 'text-slate-600' : 'text-zinc-400'
            }`}
          >
            {project.shortDescription}
          </p>
        </div>

        <div
          className={`mt-6 pt-4 border-t flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums ${
            isLight
              ? 'border-slate-100 text-slate-500'
              : 'border-white/[0.06] text-zinc-400'
          }`}
        >
          <span className="truncate">{project.client}</span>
          <span className="shrink-0 opacity-75">Updated {project.updatedAt}</span>
        </div>
      </div>
    </article>
  );

  const renderBlogRow = (post: BlogPost) => (
    <article
      key={post.id}
      onClick={() => openBlogPostPage(post)}
      className="py-9 first:pt-0 last:pb-0 group cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
    >
      {/* 4:3 Thumbnail on the Left (4 columns on desktop) */}
      <div className="md:col-span-4 aspect-[4/3] rounded-lg overflow-hidden border border-current/10 bg-slate-900">
        <ResilientImage
          src={post.thumbnail}
          alt={post.title}
          fallbackTitle={post.topic}
          isLight={isLight}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Right Side: Monospace Subtitle/Date, Classic Title, and Excerpt (8 columns on desktop) */}
      <div className="md:col-span-8 space-y-2.5">
        <div
          className={`font-mono text-xs tabular-nums ${
            isLight ? 'text-slate-500' : 'text-zinc-400'
          }`}
        >
          {post.subtitle}
        </div>

        <h3
          className={`font-display text-xl sm:text-2xl font-semibold tracking-tight transition-colors ${
            isLight
              ? 'group-hover:text-[#0D6EFD]'
              : 'group-hover:text-[#4D96FF]'
          }`}
          style={{ textWrap: 'balance' }}
        >
          {post.title}
        </h3>

        <p
          className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
            isLight ? 'text-slate-600' : 'text-zinc-400'
          }`}
        >
          {post.excerpt}
        </p>

        <a
          href={`/blogs?blog_id=${encodeURIComponent(post.id)}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            openBlogPostPage(post);
          }}
          className={`pt-1 inline-flex items-center gap-1.5 font-mono text-xs transition-colors ${
            isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
          }`}
        >
          <span>Read Article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isLight
          ? 'bg-[#F8F9FA] text-[#212529]'
          : 'bg-[#121212] text-[#F8F9FA] tracking-[0.01em]'
      }`}
    >
      {/* Top Navigation Bar — Sticky Glassmorphism + Classic 3-Zone Contract */}
      <header
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
          isLight
            ? 'bg-[#F8F9FA]/85 border-slate-200/80'
            : 'bg-[#121212]/85 border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1180px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Clean Single-Element Brand Wordmark — Dev Ninja */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              switchPage('home');
            }}
            className="font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 focus:outline-none"
          >
            Dev Ninja
          </a>

          {/* Zone 2: 4 Clean Classic Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-9 text-sm font-medium"
            aria-label="Primary Navigation"
          >
            {(
              [
                { id: 'home', label: 'Home', href: '/' },
                { id: 'portfolio', label: 'Portfolio', href: '/portfolio' },
                { id: 'blog', label: 'Blog', href: '/blogs' },
                { id: 'about', label: 'About', href: '/about' },
              ] as { id: ActivePage; label: string; href: string }[]
            ).map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    switchPage(item.id);
                  }}
                  className={`relative py-1.5 whitespace-nowrap transition-colors ${
                    isActive
                      ? isLight
                        ? 'text-[#212529] font-semibold'
                        : 'text-[#F8F9FA] font-semibold'
                      : isLight
                      ? 'text-slate-500 hover:text-[#212529]'
                      : 'text-zinc-400 hover:text-[#F8F9FA]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                        isLight ? 'bg-[#0D6EFD]' : 'bg-[#4D96FF]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Classic "Download Resume" Button & Dual-Side Toggle Switch (O    ) <-> (    O) */}
          <div className="flex items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsResumeModalOpen(true)}
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                isLight
                  ? 'bg-[#0D6EFD] text-white hover:bg-blue-700'
                  : 'bg-[#4D96FF] text-slate-950 font-semibold hover:bg-blue-400'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </button>

            {/* Classic Precision Toggle Switch: (O    ) for Light Mode, (    O) for Dark Mode */}
            <div
              role="group"
              aria-label="Theme Toggle Switch: Left side for Light Mode (O    ), Right side for Dark Mode (    O)"
              className={`relative inline-flex items-center w-[76px] h-8 rounded-full border font-mono text-[11px] select-none overflow-hidden transition-colors ${
                isLight
                  ? 'bg-slate-100 border-slate-300 text-[#212529]'
                  : 'bg-[#1E1E1E] border-white/15 text-[#F8F9FA]'
              }`}
            >
              {/* Sliding Knob O */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-1 bottom-1 w-6 rounded-full flex items-center justify-center font-semibold transition-transform duration-200 ${
                  isLight
                    ? 'translate-x-1 bg-[#0D6EFD] text-white shadow-xs'
                    : 'translate-x-[46px] bg-[#4D96FF] text-slate-950'
                }`}
              >
                O
              </div>

              {/* Left Clickable Half: (O    ) */}
              <button
                type="button"
                onClick={handleToggleLeftClick}
                title={
                  isLight
                    ? 'Light Mode active (O    )'
                    : 'Click left side to switch to Light Mode (O    )'
                }
                aria-label="Light mode left toggle side"
                className="relative z-10 w-1/2 h-full flex items-center justify-start pl-2 cursor-pointer focus:outline-none"
              >
                <span className="opacity-35">(</span>
              </button>

              {/* Right Clickable Half: (    O) */}
              <button
                type="button"
                onClick={handleToggleRightClick}
                title="Dark Mode"
                aria-label="Dark mode right toggle side"
                className="relative z-10 w-1/2 h-full flex items-center justify-end pr-2 cursor-pointer focus:outline-none"
              >
                <span className="opacity-35">)</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center border border-current/15 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden px-6 py-4 border-t space-y-3 ${
              isLight
                ? 'bg-[#F8F9FA] border-slate-200'
                : 'bg-[#121212] border-white/10'
            }`}
          >
            <div className="flex flex-col space-y-2 text-sm font-medium">
              {(['home', 'portfolio', 'blog', 'about'] as ActivePage[]).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => switchPage(page)}
                    className={`text-left py-1.5 capitalize cursor-pointer ${
                      activePage === page
                        ? isLight
                          ? 'text-[#0D6EFD] font-semibold'
                          : 'text-[#4D96FF] font-semibold'
                        : ''
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
            <div className="pt-2 border-t border-current/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsResumeModalOpen(true);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold ${
                  isLight
                    ? 'bg-[#0D6EFD] text-white'
                    : 'bg-[#4D96FF] text-slate-950'
                }`}
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area: Project Detail View OR Blog Detail View (/blogs?blog_id=...) OR Page Views */}
      {selectedProject ? (
        <ProjectDetailView
          project={selectedProject}
          isLight={isLight}
          onBack={() => switchPage('portfolio')}
          onSelectProject={(project) => openProjectPage(project)}
          allProjects={sortedProjects}
        />
      ) : selectedBlogPost ? (
        <BlogDetailView
          post={selectedBlogPost}
          isLight={isLight}
          onBack={() => switchPage('blog')}
          onSelectPost={(post) => openBlogPostPage(post)}
          allPosts={sortedBlogs}
        />
      ) : activePage === 'notfound' ? (
        <Pagenotfound isLight={isLight} onGoHome={() => switchPage('home')} />
      ) : activePage === 'portfolio' ? (
        /* Dedicated Full Portfolio Page (All Projects + Search + Color Rectangular Tag Filters) */
        <main className="max-w-[1180px] mx-auto px-6 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-current/10">
            <div>
              <div
                className={`font-mono text-xs mb-3 ${
                  isLight ? 'text-slate-500' : 'text-zinc-400'
                }`}
              >
                I. Complete Works Archive · {filteredAllProjects.length} of{' '}
                {sortedProjects.length} Systems
              </div>
              <h1
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Selected Engineering{' '}
                <span className="font-serif-classic italic font-normal">
                  Portfolio
                </span>
              </h1>
            </div>

            <div
              className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border ${
                isLight
                  ? 'bg-slate-100 border-slate-200/80'
                  : 'bg-[#1E1E1E] border-white/10'
              }`}
              role="group"
              aria-label="Filter projects by category"
            >
              {(
                [
                  'All',
                  'Systems',
                  'Creative WebGL',
                  'Edge Compute',
                ] as CategoryFilter[]
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    categoryFilter === cat
                      ? isLight
                        ? 'bg-white text-[#212529] shadow-xs font-semibold'
                        : 'bg-white/10 text-white font-semibold'
                      : isLight
                      ? 'text-slate-600 hover:text-slate-900'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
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
                  isLight={isLight}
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
                className={`w-full pl-8 pr-3 py-1.5 rounded-lg text-xs font-mono border outline-none transition-colors ${
                  isLight
                    ? 'bg-white border-slate-200 focus:border-[#0D6EFD]'
                    : 'bg-[#1E1E1E] border-white/10 focus:border-[#4D96FF]'
                }`}
              />
            </div>
          </div>

          {filteredAllProjects.length === 0 ? (
            <div
              className={`p-12 rounded-xl border text-center space-y-3 ${
                isLight
                  ? 'bg-white border-slate-200/80'
                  : 'bg-[#1E1E1E] border-white/10'
              }`}
            >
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
                className={`px-4 py-2 rounded-lg text-xs font-mono cursor-pointer ${
                  isLight
                    ? 'bg-[#0D6EFD] text-white'
                    : 'bg-[#4D96FF] text-slate-950 font-semibold'
                }`}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAllProjects.map(renderProjectCard)}
            </div>
          )}
        </main>
      ) : activePage === 'blog' ? (
        /* Dedicated Full Blog Page (All Blog Posts + Topic Filtering) */
        <main className="max-w-[1180px] mx-auto px-6 py-16 md:py-24">
          <div className="mb-10 pb-8 border-b border-current/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div
                className={`font-mono text-xs mb-3 ${
                  isLight ? 'text-slate-500' : 'text-zinc-400'
                }`}
              >
                II. Engineering Journal · {filteredAllBlogs.length} Published
                Dispatches
              </div>
              <h1
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Technical Essays &amp;{' '}
                <span className="font-serif-classic italic font-normal">
                  Field Notes
                </span>
              </h1>
              <p
                className={`text-base max-w-2xl leading-relaxed ${
                  isLight ? 'text-slate-600' : 'text-zinc-400'
                }`}
              >
                Long-form writing on lock-free Rust data structures, 120Hz
                WebGPU rendering pipelines, and deterministic simulation
                testing.
              </p>
            </div>

            <div
              className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border ${
                isLight
                  ? 'bg-slate-100 border-slate-200/80'
                  : 'bg-[#1E1E1E] border-white/10'
              }`}
              role="group"
              aria-label="Filter blog posts by topic"
            >
              {allBlogTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setBlogTopicFilter(topic)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    blogTopicFilter === topic
                      ? isLight
                        ? 'bg-white text-[#212529] shadow-xs font-semibold'
                        : 'bg-white/10 text-white font-semibold'
                      : isLight
                      ? 'text-slate-600 hover:text-slate-900'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-current/10">
            {filteredAllBlogs.map(renderBlogRow)}
          </div>
        </main>
      ) : activePage === 'about' ? (
        /* Dedicated About Me & Contact Page */
        <main className="max-w-[1180px] mx-auto px-6 py-16 md:py-24 space-y-20">
          <section>
            <div className="mb-12 pb-10 border-b border-current/10">
              <div
                className={`font-mono text-xs mb-3 ${
                  isLight ? 'text-slate-500' : 'text-zinc-400'
                }`}
              >
                III. Profile &amp; Studio
              </div>
              <h1
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                About Dev Ninja &amp;{' '}
                <span className="font-serif-classic italic font-normal">
                  Philosophy
                </span>
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
              {ABOUT_MASONRY.map((block) => {
                if (block.type === 'image') {
                  return (
                    <div
                      key={block.id}
                      className={`${block.spanClass} rounded-xl overflow-hidden flex flex-col justify-between border ${
                        isLight
                          ? 'bg-white border-slate-200/90 shadow-xs'
                          : 'bg-[#1E1E1E] border-white/[0.08]'
                      }`}
                    >
                      <div className="relative flex-1 min-h-[240px] bg-slate-900">
                        <ResilientImage
                          src={block.imageUrl || ''}
                          alt={block.imageAlt || block.title}
                          fallbackTitle={block.title}
                          isLight={isLight}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <div className="font-display font-semibold text-base mb-1">
                          {block.title}
                        </div>
                        <p
                          className={`text-xs leading-relaxed mb-2.5 ${
                            isLight ? 'text-slate-600' : 'text-zinc-400'
                          }`}
                        >
                          {block.imageCaption}
                        </p>
                        {block.metaLine && (
                          <div className="font-mono text-[11px] opacity-55 tabular-nums">
                            {block.metaLine}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={block.id}
                    className={`${block.spanClass} rounded-xl p-7 sm:p-8 flex flex-col justify-between border ${
                      isLight
                        ? 'bg-white border-slate-200/90 shadow-xs'
                        : 'bg-[#1E1E1E] border-white/[0.08]'
                    }`}
                  >
                    <div>
                      {block.kicker && (
                        <div
                          className={`font-mono text-xs mb-2.5 ${
                            isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
                          }`}
                        >
                          {block.kicker}
                        </div>
                      )}
                      <h3
                        className="font-display text-xl font-semibold tracking-tight mb-3"
                        style={{ textWrap: 'balance' }}
                      >
                        {block.title}
                      </h3>
                      <p
                        className={`text-sm sm:text-base leading-relaxed ${
                          isLight ? 'text-slate-600' : 'text-zinc-300'
                        }`}
                      >
                        {block.body}
                      </p>
                    </div>

                    {block.metaLine && (
                      <div
                        className={`mt-6 pt-4 border-t font-mono text-xs ${
                          isLight
                            ? 'border-slate-100 text-slate-500'
                            : 'border-white/[0.08] text-zinc-400'
                        }`}
                      >
                        {block.metaLine}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      ) : (
        /* Main Home Page: Classic Editorial Hero + Latest 3 Projects + Latest 3 Blogs + About + Contact */
        <main id="top">
          {/* 1. Classic Editorial Hero Section */}
          <section
            id="section-home"
            className="max-w-[1180px] mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-8">
                <div
                  className={`font-mono text-xs mb-6 flex flex-wrap items-center gap-2 ${
                    isLight ? 'text-slate-500' : 'text-zinc-400'
                  }`}
                >
                  <span
                    className={isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'}
                  >
                    Dev Ninja
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Full-Stack &amp; Creative Systems Engineer</span>
                  <span aria-hidden="true">·</span>
                  <span>San Francisco</span>
                </div>

                <h1
                  className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] mb-7"
                  style={{ textWrap: 'balance' }}
                >
                  Architecting deterministic systems &amp;{' '}
                  <span className="font-serif-classic italic font-normal">
                    timeless
                  </span>{' '}
                  digital interfaces.
                </h1>

                <p
                  className={`text-base sm:text-lg max-w-2xl leading-[1.7] mb-10 ${
                    isLight ? 'text-slate-600' : 'text-zinc-300'
                  }`}
                >
                  I design and engineer low-latency Rust and Go infrastructure
                  paired with 120fps WebGL and React applications—combining
                  rigorous systems architecture with calm, classic editorial
                  craft.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => switchPage('portfolio')}
                    className={`px-6 py-3 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isLight
                        ? 'bg-[#0D6EFD] text-white hover:bg-blue-700'
                        : 'bg-[#4D96FF] text-slate-950 hover:bg-blue-400'
                    }`}
                  >
                    View Portfolio
                  </button>

                  <button
                    type="button"
                    onClick={() => switchPage('home', 'section-contact')}
                    className={`px-6 py-3 rounded-lg text-sm font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isLight
                        ? 'border-slate-300 text-[#212529] hover:border-[#212529] bg-white'
                        : 'border-white/20 text-[#F8F9FA] hover:border-white/50 bg-transparent'
                    }`}
                  >
                    Contact Me
                  </button>
                </div>
              </div>

              <div
                className={`lg:col-span-4 pt-8 lg:pt-0 lg:pl-10 lg:border-l space-y-6 ${
                  isLight ? 'border-slate-200' : 'border-white/10'
                }`}
              >
                <div className="font-mono text-[11px] opacity-60">
                  VERIFIED PRODUCTION LEDGER
                </div>

                <div className="space-y-5 divide-y divide-current/10">
                  <div className="pt-0">
                    <div className="font-mono text-2xl font-semibold tabular-nums">
                      68%
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        isLight ? 'text-slate-600' : 'text-zinc-400'
                      }`}
                    >
                      P99 Tail Latency Reduction Across 18 Regions
                    </div>
                  </div>

                  <div className="pt-4">
                    <div className="font-mono text-2xl font-semibold tabular-nums">
                      42.8k ops/s
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        isLight ? 'text-slate-600' : 'text-zinc-400'
                      }`}
                    >
                      Lock-Free Raft Consensus Throughput per Core
                    </div>
                  </div>

                  <div className="pt-4">
                    <div className="font-mono text-2xl font-semibold tabular-nums">
                      &lt; 1.85 ms
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        isLight ? 'text-slate-600' : 'text-zinc-400'
                      }`}
                    >
                      4K Audio-Reactive WebGL Frame Budget at 120Hz
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Home Portfolio Preview Section — Shows ONLY the Last 3 Created / Updated Projects */}
          <section
            id="section-portfolio"
            className={`py-20 border-t ${
              isLight ? 'border-slate-200/80' : 'border-white/[0.08]'
            }`}
          >
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 border-b border-current/10">
                <div>
                  <div
                    className={`font-mono text-xs mb-2 ${
                      isLight ? 'text-slate-500' : 'text-zinc-400'
                    }`}
                  >
                    I. Selected Works · Latest 3 Created &amp; Updated
                  </div>
                  <h2
                    className="font-display text-2xl sm:text-4xl font-bold tracking-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Recent Systems &amp;{' '}
                    <span className="font-serif-classic italic font-normal">
                      Case Studies
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => switchPage('portfolio')}
                  className={`inline-flex items-center gap-2 font-mono text-xs font-medium cursor-pointer whitespace-nowrap ${
                    isLight
                      ? 'text-[#0D6EFD] hover:underline'
                      : 'text-[#4D96FF] hover:underline'
                  }`}
                >
                  <span>Full Portfolio ({sortedProjects.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestThreeProjects.map(renderProjectCard)}
              </div>
            </div>
          </section>

          {/* 3. Home Blog Preview Section — Shows ONLY the Last 3 Created / Updated Blogs */}
          <section
            id="section-blog"
            className={`py-20 border-t ${
              isLight ? 'border-slate-200/80' : 'border-white/[0.08]'
            }`}
          >
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-current/10">
                <div>
                  <div
                    className={`font-mono text-xs mb-2 ${
                      isLight ? 'text-slate-500' : 'text-zinc-400'
                    }`}
                  >
                    II. Engineering Journal · Latest 3 Dispatches
                  </div>
                  <h2
                    className="font-display text-2xl sm:text-4xl font-bold tracking-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Recent Architecture{' '}
                    <span className="font-serif-classic italic font-normal">
                      Essays
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => switchPage('blog')}
                  className={`inline-flex items-center gap-2 font-mono text-xs font-medium cursor-pointer whitespace-nowrap ${
                    isLight
                      ? 'text-[#0D6EFD] hover:underline'
                      : 'text-[#4D96FF] hover:underline'
                  }`}
                >
                  <span>All Articles ({sortedBlogs.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="divide-y divide-current/10">
                {latestThreeBlogs.map(renderBlogRow)}
              </div>
            </div>
          </section>

          {/* 4. About Me Section */}
          <section
            id="section-about"
            className={`py-20 border-t ${
              isLight ? 'border-slate-200/80' : 'border-white/[0.08]'
            }`}
          >
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="pb-8 mb-12 border-b border-current/10">
                <div
                  className={`font-mono text-xs mb-2 ${
                    isLight ? 'text-slate-500' : 'text-zinc-400'
                  }`}
                >
                  III. Profile &amp; Hardware Lab
                </div>
                <h2
                  className="font-display text-2xl sm:text-4xl font-bold tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  About Dev Ninja &amp;{' '}
                  <span className="font-serif-classic italic font-normal">
                    Background
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
                {ABOUT_MASONRY.map((block) => {
                  if (block.type === 'image') {
                    return (
                      <div
                        key={block.id}
                        className={`${block.spanClass} rounded-xl overflow-hidden flex flex-col justify-between border ${
                          isLight
                            ? 'bg-white border-slate-200/90 shadow-xs'
                            : 'bg-[#1E1E1E] border-white/[0.08]'
                        }`}
                      >
                        <div className="relative flex-1 min-h-[240px] bg-slate-900">
                          <ResilientImage
                            src={block.imageUrl || ''}
                            alt={block.imageAlt || block.title}
                            fallbackTitle={block.title}
                            isLight={isLight}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-6">
                          <div className="font-display font-semibold text-base mb-1">
                            {block.title}
                          </div>
                          <p
                            className={`text-xs leading-relaxed mb-2.5 ${
                              isLight ? 'text-slate-600' : 'text-zinc-400'
                            }`}
                          >
                            {block.imageCaption}
                          </p>
                          {block.metaLine && (
                            <div className="font-mono text-[11px] opacity-55 tabular-nums">
                              {block.metaLine}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={block.id}
                      className={`${block.spanClass} rounded-xl p-7 sm:p-8 flex flex-col justify-between border ${
                        isLight
                          ? 'bg-white border-slate-200/90 shadow-xs'
                          : 'bg-[#1E1E1E] border-white/[0.08]'
                      }`}
                    >
                      <div>
                        {block.kicker && (
                          <div
                            className={`font-mono text-xs mb-2.5 ${
                              isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
                            }`}
                          >
                            {block.kicker}
                          </div>
                        )}
                        <h3
                          className="font-display text-xl font-semibold tracking-tight mb-3"
                          style={{ textWrap: 'balance' }}
                        >
                          {block.title}
                        </h3>
                        <p
                          className={`text-sm sm:text-base leading-relaxed ${
                            isLight ? 'text-slate-600' : 'text-zinc-300'
                          }`}
                        >
                          {block.body}
                        </p>
                      </div>

                      {block.metaLine && (
                        <div
                          className={`mt-6 pt-4 border-t font-mono text-xs ${
                            isLight
                              ? 'border-slate-100 text-slate-500'
                              : 'border-white/[0.08] text-zinc-400'
                          }`}
                        >
                          {block.metaLine}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 5. Direct Contact Section */}
          <section
            id="section-contact"
            className={`py-20 border-t ${
              isLight ? 'border-slate-200/80' : 'border-white/[0.08]'
            }`}
          >
            <div className="max-w-[1180px] mx-auto px-6">
              <div
                className={`rounded-xl p-8 sm:p-12 border grid grid-cols-1 lg:grid-cols-12 gap-10 ${
                  isLight
                    ? 'bg-white border-slate-200/90 shadow-xs'
                    : 'bg-[#1E1E1E] border-white/[0.08]'
                }`}
              >
                <div className="lg:col-span-5 space-y-4">
                  <div
                    className={`font-mono text-xs ${
                      isLight ? 'text-slate-500' : 'text-zinc-400'
                    }`}
                  >
                    IV. Direct Correspondence
                  </div>
                  <h2
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Initiate a Technical{' '}
                    <span className="font-serif-classic italic font-normal">
                      Conversation
                    </span>
                  </h2>
                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      isLight ? 'text-slate-600' : 'text-zinc-300'
                    }`}
                  >
                    Evaluating Staff/Principal engineering leadership or bespoke
                    systems architecture consulting? Send a note directly or
                    copy my address below.
                  </p>
                  <div className="pt-2 font-mono text-xs space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="opacity-80">alex@devninja.dev</span>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[3px] border text-[11px] cursor-pointer transition-colors ${
                          isLight
                            ? 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
                            : 'bg-white/5 border-white/15 text-zinc-300 hover:bg-white/10'
                        }`}
                      >
                        {emailCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="opacity-75">
                      Location: San Francisco, CA (PST / UTC-8)
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={handleContactSubmit}
                  className="lg:col-span-7 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs mb-1.5 opacity-75"
                      >
                        Name / Organization
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Elena Rostova · Vanguard Cloud"
                        className={`w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors ${
                          isLight
                            ? 'bg-[#F8F9FA] border-slate-300 focus:border-[#0D6EFD]'
                            : 'bg-[#121212] border-white/15 focus:border-[#4D96FF]'
                        }`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs mb-1.5 opacity-75"
                      >
                        Return Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="elena@vanguard.cloud"
                        className={`w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors ${
                          isLight
                            ? 'bg-[#F8F9FA] border-slate-300 focus:border-[#0D6EFD]'
                            : 'bg-[#121212] border-white/15 focus:border-[#4D96FF]'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs mb-1.5 opacity-75"
                    >
                      Project Scope or Role Context
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Sharing context on our distributed systems / creative engineering team..."
                      className={`w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors ${
                        isLight
                          ? 'bg-[#F8F9FA] border-slate-300 focus:border-[#0D6EFD]'
                          : 'bg-[#121212] border-white/15 focus:border-[#4D96FF]'
                      }`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isLight
                          ? 'bg-[#0D6EFD] text-white hover:bg-blue-700'
                          : 'bg-[#4D96FF] text-slate-950 hover:bg-blue-400'
                      }`}
                    >
                      {contactSent ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Dispatch Confirmed</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Dispatch</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Clean Classic Editorial Footer */}
      <footer
        className={`py-10 border-t text-xs font-mono ${
          isLight
            ? 'border-slate-200/80 text-slate-500'
            : 'border-white/[0.08] text-zinc-400'
        }`}
      >
        <div className="max-w-[1180px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} Dev Ninja</span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span>Systems &amp; Interface Architecture</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => switchPage('portfolio')}
              className="hover:underline cursor-pointer"
            >
              Portfolio ({sortedProjects.length})
            </button>
            <button
              type="button"
              onClick={() => switchPage('blog')}
              className="hover:underline cursor-pointer"
            >
              Journal ({sortedBlogs.length})
            </button>
            <button
              type="button"
              onClick={() => setIsResumeModalOpen(true)}
              className="hover:underline cursor-pointer"
            >
              Curriculum Vitae
            </button>
            <button
              type="button"
              onClick={() => switchPage('notfound')}
              className="opacity-50 hover:opacity-100 hover:underline cursor-pointer"
            >
              /404
            </button>
          </div>
        </div>
      </footer>

      {/* Modal for Resume Download */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        isLight={isLight}
      />
    </div>
  );
}
