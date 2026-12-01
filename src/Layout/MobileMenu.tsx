import { Download } from 'lucide-react';
import { getSettings } from '../data/content';
import { Link, usePath } from '../router';
import { NAV_LINKS, isCurrent } from './navLinks';
interface MobileMenuProps {
  /** Called when a link is clicked, so the menu closes. */
  onClose: () => void;
}

/**
 * The menu that drops down under the header on phones, when ☰ is pressed:
 * the page links and the resume download.
 */
export function MobileMenu({ onClose }: MobileMenuProps) {
  const path = usePath();
  const { resumeUrl } = getSettings();

  return (
    <div className="md:hidden px-6 py-4 border-t space-y-3 bg-page border-line">
      <nav
        className="flex flex-col space-y-2 text-sm font-medium"
        aria-label="Mobile Navigation"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={onClose}
            className={`py-1.5 ${isCurrent(link.to, path) ? 'text-accent font-semibold' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {resumeUrl && (
        <div className="pt-2 border-t border-current/10">
          <a
            href={`${resumeUrl}?dl=`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-accent text-on-accent"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Resume</span>
          </a>
        </div>
      )}
    </div>
  );
}
