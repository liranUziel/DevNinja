# Walkthrough

This file explains why the code is shaped the way it is, one cleanup step at a time.
Each step is one git commit, so you can see exactly what changed with:

```sh
git log --oneline          # list the steps
git show <commit-id>       # see every line one step changed
```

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

📚 **Learn first:** [Lesson 10](lessons.md#lesson-10-remembering-a-setting) explains `localStorage`, has a worked example,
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
