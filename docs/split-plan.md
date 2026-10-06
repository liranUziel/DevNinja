# Split plan: from 3 big files to small pieces

This guide takes the big files (`App.tsx` is 1,256 lines) and breaks them into small files.
Each small file is one piece of the page you can point at.

Every step has:

- 📁 **File**: which file to create or change.
- 🖼 **Picture**: which part of the page it is.
- 📖 **What it is**: the piece in plain words.
- ✂️ **Do this**: what to cut, where to paste.
- 🧩 **Props**: the settings the piece receives.
- ✅ **Check** and 💾 **Commit**.

The site must look and work the same after every step. If it doesn't, stop and ask me.

---

## Part 0: The basics

### What is a component?

A component is a function that returns a piece of the page. Think of a LEGO brick.
`App.tsx` today is one giant brick with everything glued inside it.
We'll pull out the small bricks one at a time, then click them back together.

Here is the home page, with each future brick outlined:

![Home page with each future component outlined](img/split/00-home-map.jpg)

### What are props?

Props are the settings you hand a brick when you use it.
A `ProjectCard` needs to know *which* project to show, so it gets a `project` prop:

```tsx
<ProjectCard project={myProject} />
```

Inside the brick, the props arrive as the function's input.

### Writing a component

Use this one shape everywhere (it's simpler than the `React.FC` style the template uses):

```tsx
interface CopyButtonProps {
  text: string;
  label: string;
}

export function CopyButton({ text, label }: CopyButtonProps) {
  return <button>...</button>;
}
```

`export` puts the brick on a shelf. Another file takes it off the shelf with
`import { CopyButton } from './CopyButton';`.

### When does something get its own file?

Give a piece its own file when **at least one** of these is true:

1. It's used in two or more places (copy buttons, headings, cards).
2. It has its own state (the contact form, the theme toggle).
3. Leaving it inside would make the parent file long and hard to scan.

Tiny parts that are used once can stay inside their parent.

---

## Part 1: How to do every step

Every step is the same routine:

1. **Create** the new file with an empty component.
2. **Cut** the block of JSX from the old file and **paste** it into the new component's `return`.
3. **Find what's missing.** Run `npm run typecheck`. Every red error like
   `Cannot find name 'post'` is something the pasted block used from the old file.
   Each one becomes either a **prop** (passed in) or **moves along** into the new file
   (state and functions only this piece uses).
4. **Import** what the new file needs (icons from `lucide-react`, other components).
5. **Put it back:** in the old file, import the new component and write `<Name ... />`
   where the block used to be.
6. **Check:** `npm run typecheck` has no errors, and the page looks the same in `npm run dev`.
7. **Commit:** `git add -A` then `git commit -m "Split: Name"`.

Tip: in the old file, search for the comment named in each step (like `{/* 5. Direct Contact Section */}`).
Line numbers are given as a hint, but they move as you cut things out.

### Comparing with my version

At the end of every step there's a folded **🔍 Compare with my version** box. Click it *after* you've
finished the step. It shows the new file(s) and how the old file uses them. I built every step this way
myself, in order, and checked that it type-checks and that the site looks and works the same.

Your code doesn't have to match mine line for line. It's right if:

- the new piece takes the same props (the names can differ),
- `npm run typecheck` is clean,
- the page looks and works the same as before the step.

---

## Part 2: Where everything ends up

```text
src/
  App.tsx              theme + "which page?" (about 70 lines)
  router.tsx           addresses: usePath, navigate, Link  (you write)
  data/
    portfolioData.ts   the data (fake for now)
    content.ts         the only door to the data (you write)
  layout/
    Header.tsx  ThemeToggle.tsx  MobileMenu.tsx  navLinks.ts  Footer.tsx
  pages/
    HomePage.tsx  ProjectsPage.tsx  ProjectPage.tsx  BlogPage.tsx
    BlogPostPage.tsx  AboutPage.tsx  NotFound/
  components/
    Container.tsx  CopyButton.tsx  SectionHeading.tsx  ButtonGroup.tsx
    CodeBlock.tsx  ProjectCard.tsx  BlogRow.tsx  AboutGrid.tsx
    ContactSection.tsx  Hero.tsx  BackBar.tsx  PrevNextNav.tsx
    PostBody.tsx  KeyTakeaways.tsx  TechTagRect.tsx  ResilientImage.tsx
    TerminalMode.tsx   (stays here until it gets its own guide)
```

**Why this order:** small pieces first (Phase A). Then later steps paste less code,
because the big blocks already use the small pieces.

---

## Phase A: Warm-up (small pieces used many times)

### A1 · Container

📁 **File:** [src/components/Container.tsx](../src/components/Container.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx), [src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx), [src/components/ProjectDetailView.tsx](../src/components/ProjectDetailView.tsx)

![Three Container boxes on the home page](img/split/A1-container.jpg)

📖 **What it is:** the invisible column that keeps content centred with space on the sides.
Today the same classes `max-w-[1180px] mx-auto px-6` are typed 12 times.
This is the smallest possible component, so it's a good first one.

✂️ **Do this:**

1. The component returns a `<div>` with `max-w-[1180px] mx-auto px-6`, plus any extra classes passed in,
   and puts `children` inside it.
2. Search for `max-w-[1180px] mx-auto px-6` in `App.tsx`. Replace each `<div className="max-w-[1180px] mx-auto px-6 ...">`
   with `<Container className="...the rest...">`, and its closing `</div>` with `</Container>`.
3. Where the element is a `<main>` or `<section>` (not a `<div>`), put a `<Container>` *inside* it instead.
4. The two detail views use `max-w-[1140px]`. Switch them to `Container` too, so every page has one width.

🧩 **Props:** `children: React.ReactNode` (whatever you put between the tags), `className?: string` (optional extra classes).

✅ **Check:** pages look the same. Detail pages get 40px wider. That's expected.
💾 **Commit:** `Split: Container`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/Container.tsx`** (whole file)

```tsx
import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

// The centred column every section sits in.
export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`max-w-[1180px] mx-auto px-6 ${className}`}>{children}</div>
  );
}
```

**In `src/App.tsx` (one of the 10 places)**

```tsx
// Before
<div className="max-w-[1180px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
  ...
</div>

// After
<Container className="h-16 flex items-center justify-between gap-4">
  ...
</Container>
```

**A `<main>`, `<section>` or `<article>` keeps its tag, with the Container inside**

```tsx
<main className="py-16 md:py-24">
  <Container>
    ...
  </Container>
</main>

// BlogDetailView.tsx / ProjectDetailView.tsx
<article className="py-14 md:py-20">
  <Container>
    ...
  </Container>
</article>
```

</details>

---

### A2 · CopyButton

📁 **File:** [src/components/CopyButton.tsx](../src/components/CopyButton.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx), [src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx), [src/components/ProjectDetailView.tsx](../src/components/ProjectDetailView.tsx)

![The Copy Email button](img/split/A2-copybutton.jpg)

📖 **What it is:** a button that copies some text, shows "Copied ✓" for 2 seconds, then goes back.
The same idea is written 4 times: **Copy Email** (contact), **Copy Link** (top of a blog post),
and **Copy Code** (code boxes on post and project pages). Each copy has its own state and timer.

✂️ **Do this:**

1. Start from the **Copy Email** button in `App.tsx` (search `Copy Email`, around line 1110).
   Paste it into the new component.
2. Move the "copied" state into the component: a `useState(false)` plus the copy function
   (copy, set true, set back to false after 2 seconds). This is what `handleCopyEmail` does today.
3. Replace all 4 buttons with `<CopyButton ... />`.
4. Delete what's no longer used: `emailCopied` and `handleCopyEmail` in `App.tsx`; `copiedCode`, `copiedUrl`,
   `handleCopyCode` and `handleShareUrl` in `BlogDetailView.tsx`; `copiedFile` and `handleCopyCode` in `ProjectDetailView.tsx`.

🧩 **Props:** `text: string` (what to copy), `label: string` ("Copy Email"), `className?: string`
(the look; the contact button and the code-box buttons are styled differently).

Small change: **Copy Link** had a "share" icon. Now all four use the same copy icon.

✅ **Check:** click all four buttons. Each says "Copied" and comes back.
💾 **Commit:** `Split: CopyButton`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/CopyButton.tsx`** (whole file)

```tsx
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label: string;
  className?: string;
}

// Copies `text`, then shows "Copied" for 2 seconds.
export function CopyButton({ text, label, className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${className}`}
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-emerald-500" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}
```

**Using it**

```tsx
// App.tsx, contact box
<CopyButton
  text="alex@devninja.dev"
  label="Copy Email"
  className="px-2 py-0.5 rounded-[3px] border text-[11px] bg-raised border-line-strong text-muted hover:text-ink"
/>

// BlogDetailView.tsx, top bar: copies the address of the page you're on
<CopyButton
  text={window.location.href}
  label="Copy Link"
  className="px-3 py-1 rounded-md border font-mono text-xs bg-surface border-line text-muted hover:border-line-strong"
/>

// BlogDetailView.tsx and ProjectDetailView.tsx, code boxes
<CopyButton
  text={post.fullContent.codeSnippet.code}
  label="Copy Code"
  className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/15 text-zinc-300"
/>
```

</details>

---

### A3 · SectionHeading

📁 **File:** [src/components/SectionHeading.tsx](../src/components/SectionHeading.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![A section heading: small label line plus big title with an italic word](img/split/A3-sectionheading.jpg)

📖 **What it is:** the small grey label line ("I. Selected Works · …") above a big title
whose last word is italic ("Recent Systems & *Case Studies*"). It appears 7 times:
3 sections on the home page, the contact box, and the top of the Portfolio, Blog and About pages.
(The big hero title has an italic word too, but it's a different design, so it stays as it is.)

✂️ **Do this:**

1. Take the one under `{/* 2. Home Portfolio Preview Section ... */}` (around line 917): the small `<div>` label plus the `<h2>`.
2. The page tops use a bigger `<h1>` instead of `<h2>`. One prop picks which.
3. Replace all 7. Two labels contain numbers ("6 of 6 Systems"); build those with a template string:
   ``kicker={`I. Complete Works Archive · ${shown} of ${total} Systems`}``.

🧩 **Props:** `kicker: string` (the small label), `title: string` ("Recent Systems &"),
`italic: string` ("Case Studies"), `as?: 'h1' | 'h2'` (default `'h2'`; `'h1'` = page title, bigger text).

✅ **Check:** every heading looks the same as before.
💾 **Commit:** `Split: SectionHeading`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/SectionHeading.tsx`** (whole file)

