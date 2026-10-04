import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Share2,
  ArrowUpRight,
} from 'lucide-react';
import { BlogPost } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface BlogDetailViewProps {
  post: BlogPost;
  isLight: boolean;
  onBack: () => void;
  onSelectPost: (post: BlogPost) => void;
  allPosts: BlogPost[];
}

export const BlogDetailView: React.FC<BlogDetailViewProps> = ({
  post,
  isLight,
  onBack,
  onSelectPost,
  allPosts,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleShareUrl = () => {
    const shareUrl = `${window.location.origin}/blogs?blog_id=${encodeURIComponent(
      post.id
    )}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const renderHighlightedCode = (code: string) => {
    const lines = code.split('\n');
    return lines.map((line, lineIdx) => {
      const trimmed = line.trim();
      const isComment = trimmed.startsWith('//') || trimmed.startsWith('#');
      return (
        <div key={lineIdx} className="table-row">
          <span className="table-cell pr-5 select-none text-right opacity-30 tabular-nums text-xs">
            {lineIdx + 1}
          </span>
          <span
            className={`table-cell whitespace-pre ${
              isComment ? 'text-emerald-400/90 italic' : 'text-zinc-100'
            }`}
          >
            {line}
          </span>
        </div>
      );
    });
  };

  const currentIndex = allPosts.findIndex((p) => p.id === post.id);
  const prevPost =
    currentIndex > 0
      ? allPosts[currentIndex - 1]
      : allPosts[allPosts.length - 1];
  const nextPost =
    currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : allPosts[0];

  const relatedPosts = allPosts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <article className="max-w-[1140px] mx-auto px-6 py-14 md:py-20">
      {/* Top Breadcrumb & Back Navigation */}
      <div className="mb-10 pb-6 border-b border-current/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <button
            type="button"
            onClick={onBack}
            className={`inline-flex items-center gap-2 font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isLight
                ? 'text-slate-600 hover:text-[#0D6EFD]'
                : 'text-zinc-400 hover:text-[#4D96FF]'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Engineering Journal</span>
          </button>
          <span aria-hidden="true" className="opacity-35">
            /
          </span>
          <span className="font-mono text-xs opacity-75 truncate max-w-[260px]">
            /blogs?blog_id={post.id}
          </span>
        </div>

        <button
          type="button"
          onClick={handleShareUrl}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md border font-mono text-xs transition-colors cursor-pointer ${
            isLight
              ? 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              : 'bg-[#1E1E1E] border-white/10 text-zinc-300 hover:border-white/25'
          }`}
        >
          {copiedUrl ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>Copied URL</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>

      {/* Centralized Reading Column (max-width: 720px) */}
      <div className="max-w-[720px] mx-auto">
        <header className="mb-10">
          <div
            className={`font-mono text-xs mb-4 tabular-nums ${
              isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
            }`}
          >
            {post.subtitle}
          </div>

          <h1
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-6"
            style={{ textWrap: 'balance' }}
          >
            {post.title}
          </h1>

          <p
            className={`text-base sm:text-lg leading-relaxed ${
              isLight ? 'text-slate-600' : 'text-zinc-300'
            }`}
          >
            {post.excerpt}
          </p>
        </header>

        {/* Featured Editorial Illustration */}
        <div className="mb-12 aspect-[16/9] rounded-xl overflow-hidden border border-current/10 bg-slate-900">
          <ResilientImage
            src={post.thumbnail}
            alt={post.title}
            fallbackTitle={post.topic}
            isLight={isLight}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Full Article Prose Body */}
        <div className="space-y-6">
          {post.fullContent.paragraphs.map((para, idx) => {
            const isChapterHeading = para.startsWith('CHAPTER ');
            if (isChapterHeading) {
              const splitIdx = para.indexOf(' — ');
              const headingPart =
                splitIdx !== -1 ? para.slice(0, splitIdx) : '';
              const bodyPart =
                splitIdx !== -1 ? para.slice(splitIdx + 3) : para;

              return (
                <div key={idx} className="pt-4 space-y-2">
                  {headingPart && (
                    <h2 className="font-mono text-xs font-semibold tracking-wider opacity-80">
                      {headingPart}
                    </h2>
                  )}
                  <p
                    className={`text-base leading-[1.8] ${
                      isLight ? 'text-slate-700' : 'text-zinc-300'
                    }`}
                  >
                    {bodyPart}
                  </p>
                </div>
              );
            }

            return (
              <p
                key={idx}
                className={`text-base leading-[1.8] ${
                  isLight ? 'text-slate-700' : 'text-zinc-300'
                }`}
              >
                {para}
              </p>
            );
          })}

          {/* Syntax-Highlighted Code Block */}
          {post.fullContent.codeSnippet && (
            <div className="my-10 rounded-xl overflow-hidden border border-white/10 bg-[#0D1017] text-zinc-100 shadow-sm">
              <div className="flex items-center justify-between px-4 py-3 bg-[#141821] border-b border-white/10 font-mono text-xs">
                <div className="flex items-center gap-2 text-zinc-300">
                  <span>Reference Implementation</span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <span className="text-[#4D96FF]">
                    {post.fullContent.codeSnippet.language}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyCode(post.fullContent.codeSnippet!.code)
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 hover:bg-white/15 text-zinc-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-5 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed">
                <code className="table w-full">
                  {renderHighlightedCode(post.fullContent.codeSnippet.code)}
                </code>
              </pre>
            </div>
          )}

          {/* Key Architectural Takeaways Box */}
          {post.fullContent.keyTakeaways.length > 0 && (
            <section
              className={`p-6 sm:p-8 rounded-xl border my-10 ${
                isLight
                  ? 'bg-white border-slate-200/90 shadow-xs'
                  : 'bg-[#1E1E1E] border-white/10'
              }`}
            >
              <h3
                className={`font-mono text-xs font-semibold mb-4 ${
                  isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
                }`}
              >
                KEY ARCHITECTURAL TAKEAWAYS
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base leading-relaxed list-disc pl-5">
                {post.fullContent.keyTakeaways.map((item, i) => (
                  <li
                    key={i}
                    className={isLight ? 'text-slate-700' : 'text-zinc-300'}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sequential Previous / Next Blog Post Stepper */}
        <div
          className={`mt-14 py-6 border-y flex items-center justify-between gap-4 ${
            isLight ? 'border-slate-200' : 'border-white/10'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              onSelectPost(prevPost);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-left group cursor-pointer max-w-[45%]"
          >
            <div className="font-mono text-[11px] opacity-55 flex items-center gap-1 mb-1">
              <ArrowLeft className="w-3 h-3" />
              <span>Previous Article</span>
            </div>
            <div
              className={`font-display text-sm font-semibold truncate transition-colors ${
                isLight
                  ? 'group-hover:text-[#0D6EFD]'
                  : 'group-hover:text-[#4D96FF]'
              }`}
            >
              {prevPost.title}
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectPost(nextPost);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-right group cursor-pointer max-w-[45%]"
          >
            <div className="font-mono text-[11px] opacity-55 flex items-center justify-end gap-1 mb-1">
              <span>Next Article</span>
              <ArrowRight className="w-3 h-3" />
            </div>
            <div
              className={`font-display text-sm font-semibold truncate transition-colors ${
                isLight
                  ? 'group-hover:text-[#0D6EFD]'
                  : 'group-hover:text-[#4D96FF]'
              }`}
            >
              {nextPost.title}
            </div>
          </button>
        </div>

        {/* Further Reading */}
        <footer className="pt-10">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-display text-base font-semibold">
              Further Engineering Dispatches
            </h4>
            <button
              type="button"
              onClick={onBack}
              className={`font-mono text-xs hover:underline cursor-pointer ${
                isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
              }`}
            >
              All Articles ({allPosts.length})
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => (
              <div
                key={rel.id}
                onClick={() => {
                  onSelectPost(rel);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-5 rounded-xl text-left transition-all duration-150 hover:-translate-y-0.5 cursor-pointer border ${
                  isLight
                    ? 'bg-white border-slate-200/90 hover:border-slate-300 shadow-xs'
                    : 'bg-[#1E1E1E] border-white/10 hover:border-white/25'
                }`}
              >
                <div
                  className={`font-mono text-[11px] mb-2 ${
                    isLight ? 'text-[#0D6EFD]' : 'text-[#4D96FF]'
                  }`}
                >
                  {rel.date} · {rel.readTime}
                </div>
                <div className="font-display font-semibold text-base mb-1.5 flex items-start justify-between gap-2">
                  <span className="line-clamp-2">{rel.title}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50 shrink-0 mt-0.5" />
                </div>
                <p
                  className={`text-xs leading-relaxed line-clamp-2 ${
                    isLight ? 'text-slate-600' : 'text-zinc-400'
                  }`}
                >
                  {rel.excerpt}
                </p>
              </div>
            ))}
          </div>
        </footer>
      </div>
    </article>
  );
};
