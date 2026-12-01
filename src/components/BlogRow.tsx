import { ArrowUpRight } from 'lucide-react';
import type { BlogPost } from '../data/content';
import { Link } from '../router';
import { ResilientImage } from './ResilientImage';

interface BlogRowProps {
  post: BlogPost;
}

/**
 * A post's row in the blog lists: the thumbnail on the left, then the
 * subtitle, the title and the excerpt. On a phone, the thumbnail goes on top.
 * The whole row is one link to the post's page.
 */
export function BlogRow({ post }: BlogRowProps) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className="py-9 first:pt-0 last:pb-0 group cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
    >
      {/* 4:3 Thumbnail on the Left (4 columns on desktop) */}
      <div className="md:col-span-4 aspect-[4/3] rounded-lg overflow-hidden border border-current/10 bg-slate-900">
        <ResilientImage
          src={post.thumbnail}
          alt={post.thumbnailAlt || post.title}
          fallbackTitle={post.topic}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Right Side: Monospace Subtitle/Date, Classic Title, and Excerpt (8 columns on desktop) */}
      <div className="md:col-span-8 space-y-2.5">
        <div className="font-mono text-xs tabular-nums text-subtle">
          {post.updatedAt} · {post.topic}
        </div>

        <h3
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent"
          style={{ textWrap: 'balance' }}
        >
          {post.title}
        </h3>

        <p className="text-sm sm:text-base leading-relaxed max-w-2xl text-muted">
          {post.excerpt}
        </p>

        <span className="pt-1 inline-flex items-center gap-1.5 font-mono text-xs transition-colors text-accent">
          <span>Read Article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
