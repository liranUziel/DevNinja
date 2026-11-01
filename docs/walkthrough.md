# Walkthrough

This file explains why the code is shaped the way it is, one cleanup step at a time.
Each step is one or more git commits, so you can see exactly what changed with:

```sh
git log --oneline          # list the steps
git show <commit-id>       # see every line one step changed
```

---

## Where we are

*Updated 1 November 2026.* ✅ done · 🔧 done, with a small fix left · 👉 next · ⬜ not started

| Step | What | Guide | Status |
| --- | --- | --- | --- |
| 0 | Strip the template down | [Step 0](#step-0-strip-the-template-down) | ✅ `e3a018f` |
| 1 | Theme colours live in one place | [Step 1](#step-1-theme-colours-live-in-one-place) | ✅ `a0eb1ab` |
| 1 | Your turn: remember the theme | [Your turn](#your-turn-remember-the-theme) | ✅ `e8a20b7` |
| 2 | Small files, one job each | [Step 2](#step-2-small-files-one-job-each) | 👉 in progress |
| 2 · A | Warm-up: Container, CopyButton, SectionHeading, ButtonGroup, CodeBlock | [split-plan A](split-plan.md#phase-a-warm-up-small-pieces-used-many-times) | 🔧 `abdd171` |
| 2 · B | The data door: `content.ts` | [split-plan B](split-plan.md#phase-b-the-data-door) | ✅ `abdd171` |
| 2 · C | Real addresses: `router.tsx`, and App uses it | [split-plan C](split-plan.md#phase-c-real-addresses-you-write-the-router) | 🔧 `969d507` |
| 2 · D | Cards and sections | [split-plan D](split-plan.md#phase-d-cards-and-sections) | 👉 next: D1 · ProjectCard |
| 2 · E | Layout: the frame around every page | [split-plan E](split-plan.md#phase-e-layout-the-frame-around-every-page) | ⬜ |
| 2 · F | Pages, and App.tsx becomes just the frame | [split-plan F](split-plan.md#phase-f-pages) | ⬜ |
| 3 | Split the terminal | [Step 3](#step-3-split-the-terminal) | ⬜ |
| 4 | Document every file | [Step 4](#step-4-document-every-file) | ⬜ |
| 5 | Real details, no fake features | [Step 5](#step-5-real-details-no-fake-features) | ⬜ |
| 6 | Put it online for free | [Step 6](#step-6-put-it-online-for-free) | ⬜ |
| 7 | Content from a headless CMS | [Step 7](#step-7-content-from-a-headless-cms) | ⬜ |

The lessons for the steps you write yourself are in [lessons-1.md](lessons-1.md).

### Small fixes left over

Each one is a few lines and one small commit. Do them whenever you like, before Step 4 at the latest.
To see what's expected, open the 🔍 box of that step in split-plan.md.

- **A2 · CopyButton:** the `className` prop is never used, so every copy button has the same style.
- **A4 · ButtonGroup:** `options` and `label` are never used. The buttons are written inside the
  component, so **the Blog page's topic filter shows the project categories**. This one is a real bug.
- **A5 · CodeBlock:** `title` and `caption` are never used. The title bar always says
  "Reference Implementation", and the caption isn't shown.
- **C2 · Task 5:** the breadcrumb at the top of a blog post (`BlogDetailView.tsx`) says `/blogs/<id>`.
  It should say `/blog/<id>`, like the address bar.

---

## Step 0: Strip the template down

**Commit:** "Step 0: remove unused packages, dead code and fake features"

The site started life as a Google AI Studio template. AI Studio sets up every project for
apps that call Google's Gemini AI from a small server. This site doesn't do either, so a lot of
that setup was just noise.

### What was removed, and why

**Unused packages** (`package.json`). These were installed but never imported by any file:
`@google/genai` (Gemini AI), `express` and `dotenv` (for a server that didn't exist),
`motion` (animations), `tsx`, `autoprefixer`, `@types/express`, `@types/node`.
One of them, `esbuild`, was pinned to an old version that clashed with Vite 8, which made
`npm install` fail on a fresh checkout. Going from 270 installed packages to 107 also
makes installs faster.

The build tools (`vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`) moved from
`dependencies` to `devDependencies`. The rule of thumb: `dependencies` are code that ends up
running in the visitor's browser (React, the icons). `devDependencies` are tools you only
need on your own machine to build the site.

**Scripts.** `dev` is now just `vite`. The old one forced port 3000 and `--host=0.0.0.0`,
which exposes the dev server to every device on your network (AI Studio needed that).
`lint` was renamed `typecheck`, because that's what it does. `clean` was removed: it used
`rm -rf`, which doesn't exist in the Windows command prompt, and `vite build` already empties
`dist/` for you.

**`vite.config.ts`** went from 20 lines to 6. The removed part switched off live reload
when running inside AI Studio, plus an `@` import shortcut that nothing used.

**`tsconfig.json`.** Removed settings for features the code doesn't use (decorators, the `@`
shortcut). Added `"strict": true`, which makes TypeScript catch more mistakes, such as using
a value that might be `null` without checking it first. The code already passed it, so
it costs nothing today and protects you as you write new code.

**Files deleted:**

- `metadata.json` and `.env.example`: AI Studio settings and a Gemini API key placeholder.
- `src/components/InteractiveModals.tsx`: the resume popup (it generated a fake resume text
  file in the browser) and a `BlogReaderModal` that nothing used.
- `src/components/LiveProjectSandbox.tsx`: the "Click to Run Live Preview" box on project
  pages. It wasn't a preview of anything, just three canvas animations picked by project type.
  For real projects, a screenshot, a short video, or a link to the real demo is the honest
  version, and we'll add that when your content goes in.

**Small fixes:**

- The resume buttons are now plain links to `/resume.pdf`. Files in a `public/` folder are
  served as-is from the site root, so once you put your PDF at `public/resume.pdf`
  the buttons work. Until then they lead to a missing file.
- The page description in `index.html` no longer gives away the hidden terminal mode.
- `scrollContainerRef` in `TerminalMode.tsx` was attached to an element but never read.

### What was kept on purpose

- `src/assets/images/Logo.png` is your Dev Ninja wordmark. Nothing uses it yet. It's too wide
  for a browser-tab icon, but it could replace the text logo in the header later.
- All the text content (Alex Vance, the projects, the posts) is untouched for now. It gets
  replaced in its own phase, after the code is clean.

### Try it

Run `npm run dev` and click "Download Resume". Your browser tries to download `resume.pdf`
and fails. Drop any PDF into a new `public/` folder as `resume.pdf` and click again.

---

## Step 1: Theme colours live in one place

**Commit:** "Step 1: theme colours as CSS variables, remove the isLight prop"

### The problem

Every component received an `isLight` prop and chose its colours like this:

```tsx
className={`p-6 border ${isLight ? 'bg-white border-slate-200' : 'bg-[#1E1E1E] border-white/10'}`}
```

That pattern appeared 101 times, with 213 hard-coded colours. To change the card colour you
had to find every place a card was drawn, in both themes. And every component needed
`isLight` passed down to it, even when its only job was to show an image.

### The fix: name the colour, not the shade

Open `src/index.css`. The `@theme` block gives each *role* a name:

```css
@theme {
  --color-surface: #ffffff;   /* cards, inputs, panels */
  --color-ink: #212529;       /* main text */
  ...
}
```

Tailwind turns every `--color-NAME` into classes: `bg-surface`, `text-ink`, `border-line`, and so on.
Those classes don't contain the colour itself. They point at the variable.

Right below, the `.dark` block gives the **same names different values**:

```css
.dark {
  --color-surface: #1e1e1e;
  --color-ink: #f8f9fa;
  ...
}
```

So when the `<html>` tag has `class="dark"`, every `bg-surface` on the page turns dark at once.
Components no longer know or care which theme is on. The same card is now just:

```tsx
className="p-6 border bg-surface border-line"
```

The 11 names, and what each one is for, are listed with comments in `index.css`.

### Who switches the theme

One small effect in `src/App.tsx`, right under the theme state:

```tsx
useEffect(() => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}, [theme]);
```

`document.documentElement` is the `<html>` tag. `classList.toggle('dark', true/false)` adds or
removes the class. The effect runs whenever `theme` changes.

`index.html` also starts with `<html class="dark">`. Without it, the page would flash light
for a moment before React starts, because the default theme is dark.

### What still knows about the theme

- **The toggle switch** in `App.tsx`. The knob's position (left or right) and its tooltip
  depend on the theme, so `isLight` stays there. That's real logic, not colour.
- **The tech tags** (`TechTagRect.tsx`) have a different colour per language, which doesn't fit
  11 shared names. They use Tailwind's `dark:` prefix instead: `bg-amber-50 dark:bg-amber-950/55`
  means "amber-50 normally, amber-950 when inside `.dark`". The file is also restructured: each
  colour is written out once in `COLORS`, and `TAG_COLORS` says which colour each tag gets.
  To add a tag, add one line to `TAG_COLORS`.
- **The 404 game** draws on a `<canvas>`, which can't use CSS classes. Its `isDark` now checks
  `document.documentElement.classList.contains('dark')` directly, so it needs no prop either.

### Small visual changes

A few near-identical greys were merged into one name. For example, paragraphs used both
`zinc-300` and `zinc-400` in dark mode; both are now `muted`. The broken-image placeholder lost
its gradient. The tag colours were made consistent (the same shades for every language).
Side-by-side screenshots of every page in both themes looked the same otherwise.

**Result:** 426 fewer lines. `App.tsx` went from 1,541 to 1,256 lines, and no component takes
`isLight` any more.

### Try it

1. In `src/index.css`, inside `.dark`, change `--color-accent` to `#ff6b6b`. Save, and every
   link, button, active tab and toggle knob in Dark Mode turns red. Change it back.
2. Open the browser dev tools (F12), select the `<html>` element, and delete `dark` from its
   class. The whole page switches to light without React being involved at all.

### Your turn: remember the theme

📚 **Learn first:** [Lesson 10](lessons-1.md#lesson-10-remembering-a-setting) explains `localStorage`, has a worked example,
and has a folded answer to compare with afterwards.

Right now, refreshing the page always goes back to Dark Mode. Make it remember the visitor's choice.

- **Where:** `src/App.tsx`, the `theme` state and the effect under it.
- **Saving:** in the effect, store the theme with `localStorage.setItem('theme', theme)`.
  Only save `light` or `dark`, not `terminal`, so a refresh never drops someone straight into
  the terminal.
- **Loading:** `useState` can take a function that runs once to pick the starting value.
  Read `localStorage.getItem('theme')` there. If it's `light` or `dark`, start with that.
  Otherwise start with `dark`.
- **Watch out:** `localStorage` can throw an error in some private-browsing modes. Wrap the reads
  and writes in `try { ... } catch {}` so the site still works without it.

Once it works you'll notice one thing: if the saved theme is light, the page flashes dark for
a split second on load, because `index.html` starts with `class="dark"`. Fixing that needs a tiny
script in `index.html` that runs before React. Tell me when you get there and we'll look at it together.

✅ **Done** in commit `e8a20b7`, following the
[homework in Lessons 1](lessons-1.md#-homework-remember-the-theme). The dark flash is still there.
It's on the list in [Step 5](#step-5-real-details-no-fake-features).

---

## Step 2: Small files, one job each

**Commits:** one per piece, each named `Split: <Name>`.
**How:** every piece has its own step in [split-plan.md](split-plan.md), with pictures and a folded
version to compare with. This section explains why, and what you get at the end.

### The problem with one big file

`App.tsx` is still 1,075 lines. It holds the header, the menu, the theme switch, four whole pages,
the project cards, the blog rows, the contact form and the footer. To change one thing, say a footer
link, you scroll past a thousand lines that have nothing to do with it. And a mistake anywhere in the
file can break every page.

`BlogDetailView.tsx` (241 lines) and `ProjectDetailView.tsx` (284 lines) have the same problem on a
smaller scale. They also repeat each other: both have a back bar and Previous/Next buttons.

### The fix: one file for each piece you can point at

Every piece you can point at on the screen gets its own file, named after what it is. A file does
one job, so it's short enough to read top to bottom. When you want to change something, you open
that one file and nothing else.

A piece gets its own file when **at least one** of these is true
([split-plan.md, Part 0](split-plan.md#when-does-something-get-its-own-file)):

1. It's used in two or more places.
2. It has its own state.
3. Leaving it inside would make the parent file long and hard to scan.

At the end, `App.tsx` is about 70 lines. It holds the theme, then shows the header, one page picked
from the address, and the footer. That's all.

### Where to change what, after the split

This table is the point of the whole step. Files in *italics* don't exist yet: you create them in
Phases D to F.

| To change... | Open |
| --- | --- |
| a colour, in one theme or both | `src/index.css` |
| the menu links | *`src/layout/navLinks.ts`* |
| the header: logo, menu and theme switch | *`src/layout/Header.tsx`* |
| how the theme switch works | *`src/layout/ThemeToggle.tsx`* |
| the phone menu | *`src/layout/MobileMenu.tsx`* |
| the footer | *`src/layout/Footer.tsx`* |
| which page an address shows | `src/App.tsx` (the `Page` function from F9) |
| how addresses, links, Back and Forward work | `src/router.tsx` |
| the big intro at the top of the home page | *`src/components/Hero.tsx`* |
| one project card | *`src/components/ProjectCard.tsx`* |
| one row in the blog list | *`src/components/BlogRow.tsx`* |
| the About grid | *`src/components/AboutGrid.tsx`* |
| the contact box | *`src/components/ContactSection.tsx`* |
| the back bar, or Previous/Next, on a post or project | *`src/components/BackBar.tsx`*, *`PrevNextNav.tsx`* |
| the text of a blog post | *`src/components/PostBody.tsx`* |
| a code box inside a post | `src/components/CodeBlock.tsx` |
| a whole page | *`src/pages/<Name>Page.tsx`* |
| where the content comes from | `src/data/content.ts` |
| the content itself (until Step 7) | `src/data/portfolioData.ts` |

### The order, and what each phase gives you

| Phase | You make | What you get |
| --- | --- | --- |
| D · Cards and sections | `ProjectCard`, `BlogRow`, `AboutGrid`, `ContactSection`, `Hero` | Project cards become real links, so Tab and Ctrl+click work. The About grid, written twice in `App.tsx` today, exists once. |
| E · Layout | `ThemeToggle`, `navLinks` and `MobileMenu`, `Header`, `Footer`, all in `src/layout/` | The frame around every page lives in one folder. |
| F · Pages | one file per page in `src/pages/`, plus `BackBar` and `PrevNextNav` | `BlogDetailView` and `ProjectDetailView` are replaced by smaller pages that share their parts. `App.tsx` drops to about 70 lines. |

Small pieces come first on purpose. Each later step has less to cut, because the big blocks are
already made of the small pieces.

### How every step goes

Every step follows the same routine ([split-plan.md, Part 1](split-plan.md#part-1-how-to-do-every-step)):
create the file, cut the block out of the old file, run `npm run typecheck` to find what's missing,
import it, put the new piece back where the block was, check that the page looks the same, and commit.

The site must look and work the same after every step. If it doesn't, stop and ask me. `git diff`
shows me exactly what you changed.

### Still big after the split

- `TerminalMode.tsx` (1,335 lines) splits differently, so it gets its own step: [Step 3](#step-3-split-the-terminal).
- The 404 game (`pagenotfoundSketch.js`, 425 lines, and `skatch.jsx`, 387 lines) only moves folder
  in F8. The game is your code and stays as it is. Cleaning up the canvas helper is a later job.
- `portfolioData.ts` (700 lines) is data, not code. It goes away in [Step 7](#step-7-content-from-a-headless-cms).

---

## Step 3: Split the terminal

**Status:** ⬜ The guide gets written when Phase F is done.

`TerminalMode.tsx` is 1,335 lines. It splits into four kinds of piece:

- **the screen:** the React part, which shows the lines and reads the keyboard;
- **the commands:** `help`, `ls`, `cat` and the rest, which take what you typed and return the lines to print;
- **the ASCII drawing:** word wrapping, padding and the reading box;
- **the two games.**

The commands and the drawing must work **without React**. Then a small server can reuse the same
code later, to answer `curl` with text instead of HTML (see [review.md, Part 4](review.md#part-4-your-idea-a-terminal-version-of-the-site-for-curl-and-telnet)).

Bugs to fix along the way (from [review.md, Part 2](review.md#part-2-bugs-i-confirmed-in-the-browser)):

- The share key (S) copies the wrong address for projects: `/project/<id>` instead of `/projects/<id>`.
  Blog links are right since the router (`/blog/<id>`). The domain `devninja.dev` is also written into the code.
- Scrolling with the mouse wheel in reading mode prints an error in the console.
- Blog tags repeat a word ("Systems, Architecture, Architecture").
- `cat` matches part of a name, so it can open the wrong post.
- The ASCII box borders don't line up, because the web font is missing the box-drawing characters.
- Reading mode needs a keyboard (J and K), so it doesn't work on a phone.

---

## Step 4: Document every file

**Status:** ⬜ After Step 3, so each comment is written once, for the file's final shape.

Every file gets:

- **a comment at the top:** what the file is for, and how it fits with the others;
- **a doc comment (`/** ... */`) on everything it exports:** what a function returns, what a component
  shows, and what each prop is for, with a short example;
- **short comments on lines that aren't obvious:** the *why*, not a repeat of the code.

Why `/** ... */` and not `//`: VS Code shows these comments when you hover over the name, anywhere it's
used. Hover over `navigate` in `App.tsx`, and you read what it does without opening `router.tsx`.

A good time for one more tidy-up, too: one formatting style in every file. Today some files use 2 spaces
and some 4, and spacing differs. A formatter such as Prettier can fix every file the same way, in one commit.

---

## Step 5: Real details, no fake features

**Status:** ⬜ This must be done **before** the site goes online (Step 6).

The template was made for a made-up person. Put online under your name, it would claim work you
didn't do ([review.md, Part 1](review.md#part-1-fix-before-publishing)).

- **The person:** "Alex Vance", the employers, the testimonial, the patent number, the "verified"
  numbers and the email are all invented. Replace them with your details, or remove them.
  The made-up projects and posts go too, or get replaced by a few real ones. (Step 7 moves them into a CMS.)
- **The contact form** says "Dispatch Confirmed" but sends nothing. Connect it to a form service, or
  replace it with a plain email link.
- **Your resume:** put the real PDF at `public/resume.pdf`. The download buttons already point there.
- **Photos:** the home page downloads 4.6 MB, mostly five photos of about 1 MB each, shown at about
  380 pixels wide. Whatever photos you use, shrink them (WebP at twice the shown size is about 100 KB each).
- **The dark flash:** with Light Mode saved, the page shows dark for a moment on refresh. A tiny script
  in `index.html` that runs before React fixes it.

---

## Step 6: Put it online for free

**Status:** ⬜

`npm run build` turns the site into plain files in `dist/`. Any "static" host can serve plain files, and
several have free plans, for example Cloudflare Pages, Netlify, Vercel and GitHub Pages. We'll compare
their current terms when we get there. Most can connect to your GitHub repo, so every push to `main`
updates the site.

**One thing the host must do: send `index.html` for every address.** Your router works in the browser.
But on a refresh, or when someone opens a shared link like `/blog/my-post`, the browser asks the
*server* for `/blog/my-post`, and there's no such file. The host has to answer with `index.html`, and
then your router shows the right page. Hosts call this a "SPA fallback" or a "rewrite". Most have a
setting or a one-line file for it. Without it, every page except the home page breaks on refresh.

A free host gives you an address like `your-site.pages.dev`. Your own domain is optional, and costs a
small amount each year.

The `curl` and telnet idea needs a small server of your own, which a static host can't run. That's
a later step, after Step 7.

---

## Step 7: Content from a headless CMS

**Status:** ⬜

A **headless CMS** is a place to write and edit your posts and projects (in a web editor, or as files),
which has no say in how they look. "Headless" means it has no website of its own: your site fetches the
content and shows it.

**Why this will be easy:** `src/data/content.ts` is already the only door to the content (B1). Pages
call `getPosts()` and `getProject(id)`, and they don't know where the data comes from. Only that one
file has to change.

What the step involves:

- **Richer posts.** Today a post is a list of paragraphs with one code snippet, and headings are found
  by checking whether a paragraph starts with "CHAPTER". Real posts need headings, lists, images and
  many code blocks. So posts become Markdown or rich text ([review.md, Part 5](review.md#part-5-your-idea-publishing-blogs-and-projects-standalone)).
- **Other content too:** the About blocks and your personal details can live there as well.
- **One choice to make, at that step:**
  - **Git-based** (for example Decap CMS or TinaCMS). Your content is Markdown files in this repo, and
    the CMS is a web editor on top of them. Free, nothing extra to run, and every change is in git.
    The site reads the files when it's built. The review recommends starting this way.
  - **Hosted** (for example Sanity, Contentful or Storyblok). Your content lives in their cloud, and the
    site fetches it over the internet. Free plans, polished editors, and you can publish without a new
    build. But the data now arrives *later*, so pages need a "loading" state. That's one new idea,
    and it gets its own lesson.

This step also helps the terminal server idea: once content is plain data instead of a file that imports
images, a server without React can read it too.

---

## Later ideas

- **`curl` and telnet:** a text version of the site, for people in a terminal
  ([review.md, Part 4](review.md#part-4-your-idea-a-terminal-version-of-the-site-for-curl-and-telnet)).
  Needs Step 3 and Step 7 first, and a small server.
- **An RSS feed and a sitemap,** made from the same content as the site.
- **The 404 game:** it looks for droid images that don't exist, and it blocks the down arrow and the S key
  for the whole window, even before the game starts.