```tsx
interface SectionHeadingProps {
  kicker: string;
  title: string;
  italic: string;
  as?: 'h1' | 'h2';
}

// The small label line, then a big title that ends in italic words.
// as="h1" is for the title at the top of a page, and is bigger.
export function SectionHeading({ kicker, title, italic, as = 'h2' }: SectionHeadingProps) {
  const Heading = as;
  const size = as === 'h1' ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-4xl';

  return (
    <div>
      <div className="font-mono text-xs mb-3 text-subtle">{kicker}</div>
      <Heading
        className={`font-display ${size} font-bold tracking-tight`}
        style={{ textWrap: 'balance' }}
      >
        {title} <span className="font-serif italic font-normal">{italic}</span>
      </Heading>
    </div>
  );
}
```

**Using it in `src/App.tsx`**

```tsx
// A home page section (h2 is the default)
<SectionHeading
  kicker="I. Selected Works · Latest 3 Created & Updated"
  title="Recent Systems &"
  italic="Case Studies"
/>

// A page title (h1), with numbers in the label
<SectionHeading
  as="h1"
  kicker={`I. Complete Works Archive · ${filteredAllProjects.length} of ${sortedProjects.length} Systems`}
  title="Selected Engineering"
  italic="Portfolio"
/>
```

Inside a JSX attribute string you can write a plain `&`. The `&amp;` was only needed between tags.

</details>

---

### A4 · ButtonGroup

📁 **File:** [src/components/ButtonGroup.tsx](../src/components/ButtonGroup.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![The All / Systems / Creative WebGL / Edge Compute button group](img/split/A4-buttongroup.jpg)

📖 **What it is:** a row of buttons where exactly one is selected.
Used twice: project categories (Portfolio page) and blog topics (Blog page). Same markup both times.

✂️ **Do this:**

1. Copy the category group (search `Filter projects by category`, around line 590) into the component.
2. Replace both groups with `<ButtonGroup ... />`.
3. TypeScript will complain about `categoryFilter`: it uses a special type `CategoryFilter`, but `onSelect`
   hands back a plain `string`. Delete the `CategoryFilter` type and use `useState('All')`.

🧩 **Props:** `label: string` (for screen readers), `options: string[]`, `selected: string`,
`onSelect: (option: string) => void` (what to do when one is clicked).

✅ **Check:** clicking a category or topic still filters the list.
💾 **Commit:** `Split: ButtonGroup`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/ButtonGroup.tsx`** (whole file)

```tsx
interface ButtonGroupProps {
  label: string;
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
}

// A row of buttons where exactly one is selected (like tabs).
export function ButtonGroup({ label, options, selected, onSelect }: ButtonGroupProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border bg-raised border-line"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onSelect(option)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
            option === selected
              ? 'bg-selected text-ink shadow-xs font-semibold'
              : 'text-muted hover:text-ink'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
```

**In `src/App.tsx`**

```tsx
// The CategoryFilter type is deleted; a plain string is enough.
const [categoryFilter, setCategoryFilter] = useState('All');

<ButtonGroup
  label="Filter projects by category"
  options={['All', 'Systems', 'Creative WebGL', 'Edge Compute']}
  selected={categoryFilter}
  onSelect={setCategoryFilter}
/>

<ButtonGroup
  label="Filter blog posts by topic"
  options={allBlogTopics}
  selected={blogTopicFilter}
  onSelect={setBlogTopicFilter}
/>
```

</details>

---

### A5 · CodeBlock

📁 **File:** [src/components/CodeBlock.tsx](../src/components/CodeBlock.tsx) (new: create it)
📁 **Change:** [src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx), [src/components/ProjectDetailView.tsx](../src/components/ProjectDetailView.tsx)

![A code box with line numbers and a Copy Code button](img/split/A5-codeblock.jpg)

📖 **What it is:** the dark code box with a title bar, line numbers and a Copy Code button.
Both detail pages have their own copy of it, including their own `renderHighlightedCode` function.

✂️ **Do this:**

1. Move the box from `BlogDetailView.tsx` (search `Syntax-Highlighted Code Block`, around line 182) into the component.
2. Move `renderHighlightedCode` in too. The two copies differ: the blog one treats `//` and `#` as comments,
   the project one only `//`. Use `//`, and `#` only when a space follows it. Plain `#` would also colour Rust lines
   like `#[inline(always)]`, which are code, not comments.
3. Use your `CopyButton` from A2 for the copy button.
4. Replace the code box in both detail views. In `ProjectDetailView.tsx` it's inside the sections loop
   (search `sec.codeBlock &&`).

🧩 **Props:** `code: string`, `language: string`, `title: string` (a file name, or "Reference Implementation"),
`caption?: string` (the grey line under project code boxes).

✅ **Check:** a blog post and a project page both show their code box and Copy Code works.
💾 **Commit:** `Split: CodeBlock`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/CodeBlock.tsx`** (whole file)

```tsx
import { CopyButton } from './CopyButton';

interface CodeBlockProps {
  code: string;
  language: string;
  title: string;
  caption?: string;
}

// A comment line starts with "//" or "# " ("#[" is Rust code, not a comment).
function isComment(line: string) {
  const trimmed = line.trim();
  return trimmed.startsWith('//') || trimmed.startsWith('# ');
}

// The dark code box: a title bar with a copy button, numbered lines, and an optional caption.
export function CodeBlock({ code, language, title, caption }: CodeBlockProps) {
  return (
    <div className="my-10 rounded-xl overflow-hidden border border-white/10 bg-[#0D1017] text-zinc-100 shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 bg-[#141821] border-b border-white/10 font-mono text-xs">
        <div className="flex items-center gap-2 text-zinc-300">
          <span>{title}</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span className="text-[#4D96FF]">{language}</span>
        </div>
        <CopyButton
          text={code}
          label="Copy Code"
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/15 text-zinc-300"
        />
      </div>

      <pre className="p-5 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed">
        <code className="table w-full">
          {code.split('\n').map((line, i) => (
            <div key={i} className="table-row">
              <span className="table-cell pr-5 select-none text-right opacity-30 tabular-nums text-xs">
                {i + 1}
              </span>
              <span
                className={`table-cell whitespace-pre ${
                  isComment(line) ? 'text-emerald-400/90 italic' : 'text-zinc-100'
                }`}
              >
                {line}
              </span>
            </div>
          ))}
        </code>
      </pre>

      {caption && (
        <div className="px-5 py-2.5 bg-[#10131A] border-t border-white/5 font-mono text-xs text-zinc-400">
          {caption}
        </div>
      )}
    </div>
  );
}
```

**Using it**

```tsx
// BlogDetailView.tsx
{post.fullContent.codeSnippet && (
  <CodeBlock
    code={post.fullContent.codeSnippet.code}
    language={post.fullContent.codeSnippet.language}
    title="Reference Implementation"
  />
)}

// ProjectDetailView.tsx, inside the sections loop
{sec.codeBlock && (
  <CodeBlock
    code={sec.codeBlock.code}
    language={sec.codeBlock.language}
    title={sec.codeBlock.filename}
    caption={sec.codeBlock.caption}
  />
)}
```

</details>

---

## Phase B: The data door

### B1 · content.ts (you write this one)

📚 **Learn first:** [Lessons 1 to 3](lessons.md#lesson-1-a-module-is-a-library-desk) (modules, sorting, finding), with the homework for this step.

📁 **File:** [src/data/content.ts](../src/data/content.ts) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![Today the pages read portfolioData.ts through content.ts; later Sanity, pages unchanged](img/split/B1-content.jpg)

📖 **What it is:** a small file with functions that hand out the data. Pages never import
`PROJECTS` or `BLOG_POSTS` directly any more. When Sanity arrives, only this file changes.

✂️ **Do this:**

1. Write these functions, reading from `portfolioData.ts`:
   - `getProjects()`: all projects, newest `updatedAt` first.
   - `getProject(id)`: one project, or `undefined` if there's none with that id.
   - `getPosts()`: all blog posts, newest first.
   - `getPost(id)`: one post, or `undefined`.
   - `getAboutBlocks()`: the About grid blocks.
2. The sorting code is already in `App.tsx` (search `sortedProjects` and `sortedBlogs`, around line 234). Move it here.
3. In `App.tsx`, use these functions instead of `PROJECTS`, `BLOG_POSTS` and `ABOUT_MASONRY`.
4. The types (`ProjectItem`, `BlogPost`, `MasonryBlock`) stay defined in `portfolioData.ts`, but
   `content.ts` passes them through with `export type { ... }`. Then every page imports from one place.
5. Leave `TerminalMode.tsx` alone. It gets its own guide.

🧩 **Signatures:** `getProjects(): ProjectItem[]`, `getProject(id: string): ProjectItem | undefined`, and the same for posts.

✅ **Check:** home shows 3 projects and 3 posts, newest first, as before.
💾 **Commit:** `Data: content.ts`

<details>
<summary>🔍 Compare with my version</summary>

**`src/data/content.ts`** (whole file)

```ts
// The only door to the site's data. Pages call these functions and never import the data directly,
// so when the data moves to Sanity, only this file changes.
import { ABOUT_MASONRY, BLOG_POSTS, PROJECTS } from './portfolioData';
import type { BlogPost, MasonryBlock, ProjectItem } from './portfolioData';

export type { BlogPost, MasonryBlock, ProjectItem };

// For sort(): the item updated most recently comes first.
function newestFirst(a: { updatedAt: string }, b: { updatedAt: string }) {
  return b.updatedAt.localeCompare(a.updatedAt);
}

export function getProjects(): ProjectItem[] {
  return [...PROJECTS].sort(newestFirst);
}

export function getProject(id: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.id === id);
}

export function getPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(newestFirst);
}

