import { Link } from '../router';
import { Container } from './Container';

/** The numbers in the hero's right-hand column. */
const STATS = [
  { value: '68%', label: 'P99 Tail Latency Reduction Across 18 Regions' },
  {
    value: '42.8k ops/s',
    label: 'Lock-Free Raft Consensus Throughput per Core',
  },
  {
    value: '< 1.85 ms',
    label: '4K Audio-Reactive WebGL Frame Budget at 120Hz',
  },
];

/**
 * The intro at the top of the home page: the name line, the headline, a
 * button to the Projects page and one down to the contact section, and the
 * numbers from `STATS` on the right.
 */
export function Hero() {
  return (
    <section id="section-home" className="pt-16 pb-20 md:pt-24 md:pb-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs mb-6 flex flex-wrap items-center gap-2 text-subtle">
              <span className="text-accent">Liran Uziel - Dev Ninja</span>
              <span aria-hidden="true">·</span>
              <span>Full-Stack &amp; Creative Systems Engineer</span>
              <span aria-hidden="true">·</span>
              <span>Israel</span>
            </div>
            <h1
              className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] mb-7"
              style={{ textWrap: 'balance' }}
            >
              Architecting deterministic systems &amp;{' '}
              <span className="font-serif italic font-normal">timeless</span>{' '}
              digital interfaces.
            </h1>

            <p className="text-base sm:text-lg max-w-2xl leading-[1.7] mb-10 text-muted">
              I design and engineer low-latency Rust and Go infrastructure
              paired with 120fps WebGL and React applications—combining rigorous
              systems architecture with calm, classic editorial craft.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="px-6 py-3 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap bg-accent text-on-accent hover:bg-accent-hover"
              >
                View Portfolio
              </Link>

              <a
                href="#section-contact"
                className="px-6 py-3 rounded-lg text-sm font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap border-line-strong text-ink hover:border-ink"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 pt-8 lg:pt-0 lg:pl-10 lg:border-l space-y-6 border-line">
            <div className="font-mono text-[11px] opacity-60">
              VERIFIED PRODUCTION LEDGER
            </div>

            <div className="space-y-5 divide-y divide-current/10">
              {STATS.map((stat) => (
                <div key={stat.label} className="pt-4 first:pt-0">
                  <div className="font-mono text-2xl font-semibold tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-xs mt-1 text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
