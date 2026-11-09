/**
 * @license
 * MIT License
 * Copyright (c) 2024 Dev Ninja
 */
import { useState, useEffect } from 'react';

import { ThemeMode, PhosphorColor } from './data/portfolioData';
import { TerminalMode } from './components/TerminalMode';

import Pagenotfound from './Pages/PageNotFound/pagenotfound.jsx';

import { getProject, getPost } from './data/content';

import { navigate, usePath } from './router';

import { Header } from './Layout/Header.js';
import { Footer } from './Layout/Footer.js';
import HomePage from './Pages/HomePage.js';
import { ProjectsPage } from './Pages/ProjectsPage.js';
import { BlogPage } from './Pages/BlogPage.js';
import { AboutPage } from './Pages/AboutPage.js';
import { BlogPostPage } from './Pages/BlogPostPage';
import { ProjectPage } from './Pages/ProjectPage.js';

function readSavedTheme(): ThemeMode {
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
    } catch (e) {
      // Storage is blocked (some private windows): use the default.
    }
  }, [theme]);

  // Unmount standard UI completely when in Terminal Mode
  if (theme === 'terminal') {
    return (
      <TerminalMode
        phosphor={phosphor}
        onChangePhosphor={setPhosphor}
        onExit={() => setTheme('dark')}
      />
    );
  }

  return (
    <div className="min-h-screen transition-colors duration-200">
      <Header theme={theme} onThemeChange={setTheme} />
      <Page />
      <Footer />
    </div>
  );
}

// Picks the page for the address.
function Page() {
  const path = usePath();
  const [section, id, extra] = path.split('/').filter(Boolean);

  const notFound = <Pagenotfound onGoHome={() => navigate('/')} />;

  if (extra) return notFound;
  if (!section) return <HomePage />;
  if (section === 'about' && !id) return <AboutPage />;

  if (section === 'projects') {
    if (!id) return <ProjectsPage />;
    const project = getProject(id);
    return project ? <ProjectPage project={project} /> : notFound;
  }

  if (section === 'blog') {
    if (!id) return <BlogPage />;
    const post = getPost(id);
    return post ? <BlogPostPage post={post} /> : notFound;
  }

  return notFound;
}