export function getPost(id: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.id === id);
}

export function getAboutBlocks(): MasonryBlock[] {
  return ABOUT_MASONRY;
}
```

**In `src/App.tsx`**

```tsx
import type { ThemeMode, PhosphorColor } from './data/portfolioData';
import { getProjects, getProject, getPosts, getPost, getAboutBlocks } from './data/content';
import type { ProjectItem, BlogPost } from './data/content';

const sortedProjects = getProjects();
const sortedBlogs = getPosts();

// inside the URL effect
const foundBlog = getPost(blogIdParam);
const foundProject = getProject(projectIdParam);

// both About grids
{getAboutBlocks().map((block) => { ... })}
```

</details>

---

## Phase C: Real addresses (you write the router)

![Before: /blogs?blog_id=... After: /blog/... plus the list of every address](img/split/C1-router.jpg)

Today the page is chosen by 3 pieces of state (`activePage`, `selectedProject`, `selectedBlogPost`),
with 19 calls to `switchPage`, `openProjectPage` and `openBlogPostPage` to change them.
After this phase, **the address is the state**. Every link is just a link,
and no component needs a "go somewhere" prop. It also half-fixes the terminal's share link:
blog links start working, and project links get fixed in the bug phase.

### C1 · router.tsx

📚 **Learn first:** [Lessons 4 to 8](lessons.md#lesson-4-reading-the-address) (the address, the history pile,
events, custom hooks, taking over clicks), with the homework and a test for this step. The hints below are the short version.

📁 **File:** [src/router.tsx](../src/router.tsx) (new: create it)

📖 **What it is:** three small tools.

- `usePath()`: a hook that returns the current path (like `/blog/my-post`) and makes
  the component update when it changes.
- `navigate(to)`: go to a new path without reloading the page.
- `<Link to="/blog/my-post">`: a normal `<a>` that uses `navigate` when clicked.

✂️ **How it works (hints, not code):**

1. `window.location.pathname` is the current path.
2. `history.pushState(null, '', to)` changes the address bar **without** reloading. But it fires no event,
   so nobody knows it happened.
3. The Back and Forward buttons fire a `popstate` event on `window`.
4. So: `usePath` keeps the path in state and listens for `popstate`. `navigate` calls `pushState`,
   then fires a `popstate` event itself, so `usePath` hears about it the same way.
   Also scroll to the top.
5. `Link` renders `<a href={to}>`. On click: if it's a plain left click (no Ctrl or Cmd, so
   "open in new tab" still works), call `preventDefault()` and `navigate(to)`.

🧩 **Signatures:** `usePath(): string`, `navigate(to: string): void`,
`Link({ to, className, children, onClick? })`. The optional `onClick` lets the phone menu close itself (step E2).

💾 **Commit:** `Router: usePath, navigate, Link`

<details>
<summary>🔍 Compare with my version</summary>

**`src/router.tsx`** (whole file)

```tsx
import { useEffect, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';

// The current path, like "/blog/my-post". The component re-renders whenever it changes.
export function usePath(): string {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  return path;
}

// Go to a new path without reloading the page.
export function navigate(to: string) {
  window.history.pushState(null, '', to);
  // pushState is silent, so announce the change the same way the Back button does.
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

interface LinkProps {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

// A normal <a> link that switches pages without a reload.
export function Link({ to, className, children, onClick }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    // Ctrl/Cmd/Shift-click and middle-click keep their normal "open in new tab/window" behaviour.
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
```

No other file changes in this step. Nothing uses the router yet.

</details>

### C2 · App.tsx uses the router

📚 **Learn first:** [Lesson 9](lessons.md#lesson-9-turning-an-address-into-a-page) (splitting the path, and why App works the page out instead of storing it).
Then follow [Homework C2](lessons.md#-homework-c2-apptsx-uses-the-router): the same step, with every edit spelled out, using your file's line numbers.

📁 **File:** [src/App.tsx](../src/App.tsx) (already exists)

✂️ **Do this:**

1. Delete the state `activePage`, `selectedProject`, `selectedBlogPost`, the big `useEffect` that reads the URL
   (search `syncStateFromUrl`, around line 73), and `openBlogPostPage`, `openProjectPage`, `switchPage`.
2. Add `const path = usePath();` and split it into parts: `/blog/my-post` → `['blog', 'my-post']`.
3. Pick the page from the parts. The table in the picture lists every address.
   For `/blog/<id>`, `getPost(id)` finds the post; if it returns `undefined`, show the 404 page.
   **Easiest way:** don't touch the long `? :` chain that picks the page. Just *compute* the three values
   it reads (`activePage`, `selectedProject`, `selectedBlogPost`) from the path parts instead of keeping them in state.
   A missing post leaves `selectedBlogPost` empty and `activePage` as `'notfound'`, so the 404 page shows by itself.
4. Replace the 19 calls:
   - Buttons that go to a page become `<Link to="/projects">` (or `/blog`, `/about`, `/`).
   - The two card functions (`renderProjectCard`, `renderBlogRow`) get `onClick={() => navigate('/projects/' + project.id)}`
     for now. They become real links in D1 and D2.
   - The detail views still want `onBack` / `onSelectPost` props. Pass little `navigate(...)` functions for now.
     Those props disappear in F5 to F7.
   - **Contact Me** in the hero scrolls down the same page, so it becomes a plain
     `<a href="#section-contact">`. No router needed.
5. The header highlights the current page. Compare the first part of the path (`'blog'`) with each link.

✅ **Check:** click everything. Then refresh on `/blog/zero-allocation-state-machines`: the post opens.
Back and Forward work.
💾 **Commit:** `Router: App picks the page from the address`

<details>
<summary>🔍 Compare with my version</summary>

**In `src/App.tsx`: the page now comes from the address**

```tsx
import { Link, navigate, usePath } from './router';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
];

// Inside App. This replaces the 3 page useStates, the URL effect and the 3 navigation functions.
// The page comes from the address: "/blog/my-post" -> section "blog", id "my-post".
const path = usePath();
const [section, id] = path.split('/').filter(Boolean);
const selectedProject = section === 'projects' && id ? getProject(id) : undefined;
const selectedBlogPost = section === 'blog' && id ? getPost(id) : undefined;
let activePage: ActivePage = 'notfound';
if (!section) activePage = 'home';
else if (!id && section === 'projects') activePage = 'portfolio';
else if (!id && section === 'blog') activePage = 'blog';
else if (!id && section === 'about') activePage = 'about';
```

**How the 19 calls changed (examples)**

```tsx
// A button that went to a page is now a Link
<Link to="/projects" className="...">View Portfolio</Link>

// Contact Me scrolls on the same page: a plain anchor
<a href="#section-contact" className="...">Contact Me</a>

// Header links: highlighted when their section is open
{NAV_ITEMS.map((item) => {
  const isActive = item.to === `/${section ?? ''}`;
  return (
    <Link key={item.to} to={item.to} className={...}>
      ...
    </Link>
  );
})}

// Phone menu links close the menu when clicked
<Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)} className={...}>
  {item.label}
</Link>

// Cards, until D1 and D2 turn them into links
onClick={() => navigate(`/projects/${project.id}`)}

// Detail views, until F5 to F7 remove these props
<BlogDetailView
  post={selectedBlogPost}
  onBack={() => navigate('/blog')}
  onSelectPost={(post) => navigate(`/blog/${post.id}`)}
  allPosts={sortedBlogs}
/>
```

</details>

> Note for hosting later: a refresh on `/blog/...` asks the server for that path. The dev server
> handles it for you. The host will need a "send index.html for unknown paths" setting.

---

## Phase D: Cards and sections

### D1 · ProjectCard

📁 **File:** [src/components/ProjectCard.tsx](../src/components/ProjectCard.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![One project card highlighted](img/split/D1-projectcard.jpg)

📖 **What it is:** one project box: image, tags, title, short text, client and date.
Today it's the `renderProjectCard` function inside `App.tsx` (around line 286).

✂️ **Do this:**

1. Move the JSX from `renderProjectCard` into the component. Delete `renderProjectCard`.
2. The outer `<article onClick=...>` becomes a `<Link to={'/projects/' + project.id}>`.
   Now keyboard users can reach the card with Tab, which the review flagged.
3. **Decision:** the tags on a card become plain labels (not buttons). A button inside a link
   isn't valid HTML, and it's why the old code needed `e.stopPropagation()`.
   Tag filtering still works on the Portfolio page itself.

🧩 **Props:** `project: ProjectItem`.

✅ **Check:** cards look the same; clicking one opens the project; Tab reaches them.
💾 **Commit:** `Split: ProjectCard`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/ProjectCard.tsx`** (whole file)

```tsx
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/content';
import { Link } from '../router';
import { ResilientImage } from './ResilientImage';
import { TechTagRect } from './TechTagRect';

interface ProjectCardProps {
  project: ProjectItem;
}

// One project box: image, tags, title, short text, client and date. The whole card is a link.
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="group rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 border bg-surface border-line hover:border-line-strong shadow-xs hover:shadow-lg"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-current/5">
        <ResilientImage
          src={project.thumbnail}
          alt={project.title}
          fallbackTitle={project.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
            {project.tags.map((tag) => (
              <TechTagRect key={tag} tag={tag} />
            ))}
          </div>

          <h3 className="font-display text-lg font-semibold tracking-tight mb-2.5 flex items-start justify-between gap-3">
            <span>{project.title}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </h3>

          <p className="text-sm leading-relaxed line-clamp-3 text-muted">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums border-line text-subtle">
          <span className="truncate">{project.client}</span>
          <span className="shrink-0 opacity-75">Updated {project.updatedAt}</span>
        </div>
      </div>
    </Link>
  );
}
```

**In `src/App.tsx` (`renderProjectCard` is deleted)**

```tsx
{latestThreeProjects.map((project) => (
  <ProjectCard key={project.id} project={project} />
))}

{filteredAllProjects.map((project) => (
  <ProjectCard key={project.id} project={project} />
))}
```

</details>

---

### D2 · BlogRow

📁 **File:** [src/components/BlogRow.tsx](../src/components/BlogRow.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![One blog row highlighted](img/split/D2-blogrow.jpg)

📖 **What it is:** one blog entry: picture on the left; date, title and excerpt on the right.
Today it's `renderBlogRow` in `App.tsx` (around line 340).

✂️ **Do this:** same as D1. The whole row becomes one `<Link to={'/blog/' + post.id}>`.
The "Read Article" text inside stays, but as plain text (it was a second link inside the first).

🧩 **Props:** `post: BlogPost`.

💾 **Commit:** `Split: BlogRow`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/BlogRow.tsx`** (whole file)

```tsx
import { ArrowUpRight } from 'lucide-react';
import type { BlogPost } from '../data/content';
import { Link } from '../router';
import { ResilientImage } from './ResilientImage';

interface BlogRowProps {
  post: BlogPost;
}

// One blog entry: picture on the left; date, title and excerpt on the right. The whole row is a link.
export function BlogRow({ post }: BlogRowProps) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className="py-9 first:pt-0 last:pb-0 group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
    >
      <div className="md:col-span-4 aspect-[4/3] rounded-lg overflow-hidden border border-current/10 bg-slate-900">
        <ResilientImage
          src={post.thumbnail}
          alt={post.title}
          fallbackTitle={post.topic}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="md:col-span-8 space-y-2.5">
        <div className="font-mono text-xs tabular-nums text-subtle">{post.subtitle}</div>

        <h3
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent"
          style={{ textWrap: 'balance' }}
        >
          {post.title}
        </h3>

        <p className="text-sm sm:text-base leading-relaxed max-w-2xl text-muted">{post.excerpt}</p>

        <span className="pt-1 inline-flex items-center gap-1.5 font-mono text-xs text-accent">
          <span>Read Article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
```

**In `src/App.tsx` (`renderBlogRow` is deleted)**

```tsx
{latestThreeBlogs.map((post) => (
  <BlogRow key={post.id} post={post} />
))}
```

</details>

---

### D3 · AboutGrid

📁 **File:** [src/components/AboutGrid.tsx](../src/components/AboutGrid.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![The About grid of text and photo boxes](img/split/D3-aboutgrid.jpg)

📖 **What it is:** the grid of text boxes and photo boxes. It's written **twice** in `App.tsx`,
word for word: once on the About page and once on the home page.

✂️ **Do this:**

1. Move one copy (search `block.type === 'image'`, the first one, around line 759, and take the whole grid `<div>` around it) into the component. It reads its blocks with `getAboutBlocks()`.
2. Inside the same file, you can split the two kinds of box into `ImageBlock` and `TextBlock`
   functions. They're only used here, so they don't need their own files (rule 1).
3. Replace **both** copies with `<AboutGrid />`. That removes about 90 lines at once.

🧩 **Props:** none.

💾 **Commit:** `Split: AboutGrid`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/AboutGrid.tsx`** (whole file)

```tsx
import { getAboutBlocks } from '../data/content';
import type { MasonryBlock } from '../data/content';
import { ResilientImage } from './ResilientImage';

// The About grid: text boxes and photo boxes. Each block's `spanClass` sets how wide and tall it is.
export function AboutGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
      {getAboutBlocks().map((block) =>
        block.type === 'image' ? (
          <ImageBlock key={block.id} block={block} />
        ) : (
          <TextBlock key={block.id} block={block} />
        )
      )}
    </div>
  );
}

interface BlockProps {
  block: MasonryBlock;
}

function ImageBlock({ block }: BlockProps) {
  return (
    <div
      className={`${block.spanClass} rounded-xl overflow-hidden flex flex-col justify-between border bg-surface border-line shadow-xs`}
    >
      <div className="relative flex-1 min-h-[240px] bg-slate-900">
        <ResilientImage
          src={block.imageUrl || ''}
          alt={block.imageAlt || block.title}
          fallbackTitle={block.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <div className="font-display font-semibold text-base mb-1">{block.title}</div>
        <p className="text-xs leading-relaxed mb-2.5 text-muted">{block.imageCaption}</p>
        {block.metaLine && (
          <div className="font-mono text-[11px] opacity-55 tabular-nums">{block.metaLine}</div>
        )}
      </div>
    </div>
  );
}

function TextBlock({ block }: BlockProps) {
  return (
    <div
      className={`${block.spanClass} rounded-xl p-7 sm:p-8 flex flex-col justify-between border bg-surface border-line shadow-xs`}
    >
      <div>
        {block.kicker && <div className="font-mono text-xs mb-2.5 text-accent">{block.kicker}</div>}
        <h3
          className="font-display text-xl font-semibold tracking-tight mb-3"
          style={{ textWrap: 'balance' }}
        >
          {block.title}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-muted">{block.body}</p>
      </div>

      {block.metaLine && (
        <div className="mt-6 pt-4 border-t font-mono text-xs border-line text-subtle">
          {block.metaLine}
        </div>
      )}
    </div>
  );
}
```

**In `src/App.tsx`, in both places**

```tsx
<AboutGrid />
```

</details>

---

### D4 · ContactSection

📁 **File:** [src/components/ContactSection.tsx](../src/components/ContactSection.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![The contact section](img/split/D4-contactsection.jpg)

📖 **What it is:** the contact box: heading, email with copy button, and the form.

✂️ **Do this:**

1. Cut from `{/* 5. Direct Contact Section */}` (around line 1081) to its closing `</section>`.
2. **State moves along:** `contactName`, `contactEmail`, `contactMessage`, `contactSent` and
   `handleContactSubmit` are only used here. Move them into the component (rule 2).
3. Use `SectionHeading` and `CopyButton` from Phase A.

🧩 **Props:** none.

📖 Remember, the form is still fake (it doesn't send anything). That's fixed in the bug phase, in this one file.

💾 **Commit:** `Split: ContactSection`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/ContactSection.tsx`** (whole file)

```tsx
import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { Container } from './Container';
import { CopyButton } from './CopyButton';
import { SectionHeading } from './SectionHeading';

const labelClass = 'block font-mono text-xs mb-1.5 opacity-75';
const inputClass =
  'w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors bg-page border-line-strong focus:border-accent';

// The contact box on the home page: the email address with a copy button, and a message form.
export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  // Not connected to anything yet: it only pretends to send. Fixed in the bug phase.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="section-contact" className="py-20 border-t border-line">
      <Container>
        <div className="rounded-xl p-8 sm:p-12 border grid grid-cols-1 lg:grid-cols-12 gap-10 bg-surface border-line shadow-xs">
          <div className="lg:col-span-5 space-y-4">
            <SectionHeading
              kicker="IV. Direct Correspondence"
              title="Initiate a Technical"
              italic="Conversation"
            />
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              Evaluating Staff/Principal engineering leadership or bespoke systems architecture
              consulting? Send a note directly or copy my address below.
            </p>
            <div className="pt-2 font-mono text-xs space-y-2">
              <div className="flex items-center gap-3">
                <span className="opacity-80">alex@devninja.dev</span>
                <CopyButton
                  text="alex@devninja.dev"
                  label="Copy Email"
                  className="px-2 py-0.5 rounded-[3px] border text-[11px] bg-raised border-line-strong text-muted hover:text-ink"
                />
              </div>
              <div className="opacity-75">Location: San Francisco, CA (PST / UTC-8)</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Name / Organization
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Rostova · Vanguard Cloud"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Return Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@vanguard.cloud"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className={labelClass}>
                Project Scope or Role Context
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Sharing context on our distributed systems / creative engineering team..."
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap bg-accent text-on-accent hover:bg-accent-hover"
            >
              {sent ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
              <span>{sent ? 'Dispatch Confirmed' : 'Send Dispatch'}</span>
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
```

**In `src/App.tsx`**

```tsx
<ContactSection />

// ...and these are gone from App: contactName, contactEmail, contactMessage, contactSent, handleContactSubmit
```

</details>

---

### D5 · Hero

📁 **File:** [src/components/Hero.tsx](../src/components/Hero.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![The hero at the top of the home page](img/split/D5-hero.jpg)

📖 **What it is:** the big intro at the top of the home page: title, sentence, two buttons, and the number column on the right.

✂️ **Do this:** cut from `{/* 1. Classic Editorial Hero Section */}` (around line 826) to its `</section>`.
**View Portfolio** is a `<Link to="/projects">`; **Contact Me** is `<a href="#section-contact">` (from C2).

🧩 **Props:** none. The text gets replaced with yours in the content phase.

💾 **Commit:** `Split: Hero`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/Hero.tsx`** (whole file)

```tsx
import { Link } from '../router';
import { Container } from './Container';

// The three numbers in the right-hand column (placeholder text from the template).
const STATS = [
  { value: '68%', label: 'P99 Tail Latency Reduction Across 18 Regions' },
  { value: '42.8k ops/s', label: 'Lock-Free Raft Consensus Throughput per Core' },
  { value: '< 1.85 ms', label: '4K Audio-Reactive WebGL Frame Budget at 120Hz' },
];

// The big intro at the top of the home page.
export function Hero() {
  return (
    <section id="section-home">
      <Container className="pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs mb-6 flex flex-wrap items-center gap-2 text-subtle">
              <span className="text-accent">Dev Ninja</span>
              <span aria-hidden="true">·</span>
              <span>Full-Stack &amp; Creative Systems Engineer</span>
              <span aria-hidden="true">·</span>
              <span>San Francisco</span>
            </div>

            <h1
              className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] mb-7"
              style={{ textWrap: 'balance' }}
            >
              Architecting deterministic systems &amp;{' '}
              <span className="font-serif italic font-normal">timeless</span> digital interfaces.
            </h1>

            <p className="text-base sm:text-lg max-w-2xl leading-[1.7] mb-10 text-muted">
              I design and engineer low-latency Rust and Go infrastructure paired with 120fps WebGL
              and React applications—combining rigorous systems architecture with calm, classic
              editorial craft.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="px-6 py-3 rounded-lg text-sm font-semibold transition-colors duration-150 whitespace-nowrap bg-accent text-on-accent hover:bg-accent-hover"
              >
                View Portfolio
              </Link>
              <a
                href="#section-contact"
                className="px-6 py-3 rounded-lg text-sm font-medium border transition-colors duration-150 whitespace-nowrap border-line-strong text-ink hover:border-ink"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 pt-8 lg:pt-0 lg:pl-10 lg:border-l space-y-6 border-line">
            <div className="font-mono text-[11px] opacity-60">VERIFIED PRODUCTION LEDGER</div>
            <div className="space-y-5 divide-y divide-current/10">
              {STATS.map((stat) => (
                <div key={stat.label} className="pt-4 first:pt-0">
                  <div className="font-mono text-2xl font-semibold tabular-nums">{stat.value}</div>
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
```

**In `src/App.tsx`**

```tsx
<Hero />
```

The three numbers on the right were the same markup 3 times. A small `STATS` list plus `.map()` writes it once.

</details>

---

## Phase E: Layout (the frame around every page)

### E1 · ThemeToggle

📁 **File:** [src/layout/ThemeToggle.tsx](../src/layout/ThemeToggle.tsx) (new: create it, and the `layout` folder)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![The ( O ) theme toggle](img/split/E1-themetoggle.jpg)

📖 **What it is:** the `( O)` switch. Left side = light, right side = dark, and clicking the right side 3 times in Dark Mode opens the terminal.

✂️ **Do this:**

1. Cut from `{/* Classic Precision Toggle Switch ... */}` (around line 462) to its closing `</div>`.
2. **Logic moves along:** `rightSideDarkClicksRef`, `handleToggleLeftClick` and `handleToggleRightClick`.
3. Instead of calling `setTheme` directly, the toggle calls the `onChange` prop. `App` still owns the theme.

🧩 **Props:** `theme: ThemeMode`, `onChange: (theme: ThemeMode) => void`.

✅ **Check:** light/dark switching works, and 3 right-clicks open the terminal.
💾 **Commit:** `Split: ThemeToggle`

<details>
<summary>🔍 Compare with my version</summary>

**`src/layout/ThemeToggle.tsx`** (whole file)

```tsx
import { useRef } from 'react';
import type { ThemeMode } from '../data/portfolioData';

interface ThemeToggleProps {
  theme: ThemeMode;
  onChange: (theme: ThemeMode) => void;
}

// The ( O) switch: left half = light, right half = dark.
// Clicking the right half 3 times in a row while already dark opens the terminal.
export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  const darkClicks = useRef(0);
  const isLight = theme === 'light';

  const clickLeft = () => {
    darkClicks.current = 0;
    onChange('light');
  };

  const clickRight = () => {
    if (isLight) {
      darkClicks.current = 0;
      onChange('dark');
      return;
    }
    darkClicks.current += 1;
    if (darkClicks.current >= 3) {
      darkClicks.current = 0;
      onChange('terminal');
    }
  };

  return (
    <div
      role="group"
      aria-label="Theme Toggle Switch: Left side for Light Mode (O    ), Right side for Dark Mode (    O)"
      className="relative inline-flex items-center w-[76px] h-8 rounded-full border font-mono text-[11px] select-none overflow-hidden transition-colors bg-raised border-line-strong text-ink"
    >
      {/* The sliding knob */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1 bottom-1 w-6 rounded-full flex items-center justify-center font-semibold transition-transform duration-200 bg-accent text-on-accent ${
          isLight ? 'translate-x-1' : 'translate-x-11.5'
        }`}
      >
        O
      </div>

      <button
        type="button"
        onClick={clickLeft}
        title={isLight ? 'Light Mode active (O    )' : 'Click left side to switch to Light Mode (O    )'}
        aria-label="Light mode left toggle side"
        className="relative z-10 w-1/2 h-full flex items-center justify-start pl-2 cursor-pointer focus:outline-none"
      >
        <span className="opacity-35">(</span>
      </button>

      <button
        type="button"
        onClick={clickRight}
        title="Dark Mode"
        aria-label="Dark mode right toggle side"
        className="relative z-10 w-1/2 h-full flex items-center justify-end pr-2 cursor-pointer focus:outline-none"
      >
        <span className="opacity-35">)</span>
      </button>
    </div>
  );
}
```

**In `src/App.tsx`**

```tsx
<ThemeToggle theme={theme} onChange={setTheme} />

// The click counter moved into the toggle, so exiting the terminal is just:
<TerminalMode phosphor={phosphor} onChangePhosphor={setPhosphor} onExit={() => setTheme('dark')} />
```

</details>

---

### E2 · navLinks + MobileMenu

📁 **Files:** [src/layout/navLinks.ts](../src/layout/navLinks.ts) and [src/layout/MobileMenu.tsx](../src/layout/MobileMenu.tsx) (new: create both)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![The mobile menu, open on a phone-sized screen](img/split/E2-mobilemenu.jpg)

📖 **What it is:** on a phone, the ☰ button opens this menu. It shows the same 4 links as
the top bar. Today the list of links is written twice, in two different ways.

✂️ **Do this:**

1. `navLinks.ts` exports one list: `[{ label: 'Home', to: '/' }, { label: 'Portfolio', to: '/projects' }, ...]`.
   Both menus use this list. To add a page to the menu later, add one line here.
2. Cut the drawer (search `{/* Mobile Drawer Navigation */}`, around line 520) into `MobileMenu`.
3. When a link is clicked, the menu should close. It calls the `onClose` prop.

🧩 **Props (MobileMenu):** `onClose: () => void`.

💾 **Commit:** `Split: navLinks and MobileMenu`

<details>
<summary>🔍 Compare with my version</summary>

**`src/layout/navLinks.ts`** (whole file)

```ts
// The pages in the menu. The header and the phone menu both use this list.
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
];

// Is this menu link the page we're on? "/projects" also counts on "/projects/some-id".
export function isCurrent(to: string, path: string): boolean {
  if (to === '/') return path === '/';
  return path === to || path.startsWith(`${to}/`);
}
```

**`src/layout/MobileMenu.tsx`** (whole file)

```tsx
import { Download } from 'lucide-react';
import { Link, usePath } from '../router';
import { NAV_LINKS, isCurrent } from './navLinks';

interface MobileMenuProps {
  onClose: () => void;
}

// The menu that drops down on phones when ☰ is pressed.
export function MobileMenu({ onClose }: MobileMenuProps) {
  const path = usePath();

  return (
    <div className="md:hidden px-6 py-4 border-t space-y-3 bg-page border-line">
      <nav className="flex flex-col space-y-2 text-sm font-medium" aria-label="Mobile Navigation">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={onClose}
            className={`py-1.5 ${isCurrent(link.to, path) ? 'text-accent font-semibold' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="pt-2 border-t border-current/10">
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-accent text-on-accent"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Resume</span>
        </a>
      </div>
    </div>
  );
}
```

**In `src/App.tsx`**

```tsx
import { MobileMenu } from './layout/MobileMenu';
import { NAV_LINKS, isCurrent } from './layout/navLinks';

// NAV_ITEMS from C2 is deleted. Desktop links:
{NAV_LINKS.map((item) => {
  const isActive = isCurrent(item.to, path);
  ...

// The whole drawer becomes one line:
{mobileMenuOpen && <MobileMenu onClose={() => setMobileMenuOpen(false)} />}
```

</details>

---

### E3 · Header

📁 **File:** [src/layout/Header.tsx](../src/layout/Header.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![The header: logo, nav links, resume button, theme toggle](img/split/E3-header.jpg)

📖 **What it is:** the bar at the top: logo, links, resume button, toggle.

✂️ **Do this:**

1. Cut the whole `<header>` (around line 392 to 553).
2. **State moves along:** `mobileMenuOpen`. Only the header uses it.
3. The links come from `navLinks.ts`. The current one is highlighted using `usePath()`.
4. Use `ThemeToggle` and `MobileMenu` from E1 and E2.

🧩 **Props:** `theme: ThemeMode`, `onThemeChange: (theme: ThemeMode) => void` (passed straight to `ThemeToggle`).

💾 **Commit:** `Split: Header`

<details>
<summary>🔍 Compare with my version</summary>

**`src/layout/Header.tsx`** (whole file)

```tsx
import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { Container } from '../components/Container';
import type { ThemeMode } from '../data/portfolioData';
import { Link, usePath } from '../router';
import { MobileMenu } from './MobileMenu';
import { NAV_LINKS, isCurrent } from './navLinks';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

// The bar at the top of every page: logo, links, resume button, theme toggle, and the phone menu.
export function Header({ theme, onThemeChange }: HeaderProps) {
  const path = usePath();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-200 bg-page/85 border-line">
      <Container className="h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0"
        >
          Dev Ninja
        </Link>

        <nav className="hidden md:flex items-center gap-9 text-sm font-medium" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const active = isCurrent(link.to, path);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1.5 whitespace-nowrap transition-colors ${
                  active ? 'text-ink font-semibold' : 'text-subtle hover:text-ink'
                }`}
              >
                {link.label}
                {active && <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3.5 shrink-0">
          <a
            href="/resume.pdf"
            download
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs transition-colors duration-150 whitespace-nowrap bg-accent text-on-accent font-semibold hover:bg-accent-hover"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Resume</span>
          </a>

          <ThemeToggle theme={theme} onChange={onThemeChange} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center border border-current/15 cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </Container>

      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </header>
  );
}
```

**In `src/App.tsx`**

```tsx
<Header theme={theme} onThemeChange={setTheme} />

// mobileMenuOpen is gone from App (it lives in Header now)
```

The old header set the blur with an inline `style`. The Tailwind class `backdrop-blur-md` does the same thing (12px).

</details>

---

### E4 · Footer

📁 **File:** [src/layout/Footer.tsx](../src/layout/Footer.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![The footer](img/split/E4-footer.jpg)

📖 **What it is:** the bottom line: copyright, and links with counts like "Portfolio (6)".

✂️ **Do this:** cut the `<footer>` (search `{/* Clean Classic Editorial Footer */}`).
The counts come from `getProjects().length` and `getPosts().length`. The buttons become `<Link>`s.

🧩 **Props:** none.

💾 **Commit:** `Split: Footer`

<details>
<summary>🔍 Compare with my version</summary>

**`src/layout/Footer.tsx`** (whole file)

```tsx
import { Container } from '../components/Container';
import { getPosts, getProjects } from '../data/content';
import { Link } from '../router';

// The line at the bottom of every page.
export function Footer() {
  return (
    <footer className="py-10 border-t text-xs font-mono border-line text-subtle">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span>© {new Date().getFullYear()} Dev Ninja</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span>Systems &amp; Interface Architecture</span>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/projects" className="hover:underline">
            Portfolio ({getProjects().length})
          </Link>
          <Link to="/blog" className="hover:underline">
            Journal ({getPosts().length})
          </Link>
          <a href="/resume.pdf" download className="hover:underline">
            Resume
          </a>
          <Link to="/404" className="opacity-50 hover:opacity-100 hover:underline">
            /404
          </Link>
        </div>
      </Container>
    </footer>
  );
}
```

**In `src/App.tsx`**

```tsx
<Footer />
```

</details>

---

## Phase F: Pages

After Phases A to E, each page is mostly a list of bricks. Each page goes in `src/pages/`.

### F1 · HomePage

📁 **File:** [src/pages/HomePage.tsx](../src/pages/HomePage.tsx) (new: create it, and the `pages` folder)

📖 **What it is:** the home page from the very first picture. It stacks: `Hero`, a `SectionHeading`
plus 3 `ProjectCard`s, a `SectionHeading` plus 3 `BlogRow`s, a `SectionHeading` plus `AboutGrid`,
and `ContactSection`.

✂️ **Do this:** cut the home branch (the last part of the big `? :` chain, starting at `<main id="top">`, around line 825).
"Latest 3" is `getProjects().slice(0, 3)`.

🧩 **Props:** none.

💾 **Commit:** `Split: HomePage`

<details>
<summary>🔍 Compare with my version</summary>

**`src/pages/HomePage.tsx`** (whole file)

```tsx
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

export function HomePage() {
  const projects = getProjects();
  const posts = getPosts();

  return (
    <main>
      <Hero />

      <section id="section-portfolio" className="py-20 border-t border-line">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 border-b border-current/10">
            <SectionHeading
              kicker="I. Selected Works · Latest 3 Created & Updated"
              title="Recent Systems &"
              italic="Case Studies"
            />
            <SeeAllLink to="/projects">Full Portfolio ({projects.length})</SeeAllLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section id="section-blog" className="py-20 border-t border-line">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-current/10">
            <SectionHeading
              kicker="II. Engineering Journal · Latest 3 Dispatches"
              title="Recent Architecture"
              italic="Essays"
            />
            <SeeAllLink to="/blog">All Articles ({posts.length})</SeeAllLink>
          </div>
          <div className="divide-y divide-current/10">
            {posts.slice(0, 3).map((post) => (
              <BlogRow key={post.id} post={post} />
            ))}
          </div>
        </Container>
      </section>

      <section id="section-about" className="py-20 border-t border-line">
        <Container>
          <div className="pb-8 mb-12 border-b border-current/10">
            <SectionHeading
              kicker="III. Profile & Hardware Lab"
              title="About Dev Ninja &"
              italic="Background"
            />
          </div>
          <AboutGrid />
        </Container>
      </section>

      <ContactSection />
    </main>
  );
}

// The small "see all ->" link next to a section heading. Only used on this page, so it lives here.
function SeeAllLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 font-mono text-xs font-medium whitespace-nowrap text-accent hover:underline"
    >
      <span>{children}</span>
      <ArrowRight className="w-3.5 h-3.5" />
    </Link>
  );
}
```

**In `src/App.tsx`, the last branch of the chain**

```tsx
<HomePage />
```

</details>

---

### F2 · ProjectsPage

📁 **File:** [src/pages/ProjectsPage.tsx](../src/pages/ProjectsPage.tsx) (new: create it)

![The Portfolio page with its parts outlined](img/split/F2-projectspage.jpg)

✂️ **Do this:**

1. Cut the portfolio branch (starts at `activePage === 'portfolio'`, around line 572).
2. **State moves along:** `categoryFilter`, `selectedTechTag`, `projectSearch`,
   `allUniqueTechTags` and `filteredAllProjects`. Only this page uses them. Shorter names help once
   they're alone in their own file: `category`, `tag`, `search`, `shown`.
3. Here the tag buttons stay clickable (they filter), so `TechTagRect` keeps its `onClick`.

🧩 **Props:** none.

💾 **Commit:** `Split: ProjectsPage`

<details>
<summary>🔍 Compare with my version</summary>

**`src/pages/ProjectsPage.tsx`** (whole file)

```tsx
import { useState } from 'react';
import { Search } from 'lucide-react';
import { ButtonGroup } from '../components/ButtonGroup';
import { Container } from '../components/Container';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { TechTagRect } from '../components/TechTagRect';
import { getProjects } from '../data/content';

const CATEGORIES = ['All', 'Systems', 'Creative WebGL', 'Edge Compute'];

// All projects, with three filters: category, tech tag, and a search box.
export function ProjectsPage() {
  const [category, setCategory] = useState('All');
  const [tag, setTag] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const projects = getProjects();
  const allTags = [...new Set(projects.flatMap((project) => project.tags))];
  const query = search.trim().toLowerCase();

  const shown = projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    const matchesTag = !tag || project.tags.includes(tag);
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.shortDescription.toLowerCase().includes(query) ||
      project.tags.some((t) => t.toLowerCase().includes(query));
    return matchesCategory && matchesTag && matchesSearch;
  });

  const resetFilters = () => {
    setCategory('All');
    setTag(null);
    setSearch('');
  };

  return (
    <main className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-current/10">
          <SectionHeading
            as="h1"
            kicker={`I. Complete Works Archive · ${shown.length} of ${projects.length} Systems`}
            title="Selected Engineering"
            italic="Portfolio"
          />
          <ButtonGroup
            label="Filter projects by category"
            options={CATEGORIES}
            selected={category}
            onSelect={setCategory}
          />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-xs opacity-55 mr-1.5">Filter by Stack:</span>
            {allTags.map((t) => (
              <TechTagRect key={t} tag={t} active={tag === t} onClick={() => setTag(tag === t ? null : t)} />
            ))}
            {tag && (
              <button
                type="button"
                onClick={() => setTag(null)}
                className="ml-2 font-mono text-xs underline opacity-70 hover:opacity-100 cursor-pointer"
              >
                Clear ({tag})
              </button>
            )}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search systems or tags..."
              aria-label="Search portfolio projects"
              className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs font-mono border outline-none transition-colors bg-surface border-line focus:border-accent"
            />
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="p-12 rounded-xl border text-center space-y-3 bg-surface border-line">
            <div className="font-display text-lg font-semibold">No matching systems found</div>
            <p className="text-xs font-mono opacity-65">Try clearing the active tag or search query.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg text-xs font-mono cursor-pointer bg-accent text-on-accent font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shown.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}
