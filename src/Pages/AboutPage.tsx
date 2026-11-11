import { AboutGrid } from '../components/AboutGrid';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';

/** The About page: a title above the About grid. */
export function AboutPage() {
  return (
    <main className="py-16 md:py-24">
      <Container>
        <div className="mb-12 pb-10 border-b border-current/10">
          <SectionHeading
            as="h1"
            kicker="III. Profile & Studio"
            title="About Dev Ninja &"
            italic="Philosophy"
          />
        </div>
        <AboutGrid />
      </Container>
    </main>
  );
}
