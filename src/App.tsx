/**
 * @license
 * MIT License
 * Copyright (c) 2024 Dev Ninja
 */
import { useState, useEffect } from 'react';

import { ThemeMode, PhosphorColor } from './data/portfolioData';
import { TerminalMode } from './components/TerminalMode';
import { DayNightOverlay } from './components/DayNightOverlay';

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

/**
 * The theme saved on the last visit, or Dark Mode if there is none. Terminal
 * Mode is never saved, so every visit starts in the normal site.
 */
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
const SAWP_AT_MS = 950;
const SHOW_MS = 2300;

/**
 * The root component. It keeps the theme in state and applies it to
 * `<html>`. In Terminal Mode it shows only the terminal; otherwise, the
 * header, the current page and the footer.
 */
export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readSavedTheme);
  const [phosphor, setPhosphor] = useState<PhosphorColor>('green');
  const [transition, setTransition] = useState<{ to: 'light' | 'dark' } | null>(
    null,
  );

  function changeTheme(next: ThemeMode) {
    if (transition) return;
    if (next === theme) return;
    if (next === 'terminal') {
      setTheme(next);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(next);
      return;
    }
    setTransition({ to: next });
  }
  // Applies the theme: Dark Mode is class="dark" on <html>, which index.css
  // uses to swap every colour. Then saves it, unless it's Terminal Mode.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    if (theme === 'terminal') return;
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // Storage is blocked (some private windows): the theme isn't saved.
    }
  }, [theme]);
  useEffect(() => {
    if (!transition) return;
    const swap = setTimeout(() => setTheme(transition.to), SAWP_AT_MS);
    const done = setTimeout(() => setTransition(null), SHOW_MS);
    return () => {
      clearTimeout(swap);
      clearTimeout(done);
    };
  }, [transition]);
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
      <Header theme={theme} onThemeChange={changeTheme} />
      <Page />
      <Footer />
      {transition && <DayNightOverlay to={transition.to} />}
    </div>
  );
}

/**
 * Picks the page for the current address. `/projects/<id>` and `/blog/<id>`
 * show one project or post. An unknown section or id, or a longer path, shows
 * the 404 page.
 */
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
