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
