interface BlogRowProps {
  post: {
    id: string;
    thumbnail: string;
    topic: string;
    subtitle: string;
    title: string;
    excerpt: string;
  };
  navigate: (url: string) => void;
}

function BlogRow() {
  return (
    <article
      key={post.id}
      onClick={() => navigate(`/blog/${post.id}`)}
      className="py-9 first:pt-0 last:pb-0 group cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
    >
      {/* 4:3 Thumbnail on the Left (4 columns on desktop) */}
      <div className="md:col-span-4 aspect-[4/3] rounded-lg overflow-hidden border border-current/10 bg-slate-900">
        <ResilientImage
          src={post.thumbnail}
          alt={post.title}
          fallbackTitle={post.topic}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Right Side: Monospace Subtitle/Date, Classic Title, and Excerpt (8 columns on desktop) */}
      <div className="md:col-span-8 space-y-2.5">
        <div className="font-mono text-xs tabular-nums text-subtle">
          {post.subtitle}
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

        <a
          href={`/blog/${post.id}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            navigate(`/blog/${post.id}`);
          }}
          className="pt-1 inline-flex items-center gap-1.5 font-mono text-xs transition-colors text-accent"
        >
          <span>Read Article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  )
}

export default BlogRow