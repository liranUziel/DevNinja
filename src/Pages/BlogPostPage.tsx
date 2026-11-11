import type { BlogPost } from '../data/content';

import { BackBar } from '../components/BackBar';
import { ResilientImage } from '../components/ResilientImage';
import { CodeBlock } from '../components/CodeBlock';
import { PrevNextNav } from '../components/PrevNextNav';
import CopyButton from '../components/CopyButton';

import { getPosts } from '../data/content';
import { Link } from '../router';
import { BlogRow } from '../components/BlogRow';
import { PostBody } from '../components/PostBody';
import { KeyTakeaways } from '../components/KeyTakeaways';

interface BlogPostPageProps {
  post: BlogPost;
}

/**
 * A blog post's own page, at `/blog/<id>`: the back bar, the title, the
 * picture, the text, the code and the key takeaways, then links to the
 * previous and the next post, and two more posts to read.
 */
export function BlogPostPage({ post }: BlogPostPageProps) {
  const allPosts = getPosts();

  const relatedPosts = allPosts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <article className="max-w-[1140px] mx-auto px-6 py-14 md:py-20">
      <BackBar
        backTo="/blog"
        backLabel="Engineering Journal"
        crumb={`/blog/${post.id}`}
      >
        <CopyButton text={window.location.href} label="Copy Link" />
      </BackBar>

      <div className="max-w-[720px] mx-auto">
        <header className="mb-10">
          <div className="font-mono text-xs mb-4 tabular-nums text-accent">
            {post.subtitle}
          </div>

          <h1
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-6"
            style={{ textWrap: 'balance' }}
          >
            {post.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-muted">
            {post.excerpt}
          </p>
        </header>

        <div className="mb-12 aspect-[16/9] rounded-xl overflow-hidden border border-current/10 bg-slate-900">
          <ResilientImage
            src={post.thumbnail}
            alt={post.title}
            fallbackTitle={post.topic}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <PostBody paragraphs={post.fullContent.paragraphs} />

          {post.fullContent.codeSnippet && (
            <CodeBlock
              code={post.fullContent.codeSnippet.code}
              language={post.fullContent.codeSnippet.language}
              title="Reference Implementation"
              caption="This is an example of the reference implementation."
            />
          )}

          {post.fullContent.keyTakeaways.length > 0 && (
            <KeyTakeaways items={post.fullContent.keyTakeaways} />
          )}
        </div>
        <PrevNextNav
          items={allPosts}
          currentId={post.id}
          basePath="/blog"
          noun="Article"
        />
        <footer className="pt-10">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-display text-base font-semibold">
              Further Engineering Dispatches
            </h4>
            <Link
              to="/blog"
              className="font-mono text-xs hover:underline text-accent"
            >
              All Articles ({allPosts.length})
            </Link>
          </div>
          <div className="divide-y divide-current/10">
            {relatedPosts.map((rel) => (
              <BlogRow key={rel.id} post={rel} />
            ))}
          </div>
        </footer>
      </div>
    </article>
  );
}
