import { useState } from 'react';
import { BlogRow } from '../components/BlogRow';
import { ButtonGroup } from '../components/ButtonGroup';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { getPosts } from '../data/content';

/**
 * The Blog page: every post, with buttons to filter them by topic. The
 * buttons come from the posts' own topics, so a new topic gets one by itself.
 */
export function BlogPage() {
  const [topic, setTopic] = useState('All');

  const posts = getPosts();
  const topics = ['All', ...new Set(posts.map((post) => post.topic))];
  const shown =
    topic === 'All' ? posts : posts.filter((post) => post.topic === topic);

  return (
    <main className="py-16 md:py-24">
      <Container>
        <div className="mb-10 pb-8 border-b border-current/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <SectionHeading
              as="h1"
              kicker={`II. Engineering Journal · ${shown.length} Published Dispatches`}
              title="Technical Essays &"
              italic="Field Notes"
            />
            <p className="mt-4 text-base max-w-2xl leading-relaxed text-muted">
              Long-form writing on lock-free Rust data structures, 120Hz WebGPU
              rendering pipelines, and deterministic simulation testing.
            </p>
          </div>
          <ButtonGroup
            label="Filter blog posts by topic"
            options={topics}
            selected={topic}
            onSelect={setTopic}
          />
        </div>

        <div className="divide-y divide-current/10">
          {shown.map((post) => (
            <BlogRow key={post.id} post={post} />
          ))}
        </div>
      </Container>
    </main>
  );
}
