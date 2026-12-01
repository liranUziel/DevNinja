import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { Container } from '../components/Container';
import { getSettings } from '../data/content';
import type { ThemeMode } from '../data/portfolioData';
import { Link, usePath } from '../router';
import { MobileMenu } from './MobileMenu';
import { NAV_LINKS, isCurrent } from './navLinks';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

/**
 * The bar at the top of every page: the logo, the page links, the resume
 * button, the theme switch and, on phones, the ☰ button that opens
 * {@link MobileMenu}. It stays at the top while the page scrolls.
 *
 * The theme is kept in `App`. The header only shows it, and passes changes
 * up through `onThemeChange`.
 */
export function Header({ theme, onThemeChange }: HeaderProps) {
  const path = usePath();
  const [menuOpen, setMenuOpen] = useState(false);
  const { resumeUrl } = getSettings();

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-200 bg-page/85 border-line">
      <Container className="h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0"
        >
          Dev Ninja
        </Link>

        <nav
          className="hidden md:flex items-center gap-9 text-sm font-medium"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isCurrent(link.to, path);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1.5 whitespace-nowrap transition-colors ${
                  active
                    ? 'text-ink font-semibold'
                    : 'text-subtle hover:text-ink'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3.5 shrink-0">
          {resumeUrl && (
            <a
              href={`${resumeUrl}?dl=`}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs transition-colors duration-150 whitespace-nowrap bg-accent text-on-accent font-semibold hover:bg-accent-hover"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </a>
          )}

          <ThemeToggle theme={theme} onChange={onThemeChange} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center border border-current/15 cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </Container>

      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </header>
  );
}
