import { ArrowRight } from 'lucide-react';
import { getSettings } from '../data/content';
import { Container } from './Container';

/**
 * The intro at the top of the home page: your photo, your name line, your
 * headline, the intro text and a button down to the contact section. The
 * words come from "Your details" in the Studio.
 */
export function Hero() {
  const { name, role, location, headline, intro } = getSettings();

  return (
    <section id="section-home" className="pt-12 pb-16 md:pt-28 md:pb-24">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
          {/* One photo per theme. The `dark:` classes show the right one. */}
          <img
            src="/profile-light.webp"
            alt={`Portrait of ${name}`}
            width={510}
            height={687}
            className="w-[220px] md:w-[340px] shrink-0 aspect-[3/4] object-cover rounded-2xl border border-line dark:hidden"
          />
          <img
            src="/profile-dark.webp"
            alt={`Portrait of ${name}`}
            width={510}
            height={687}
            className="hidden dark:block w-[220px] md:w-[340px] shrink-0 aspect-[3/4] object-cover rounded-2xl border border-line"
          />

          <div className="flex flex-col md:flex-1">
            <div className="font-mono text-xs mb-4 md:mb-6 flex flex-wrap items-center gap-2 text-subtle">
              <span className="text-accent">{name}</span>
              {role && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{role}</span>
                </>
              )}
              {location && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{location}</span>
                </>
              )}
            </div>

            <h1
              className="max-w-[660px] font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] mb-5 md:mb-6"
              style={{ textWrap: 'balance' }}
            >
              {headline ?? name}
            </h1>

            {intro && (
              <p className="max-w-[600px] text-[17px] md:text-xl leading-relaxed text-muted mb-8 md:mb-10">
                {intro}
              </p>
            )}

            <div className="flex justify-end">
              <a
                href="#section-contact"
                className="inline-flex items-center gap-2.5 min-h-12 px-7 rounded-lg text-sm font-semibold transition-colors duration-150 bg-accent text-on-accent hover:bg-accent-hover"
              >
                Contact me
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
