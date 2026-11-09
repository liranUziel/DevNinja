/**
 * @license
 * MIT License
 * Copyright (c) 2024 Dev Ninja
 */
import  { useState, useRef, useEffect } from 'react';

import {
  ThemeMode,
  PhosphorColor,
} from './data/portfolioData';
import { TerminalMode } from './components/TerminalMode';
import { ProjectDetailView } from './components/ProjectDetailView';

import Pagenotfound from './PageNotFound/pagenotfound.jsx';

import { getProjects, getProject, getPosts, getPost, getAboutBlocks } from './data/content';
import { navigate, usePath } from './router';

import { Header } from './Layout/Header.js';
import { Footer } from './Layout/Footer.js';
import HomePage from './Pages/HomePage.js';
import { ProjectsPage } from './Pages/ProjectsPage.js';
import { BlogPage } from './Pages/BlogPage.js';
import { AboutPage } from './Pages/AboutPage.js';
import { BlogPostPage } from './Pages/BlogPostPage';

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

  // Consecutive clicks on the right side of the toggle while already in Dark Mode (    O)
  const rightSideDarkClicksRef = useRef<number>(0);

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

  // Sort by updatedAt descending so the latest 3 created/updated items appear on Home
  const sortedProjects = getProjects();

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
        <BlogPostPage post={selectedBlogPost} />
      ) : activePage === 'notfound' ? (
        <Pagenotfound onGoHome={() => navigate('/')} />
      ) : activePage === 'portfolio' ? (
        /* Dedicated Full Portfolio Page (All Projects + Search + Color Rectangular Tag Filters) */
        <ProjectsPage />
      ) : activePage === 'blog' ? (
        /* Dedicated Full Blog Page (All Blog Posts + Topic Filtering) */
        <BlogPage />
      ) : activePage === 'about' ? (
        /* Dedicated About Me & Contact Page */
        <AboutPage />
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