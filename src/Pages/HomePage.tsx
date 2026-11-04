import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { AboutGrid } from '../components/AboutGrid';
import { BlogRow } from '../components/BlogRow';
import { ContactSection } from '../components/ContactSection';
import { Container } from '../components/Container';
import { Hero } from '../components/Hero';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { getPosts, getProjects } from '../data/content';
import { Link } from '../router';


export default function HomePage() {
    const projects = getProjects();
    const posts = getPosts();
    return (
        <main>
            <Hero/>

            {/* 2. Home Portfolio Preview Section — Shows ONLY the Last 3 Created / Updated Projects */}
            <section
                id="section-portfolio"
                className="py-20 border-t border-line"
            >
                <Container>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 border-b border-current/10">
                    <SectionHeading
                    kicker="I. Selected Works · Latest 3 Created & Updated"
                    title="Recent Systems &"
                    italic="Case Studies"
                    />

                    <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 font-mono text-xs font-medium cursor-pointer whitespace-nowrap text-accent hover:underline"
                    >
                    <span>Full Portfolio ({projects.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.slice(0, 3).map((project) => (
                    <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
                </Container>
            </section>

            {/* 3. Home Blog Preview Section — Shows ONLY the Last 3 Created / Updated Blogs */}
            <section
                id="section-blog"
                className="py-20 border-t border-line"
            >
                <Container>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-current/10">
                    <div>
                    <div className="font-mono text-xs mb-2 text-subtle">
                        II. Engineering Journal · Latest 3 Dispatches
                    </div>
                    <h2
                        className="font-display text-2xl sm:text-4xl font-bold tracking-tight"
                        style={{ textWrap: 'balance' }}
                    >
                        Recent Architecture{' '}
                        <span className="font-serif italic font-normal">
                        Essays
                        </span>
                    </h2>
                    </div>

                    <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 font-mono text-xs font-medium cursor-pointer whitespace-nowrap text-accent hover:underline"
                    >
                    <span>All Articles ({posts.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                </div>

                <div className="divide-y divide-current/10">
                    {posts.slice(0, 3).map((post) => (
                    <BlogRow key={post.id} post={post} />
                    ))}
                </div>
                </Container>
            </section>

            {/* 4. About Me Section */}
            <section
                id="section-about"
                className="py-20 border-t border-line"
            >
                <Container>
                <div className="pb-8 mb-12 border-b border-current/10">
                    <div className="font-mono text-xs mb-2 text-subtle">
                    III. Profile &amp; Hardware Lab
                    </div>
                    <h2
                    className="font-display text-2xl sm:text-4xl font-bold tracking-tight"
                    style={{ textWrap: 'balance' }}
                    >
                    About Dev Ninja &amp;{' '}
                    <span className="font-serif italic font-normal">
                        Background
                    </span>
                    </h2>
                </div>

                <AboutGrid />
                </Container>
            </section>
            <ContactSection />
        </main>
    )
}

