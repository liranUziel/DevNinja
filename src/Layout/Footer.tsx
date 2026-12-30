import { Container } from '../components/Container';
import { getPosts, getProjects, getSettings } from '../data/content';
import { Link } from '../router';

/**
 * The line at the bottom of every page: the copyright with the current year,
 * links that show how many projects and posts there are, the resume, and the
 * 404 page's game.
 */
export function Footer() {
  const { resumeUrl } = getSettings();

  return (
    <footer className="py-10 border-t text-xs font-mono border-line text-subtle">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span>© {new Date().getFullYear()} Dev Ninja</span>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <span>Systems &amp; Interface Architecture</span>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/projects" className="hover:underline">
            Portfolio ({getProjects().length})
          </Link>
          <Link to="/blog" className="hover:underline">
            Journal ({getPosts().length})
          </Link>
          {resumeUrl && (
            <a href={`${resumeUrl}?dl=`} className="hover:underline">
              Resume
            </a>
          )}
          <Link
            to="/404"
            className="opacity-50 hover:opacity-100 hover:underline"
          >
            /404
          </Link>
        </div>
      </Container>
    </footer>
  );
}