```

**In `src/App.tsx`**

```tsx
<ProjectsPage />
```

</details>

---

### F3 · BlogPage

📁 **File:** [src/pages/BlogPage.tsx](../src/pages/BlogPage.tsx) (new: create it)

![The Blog page with its parts outlined](img/split/F3-blogpage.jpg)

✂️ **Do this:** cut the blog branch (`activePage === 'blog'`, around line 687).
**State moves along:** `blogTopicFilter`, `allBlogTopics`, `filteredAllBlogs`.

💾 **Commit:** `Split: BlogPage`

<details>
<summary>🔍 Compare with my version</summary>

**`src/pages/BlogPage.tsx`** (whole file)

```tsx
import { useState } from 'react';
import { BlogRow } from '../components/BlogRow';
import { ButtonGroup } from '../components/ButtonGroup';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { getPosts } from '../data/content';

// All blog posts, filtered by topic.
export function BlogPage() {
  const [topic, setTopic] = useState('All');

  const posts = getPosts();
  const topics = ['All', ...new Set(posts.map((post) => post.topic))];
  const shown = topic === 'All' ? posts : posts.filter((post) => post.topic === topic);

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
              Long-form writing on lock-free Rust data structures, 120Hz WebGPU rendering
              pipelines, and deterministic simulation testing.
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
```

**In `src/App.tsx`**

```tsx
<BlogPage />
```

</details>

---

### F4 · AboutPage

📁 **File:** [src/pages/AboutPage.tsx](../src/pages/AboutPage.tsx) (new: create it)

![The About page: a heading and the grid](img/split/F4-aboutpage.jpg)

✂️ **Do this:** cut the about branch (`activePage === 'about'`, around line 738).
After D3 it's only a `SectionHeading` and `<AboutGrid />`. About 15 lines.

💾 **Commit:** `Split: AboutPage`

<details>
<summary>🔍 Compare with my version</summary>

**`src/pages/AboutPage.tsx`** (whole file)

```tsx
import { AboutGrid } from '../components/AboutGrid';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';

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
```

**In `src/App.tsx`, the whole page chain now**

```tsx
{selectedProject ? (
  <ProjectDetailView ... />
) : selectedBlogPost ? (
  <BlogDetailView ... />
) : activePage === 'notfound' ? (
  <Pagenotfound onGoHome={() => navigate('/')} />
) : activePage === 'portfolio' ? (
  <ProjectsPage />
) : activePage === 'blog' ? (
  <BlogPage />
) : activePage === 'about' ? (
  <AboutPage />
) : (
  <HomePage />
)}
```

</details>

---

### F5 · BackBar and PrevNextNav (shared by both detail pages)

📁 **Files:** [src/components/BackBar.tsx](../src/components/BackBar.tsx) and [src/components/PrevNextNav.tsx](../src/components/PrevNextNav.tsx) (new: create both)
📁 **Change:** [src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx), [src/components/ProjectDetailView.tsx](../src/components/ProjectDetailView.tsx)

![Previous / Next links and the related posts at the bottom of a post](img/split/F5-prevnext.jpg)

📖 **What they are:**

- **BackBar:** the line at the top of a detail page: "← Engineering Journal / …" with something on the right.
- **PrevNextNav:** "← Previous" and "Next →" at the bottom. It wraps around, so after the last item comes the first one.

Both detail views have their own copy of each, including the wrap-around maths.

✂️ **Do this:**

1. **BackBar:** cut `{/* Top Breadcrumb & Back Navigation */}` from `BlogDetailView.tsx`. The right-hand side
   differs (Copy Link on posts, client and date on projects), so whatever you put between the tags shows on the right.
2. **PrevNextNav:** cut `{/* Sequential Previous / Next Blog Post Stepper */}`. Move the
   `currentIndex` / `prevPost` / `nextPost` code in with it, written once for any list.
3. **Related items:** instead of a third "related card" design, reuse your cards.
   Related posts become 2 `BlogRow`s; related projects become 2 `ProjectCard`s.

🧩 **Props:**

- **BackBar:** `backTo: string`, `backLabel: string`, `crumb: string`, `children?` (the right side).
- **PrevNextNav:** `items: { id: string; title: string }[]`, `currentId: string`,
  `basePath: string` (`'/blog'` or `'/projects'`), `noun: string` (`'Article'` or `'Case Study'`).

💾 **Commit:** `Split: BackBar and PrevNextNav`

<details>
<summary>🔍 Compare with my version</summary>

**`src/components/BackBar.tsx`** (whole file)

```tsx
import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from '../router';

interface BackBarProps {
  backTo: string;
  backLabel: string;
  crumb: string;
  children?: ReactNode;
}

// The line at the top of a detail page: "<- Back / where you are", with anything you pass in on the right.
export function BackBar({ backTo, backLabel, crumb, children }: BackBarProps) {
  return (
    <div className="mb-10 pb-6 border-b border-current/10 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-xs sm:text-sm">
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 font-medium transition-colors whitespace-nowrap text-muted hover:text-accent"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </Link>
        <span aria-hidden="true" className="opacity-35">/</span>
        <span className="font-mono text-xs opacity-75 truncate max-w-[260px]">{crumb}</span>
      </div>

      {children}
    </div>
  );
}
```

**`src/components/PrevNextNav.tsx`** (whole file)

```tsx
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '../router';

interface PrevNextNavProps {
  items: { id: string; title: string }[];
  currentId: string;
  basePath: string;
  noun: string;
}

// "Previous ..." and "Next ..." links. It wraps around: after the last item comes the first one.
export function PrevNextNav({ items, currentId, basePath, noun }: PrevNextNavProps) {
  const index = items.findIndex((item) => item.id === currentId);
  // Adding items.length before % keeps the number positive when index is 0.
  const prev = items[(index - 1 + items.length) % items.length];
  const next = items[(index + 1) % items.length];

  return (
    <div className="mt-14 py-6 border-y flex items-center justify-between gap-4 border-line">
      <Link to={`${basePath}/${prev.id}`} className="text-left group max-w-[45%]">
        <div className="font-mono text-[11px] opacity-55 flex items-center gap-1 mb-1">
          <ArrowLeft className="w-3 h-3" />
          <span>Previous {noun}</span>
        </div>
        <div className="font-display text-sm font-semibold truncate transition-colors group-hover:text-accent">
          {prev.title}
        </div>
      </Link>

      <Link to={`${basePath}/${next.id}`} className="text-right group max-w-[45%]">
        <div className="font-mono text-[11px] opacity-55 flex items-center justify-end gap-1 mb-1">
          <span>Next {noun}</span>
          <ArrowRight className="w-3 h-3" />
        </div>
        <div className="font-display text-sm font-semibold truncate transition-colors group-hover:text-accent">
          {next.title}
        </div>
      </Link>
    </div>
  );
}
```

**In `src/components/BlogDetailView.tsx`**

```tsx
<BackBar backTo="/blog" backLabel="Engineering Journal" crumb={`/blog/${post.id}`}>
  <CopyButton
    text={window.location.href}
    label="Copy Link"
    className="px-3 py-1 rounded-md border font-mono text-xs bg-surface border-line text-muted hover:border-line-strong"
  />
</BackBar>

<PrevNextNav items={allPosts} currentId={post.id} basePath="/blog" noun="Article" />

<div className="divide-y divide-current/10">
  {relatedPosts.map((rel) => (
    <BlogRow key={rel.id} post={rel} />
  ))}
</div>
```

**In `src/components/ProjectDetailView.tsx`**

```tsx
<BackBar backTo="/projects" backLabel="Portfolio Index" crumb={project.title}>
  <span className="font-mono text-xs tabular-nums opacity-65">
    {project.client} · Updated {project.updatedAt}
  </span>
</BackBar>

<PrevNextNav items={allProjects} currentId={project.id} basePath="/projects" noun="Case Study" />
```

</details>

---

### F6 · BlogPostPage (replaces BlogDetailView)

📁 **File:** [src/pages/BlogPostPage.tsx](../src/pages/BlogPostPage.tsx) (new: create it)
📁 **Also new:** [src/components/PostBody.tsx](../src/components/PostBody.tsx), [src/components/KeyTakeaways.tsx](../src/components/KeyTakeaways.tsx)
📁 **Delete afterwards:** [src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx)

![A blog post page with every part outlined](img/split/F6-blogpostpage.jpg)

📖 **What it is:** one blog post. Each outlined box in the picture is one brick.

✂️ **Do this:**

1. Move what's left of `BlogDetailView.tsx` into `BlogPostPage`. App already finds the post from the address
   (step C2) and shows the 404 page when there's none, so the page just receives the `post`.
   It gets the list for Previous/Next and related posts itself, with `getPosts()`.
2. **PostBody:** cut `{/* Full Article Prose Body */}` (the paragraphs, including the `CHAPTER` trick)
   into its own file. **This is the one file Sanity replaces later**, so it's worth isolating.
3. **KeyTakeaways:** cut `{/* Key Architectural Takeaways Box */}` into its own small file.
4. Use `BackBar` (with `CopyButton` on the right), `CodeBlock`, `PrevNextNav`, and 2 `BlogRow`s for related posts.
5. The post header and the cover image are used once and are short, so they stay inline.
6. Delete `BlogDetailView.tsx`.

🧩 **Props:** `BlogPostPage`: `post: BlogPost`. `PostBody`: `paragraphs: string[]`. `KeyTakeaways`: `items: string[]`.

✅ **Check:** open every post from the Blog page. Previous/Next wrap around. A wrong id (`/blog/nope`) shows the 404 page.
💾 **Commit:** `Split: BlogPostPage`

<details>
<summary>🔍 Compare with my version</summary>

**`src/pages/BlogPostPage.tsx`** (whole file)

```tsx
import { BackBar } from '../components/BackBar';
import { BlogRow } from '../components/BlogRow';
import { CodeBlock } from '../components/CodeBlock';
import { Container } from '../components/Container';
import { CopyButton } from '../components/CopyButton';
import { KeyTakeaways } from '../components/KeyTakeaways';
import { PostBody } from '../components/PostBody';
import { PrevNextNav } from '../components/PrevNextNav';
import { ResilientImage } from '../components/ResilientImage';
import { getPosts } from '../data/content';
import type { BlogPost } from '../data/content';
import { Link } from '../router';

interface BlogPostPageProps {
  post: BlogPost;
}

// One blog post. App finds the post from the address and passes it in.
export function BlogPostPage({ post }: BlogPostPageProps) {
  const posts = getPosts();
  const related = posts.filter((p) => p.id !== post.id).slice(0, 2);
  const { paragraphs, codeSnippet, keyTakeaways } = post.fullContent;

  return (
    <article className="py-14 md:py-20">
      <Container>
        <BackBar backTo="/blog" backLabel="Engineering Journal" crumb={`/blog/${post.id}`}>
          <CopyButton
            text={window.location.href}
            label="Copy Link"
            className="px-3 py-1 rounded-md border font-mono text-xs bg-surface border-line text-muted hover:border-line-strong"
          />
        </BackBar>

        <div className="max-w-[720px] mx-auto">
          <header className="mb-10">
            <div className="font-mono text-xs mb-4 tabular-nums text-accent">{post.subtitle}</div>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-6"
              style={{ textWrap: 'balance' }}
            >
              {post.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted">{post.excerpt}</p>
          </header>

          <div className="mb-12 aspect-[16/9] rounded-xl overflow-hidden border border-current/10 bg-slate-900">
            <ResilientImage
              src={post.thumbnail}
              alt={post.title}
              fallbackTitle={post.topic}
              className="w-full h-full object-cover"
            />
          </div>

          <PostBody paragraphs={paragraphs} />

          {codeSnippet && (
            <CodeBlock
              code={codeSnippet.code}
              language={codeSnippet.language}
              title="Reference Implementation"
            />
          )}

          {keyTakeaways.length > 0 && <KeyTakeaways items={keyTakeaways} />}

          <PrevNextNav items={posts} currentId={post.id} basePath="/blog" noun="Article" />

          <footer className="pt-10">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-display text-base font-semibold">Further Engineering Dispatches</h4>
              <Link to="/blog" className="font-mono text-xs hover:underline text-accent">
                All Articles ({posts.length})
              </Link>
            </div>
            <div className="divide-y divide-current/10">
              {related.map((p) => (
                <BlogRow key={p.id} post={p} />
              ))}
            </div>
          </footer>
        </div>
      </Container>
    </article>
  );
}
```

**`src/components/PostBody.tsx`** (whole file)

```tsx
interface PostBodyProps {
  paragraphs: string[];
}

// The text of a blog post. A paragraph like "CHAPTER 2: TITLE — text" gets a small heading.
// This is the file that changes when posts come from Sanity.
export function PostBody({ paragraphs }: PostBodyProps) {
  return (
    <div className="space-y-6">
      {paragraphs.map((para, i) => {
        const split = para.startsWith('CHAPTER ') ? para.indexOf(' — ') : -1;

        if (split === -1) {
          return (
            <p key={i} className="text-base leading-[1.8] text-muted">
              {para}
            </p>
          );
        }

        return (
          <div key={i} className="pt-4 space-y-2">
            <h2 className="font-mono text-xs font-semibold tracking-wider opacity-80">
              {para.slice(0, split)}
            </h2>
            <p className="text-base leading-[1.8] text-muted">{para.slice(split + 3)}</p>
          </div>
        );
      })}
    </div>
  );
}
```

**`src/components/KeyTakeaways.tsx`** (whole file)

```tsx
interface KeyTakeawaysProps {
  items: string[];
}

// The box of bullet points at the end of a blog post.
export function KeyTakeaways({ items }: KeyTakeawaysProps) {
  return (
    <section className="p-6 sm:p-8 rounded-xl border my-10 bg-surface border-line shadow-xs">
      <h3 className="font-mono text-xs font-semibold mb-4 text-accent">KEY ARCHITECTURAL TAKEAWAYS</h3>
      <ul className="space-y-2.5 text-sm sm:text-base leading-relaxed list-disc pl-5">
        {items.map((item, i) => (
          <li key={i} className="text-muted">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
```

**In `src/App.tsx`**

```tsx
<BlogPostPage post={selectedBlogPost} />
```

</details>

---

### F7 · ProjectPage (replaces ProjectDetailView)

📁 **File:** [src/pages/ProjectPage.tsx](../src/pages/ProjectPage.tsx) (new: create it)
📁 **Delete afterwards:** [src/components/ProjectDetailView.tsx](../src/components/ProjectDetailView.tsx)

![A project page with every part outlined](img/split/F7-projectpage.jpg)

✂️ **Do this:** the same as F6. App passes the `project` in, and the page gets the full list with `getProjects()`.
Related projects become 2 `ProjectCard`s.
The benchmark numbers stay inline for now. They're fake, and the content phase removes them.

🧩 **Props:** `project: ProjectItem`.

💾 **Commit:** `Split: ProjectPage`

<details>
<summary>🔍 Compare with my version</summary>

**`src/pages/ProjectPage.tsx`** (whole file)

```tsx
import { BackBar } from '../components/BackBar';
import { CodeBlock } from '../components/CodeBlock';
import { Container } from '../components/Container';
import { PrevNextNav } from '../components/PrevNextNav';
import { ProjectCard } from '../components/ProjectCard';
import { TechTagRect } from '../components/TechTagRect';
import { getProjects } from '../data/content';
import type { ProjectItem } from '../data/content';
import { Link } from '../router';

interface ProjectPageProps {
  project: ProjectItem;
}

// One project. App finds the project from the address and passes it in.
export function ProjectPage({ project }: ProjectPageProps) {
  const projects = getProjects();
  const related = projects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <article className="py-14 md:py-20">
      <Container>
        <BackBar backTo="/projects" backLabel="Portfolio Index" crumb={project.title}>
          <span className="font-mono text-xs tabular-nums opacity-65">
            {project.client} · Updated {project.updatedAt}
          </span>
        </BackBar>

        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {project.tags.map((tag) => (
              <TechTagRect key={tag} tag={tag} />
            ))}
          </div>
          <h1
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-5"
            style={{ textWrap: 'balance' }}
          >
            {project.title}
          </h1>
          <p className="text-base sm:text-lg max-w-3xl leading-relaxed text-muted">
            {project.shortDescription}
          </p>
        </header>

        <div className="max-w-[720px] mx-auto space-y-14">
          {/* Fake numbers from the template. Removed in the content phase. */}
          <section className="py-6 border-y border-line">
            <div className="font-mono text-xs opacity-60 mb-5">
              Verified Production Benchmarks — {project.impactMetric}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {project.benchmarks.map((bm) => (
                <div key={bm.label}>
                  <div className="text-xs mb-1 text-subtle">{bm.label}</div>
                  <div className="font-mono text-2xl font-semibold tabular-nums">{bm.value}</div>
                  <div className="font-mono text-xs mt-1 tabular-nums text-accent">{bm.delta}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
              Architectural Overview
            </h2>
            <p className="text-base leading-[1.75] text-muted">{project.architectureSummary}</p>
          </section>

          {project.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight">
                {sec.heading}
              </h3>
              {sec.paragraphs.map((text, i) => (
                <p key={i} className="text-base leading-[1.75] text-muted">
                  {text}
                </p>
              ))}
              {sec.codeBlock && (
                <CodeBlock
                  code={sec.codeBlock.code}
                  language={sec.codeBlock.language}
                  title={sec.codeBlock.filename}
                  caption={sec.codeBlock.caption}
                />
              )}
            </section>
          ))}

          <PrevNextNav items={projects} currentId={project.id} basePath="/projects" noun="Case Study" />

          <footer className="pt-2">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-display text-base font-semibold">Further Architectural Case Studies</h4>
              <Link to="/projects" className="font-mono text-xs hover:underline text-accent">
                Complete Archive ({projects.length})
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </footer>
        </div>
      </Container>
    </article>
  );
}
```

**In `src/App.tsx`**

```tsx
<ProjectPage project={selectedProject} />
```

</details>

---

### F8 · NotFoundPage

📁 **Move:** the folder [src/PageNotFound/](../src/PageNotFound/) → `src/pages/NotFound/`
📁 **Rename:** `pagenotfound.jsx` → `NotFoundPage.jsx`

![The 404 page and its game](img/split/F8-notfound.jpg)

📖 Your 404 game stays exactly as it is. Only its folder moves, so all pages live in one place.
Don't change `pagenotfoundSketch.js`. That's your code. Cleaning up the canvas helper (`skatch.jsx`) is its own step later.

💾 **Commit:** `Move: NotFoundPage into pages/`

<details>
<summary>🔍 Compare with my version</summary>

**In `src/App.tsx`**

```tsx
import NotFoundPage from './pages/NotFound/NotFoundPage.jsx';

<NotFoundPage onGoHome={() => navigate('/')} />
```

Only the folder and one file name change. The code inside the three files is untouched.

</details>

---

### F9 · What's left in App.tsx

📁 **File:** [src/App.tsx](../src/App.tsx) (already exists)

![App picks Header + one page + Footer, or the terminal](img/split/F9-app.jpg)

📖 By now `App.tsx` should only:

1. hold the `theme` and `phosphor` state, plus the effect that sets `class="dark"`;
2. show `TerminalMode` when the theme is `terminal`;
3. otherwise show `Header`, **one page picked from the address**, and `Footer`.

The long `? :` chain from C2 can now become a small `Page` function at the bottom of the file:
a few `if`s that read the path parts and `return` the right page. It's easier to read than a 7-level `? :`,
and it lets you drop `activePage` and the `ActivePage` type.

Aim for about 70 lines. Delete leftover imports. If `npm run typecheck` is clean, you're done.

💾 **Commit:** `Split: App.tsx is just the frame`

<details>
<summary>🔍 Compare with my version</summary>

**`src/App.tsx`** (whole file)

```tsx
import { useEffect, useState } from 'react';
import { TerminalMode } from './components/TerminalMode';
import { getPost, getProject } from './data/content';
import type { PhosphorColor, ThemeMode } from './data/portfolioData';
import { Footer } from './layout/Footer';
import { Header } from './layout/Header';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { HomePage } from './pages/HomePage';
import NotFoundPage from './pages/NotFound/NotFoundPage.jsx';
import { ProjectPage } from './pages/ProjectPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { navigate, usePath } from './router';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [phosphor, setPhosphor] = useState<PhosphorColor>('green');
  const path = usePath();

  // Dark Mode = class="dark" on <html>. index.css swaps every theme colour based on it.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Terminal Mode replaces the whole site.
  if (theme === 'terminal') {
    return (
      <TerminalMode
        phosphor={phosphor}
        onChangePhosphor={setPhosphor}
        onExit={() => setTheme('dark')}
      />
    );
  }

  return (
    <div className="min-h-screen">
      <Header theme={theme} onThemeChange={setTheme} />
      <Page path={path} />
      <Footer />
    </div>
  );
}

// Picks the page for an address. "/blog/my-post" splits into ["blog", "my-post"].
function Page({ path }: { path: string }) {
  const [section, id, extra] = path.split('/').filter(Boolean);
  const notFound = <NotFoundPage onGoHome={() => navigate('/')} />;

  if (extra) return notFound;
  if (!section) return <HomePage />;
  if (section === 'about' && !id) return <AboutPage />;

  if (section === 'projects') {
    if (!id) return <ProjectsPage />;
    const project = getProject(id);
    return project ? <ProjectPage project={project} /> : notFound;
  }

  if (section === 'blog') {
    if (!id) return <BlogPage />;
    const post = getPost(id);
    return post ? <BlogPostPage post={post} /> : notFound;
  }

  return notFound;
}
```

</details>

---

## After this

- **Optional renames:** `TechTagRect` → `Tag`. `ResilientImage` is a fine name (an image that falls back nicely), so keep it.
- **Terminal:** `TerminalMode.tsx` (1,335 lines) gets its own guide. It splits differently:
  the screen (React), the commands (`help`, `ls`, `cat`), the ASCII drawing, and the two games.
  The commands and drawing must work without React, so the curl and telnet server can reuse them later.
- **Stuck?** At any step you can ask me to do that step instead (our deal), or to review what you did.
  `git diff` shows me exactly what you changed.
