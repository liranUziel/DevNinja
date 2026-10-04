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
  terminal/            (its own guide later)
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

✅ **Check:** click all four buttons. Each says "Copied" and comes back.
💾 **Commit:** `Split: CopyButton`

---

### A3 · SectionHeading

📁 **File:** [src/components/SectionHeading.tsx](../src/components/SectionHeading.tsx) (new: create it)
📁 **Change:** [src/App.tsx](../src/App.tsx)

![A section heading: small label line plus big title with an italic word](img/split/A3-sectionheading.jpg)

📖 **What it is:** the small grey label line ("I. Selected Works · …") above a big title
whose last word is italic ("Recent Systems & *Case Studies*"). It appears 8 times:
4 sections on the home page, the contact box, and the top of the Portfolio, Blog and About pages.

✂️ **Do this:**

1. Take the one under `{/* 2. Home Portfolio Preview Section ... */}` (around line 917): the small `<div>` label plus the `<h2>`.
2. The page tops use a bigger `<h1>` instead of `<h2>`. One prop picks which.
3. Replace all 8.

🧩 **Props:** `kicker: string` (the small label), `title: string` ("Recent Systems &"),
`italic: string` ("Case Studies"), `as?: 'h1' | 'h2'` (default `'h2'`; `'h1'` = page title, bigger text).

✅ **Check:** every heading looks the same as before.
💾 **Commit:** `Split: SectionHeading`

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

🧩 **Props:** `label: string` (for screen readers), `options: string[]`, `selected: string`,
`onSelect: (option: string) => void` (what to do when one is clicked).

✅ **Check:** clicking a category or topic still filters the list.
💾 **Commit:** `Split: ButtonGroup`

---

### A5 · CodeBlock

📁 **File:** [src/components/CodeBlock.tsx](../src/components/CodeBlock.tsx) (new: create it)
📁 **Change:** [src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx), [src/components/ProjectDetailView.tsx](../src/components/ProjectDetailView.tsx)

![A code box with line numbers and a Copy Code button](img/split/A5-codeblock.jpg)

📖 **What it is:** the dark code box with a title bar, line numbers and a Copy Code button.
Both detail pages have their own copy of it, including their own `renderHighlightedCode` function.

✂️ **Do this:**

1. Move the box from `BlogDetailView.tsx` (search `Syntax-Highlighted Code Block`, around line 182) into the component.
2. Move `renderHighlightedCode` in too. Use the **blog** version: it treats both `//` and `#` as comments, the project one only `//`.
3. Use your `CopyButton` from A2 for the copy button.
4. Replace the code box in both detail views. In `ProjectDetailView.tsx` it's inside the sections loop
   (search `sec.codeBlock &&`).

🧩 **Props:** `code: string`, `language: string`, `title: string` (a file name, or "Reference Implementation"),
`caption?: string` (the grey line under project code boxes).

✅ **Check:** a blog post and a project page both show their code box and Copy Code works.
💾 **Commit:** `Split: CodeBlock`

---

## Phase B: The data door

### B1 · content.ts (you write this one)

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
4. The types (`ProjectItem`, `BlogPost`) stay in `portfolioData.ts` for now.
5. Leave `TerminalMode.tsx` alone. It gets its own guide.

🧩 **Signatures:** `getProjects(): ProjectItem[]`, `getProject(id: string): ProjectItem | undefined`, and the same for posts.

✅ **Check:** home shows 3 projects and 3 posts, newest first, as before.
💾 **Commit:** `Data: content.ts`

---

## Phase C: Real addresses (you write the router)

![Before: /blogs?blog_id=... After: /blog/... plus the list of every address](img/split/C1-router.jpg)

Today the page is chosen by 3 pieces of state (`activePage`, `selectedProject`, `selectedBlogPost`),
with 19 calls to `switchPage`, `openProjectPage` and `openBlogPostPage` to change them.
After this phase, **the address is the state**. Every link is just a link,
and no component needs a "go somewhere" prop. This also fixes the broken terminal share link.

### C1 · router.tsx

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
`Link({ to, className, children })`.

💾 **Commit:** `Router: usePath, navigate, Link`

### C2 · App.tsx uses the router

📁 **File:** [src/App.tsx](../src/App.tsx) (already exists)

✂️ **Do this:**

1. Delete the state `activePage`, `selectedProject`, `selectedBlogPost`, the big `useEffect` that reads the URL
   (search `syncStateFromUrl`, around line 73), and `openBlogPostPage`, `openProjectPage`, `switchPage`.
2. Add `const path = usePath();` and split it into parts: `/blog/my-post` → `['blog', 'my-post']`.
3. Pick the page from the parts. The table in the picture lists every address.
   For `/blog/<id>`, `getPost(id)` finds the post; if it returns `undefined`, show the 404 page.
4. Replace the 19 calls:
   - Buttons that go to a page become `<Link to="/projects">` (or `/blog`, `/about`, `/`).
   - Opening a project or post becomes `<Link to={'/projects/' + project.id}>`.
   - **Contact Me** in the hero scrolls down the same page, so it becomes a plain
     `<a href="#section-contact">`. No router needed.
5. The header highlights the current page. Compare the first part of the path (`'blog'`) with each link.

✅ **Check:** click everything. Then refresh on `/blog/zero-allocation-state-machines`: the post opens.
Back and Forward work.
💾 **Commit:** `Router: App picks the page from the address`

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

---

### F2 · ProjectsPage

📁 **File:** [src/pages/ProjectsPage.tsx](../src/pages/ProjectsPage.tsx) (new: create it)

![The Portfolio page with its parts outlined](img/split/F2-projectspage.jpg)

✂️ **Do this:**

1. Cut the portfolio branch (starts at `activePage === 'portfolio'`, around line 572).
2. **State moves along:** `categoryFilter`, `selectedTechTag`, `projectSearch`, the
   `CategoryFilter` type, `allUniqueTechTags` and `filteredAllProjects`. Only this page uses them.
3. Here the tag buttons stay clickable (they filter), so `TechTagRect` keeps its `onClick`.

🧩 **Props:** none.

💾 **Commit:** `Split: ProjectsPage`

---

### F3 · BlogPage

📁 **File:** [src/pages/BlogPage.tsx](../src/pages/BlogPage.tsx) (new: create it)

![The Blog page with its parts outlined](img/split/F3-blogpage.jpg)

✂️ **Do this:** cut the blog branch (`activePage === 'blog'`, around line 687).
**State moves along:** `blogTopicFilter`, `allBlogTopics`, `filteredAllBlogs`.

💾 **Commit:** `Split: BlogPage`

---

### F4 · AboutPage

📁 **File:** [src/pages/AboutPage.tsx](../src/pages/AboutPage.tsx) (new: create it)

![The About page: a heading and the grid](img/split/F4-aboutpage.jpg)

✂️ **Do this:** cut the about branch (`activePage === 'about'`, around line 738).
After D3 it's only a `SectionHeading` and `<AboutGrid />`. About 15 lines.

💾 **Commit:** `Split: AboutPage`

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

---

### F6 · BlogPostPage (replaces BlogDetailView)

📁 **File:** [src/pages/BlogPostPage.tsx](../src/pages/BlogPostPage.tsx) (new: create it)
📁 **Also new:** [src/components/PostBody.tsx](../src/components/PostBody.tsx), [src/components/KeyTakeaways.tsx](../src/components/KeyTakeaways.tsx)
📁 **Delete afterwards:** [src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx)

![A blog post page with every part outlined](img/split/F6-blogpostpage.jpg)

📖 **What it is:** one blog post. Each outlined box in the picture is one brick.

✂️ **Do this:**

1. Move what's left of `BlogDetailView.tsx` into `BlogPostPage`. It gets the `id` from the address
   (App passes it in), loads the post with `getPost(id)`, and shows the 404 page if there isn't one.
2. **PostBody:** cut `{/* Full Article Prose Body */}` (the paragraphs, including the `CHAPTER` trick)
   into its own file. **This is the one file Sanity replaces later**, so it's worth isolating.
3. **KeyTakeaways:** cut `{/* Key Architectural Takeaways Box */}` into its own small file.
4. Use `BackBar` (with `CopyButton` on the right), `CodeBlock`, `PrevNextNav`, and 2 `BlogRow`s for related posts.
5. The post header and the cover image are used once and are short, so they stay inline.
6. Delete `BlogDetailView.tsx`.

🧩 **Props:** `BlogPostPage`: `id: string`. `PostBody`: `paragraphs: string[]`. `KeyTakeaways`: `items: string[]`.

✅ **Check:** open every post from the Blog page. Previous/Next wrap around. A wrong id (`/blog/nope`) shows the 404 page.
💾 **Commit:** `Split: BlogPostPage`

---

### F7 · ProjectPage (replaces ProjectDetailView)

📁 **File:** [src/pages/ProjectPage.tsx](../src/pages/ProjectPage.tsx) (new: create it)
📁 **Delete afterwards:** [src/components/ProjectDetailView.tsx](../src/components/ProjectDetailView.tsx)

![A project page with every part outlined](img/split/F7-projectpage.jpg)

✂️ **Do this:** the same as F6, using `getProject(id)`. Related projects become 2 `ProjectCard`s.
The benchmark numbers stay inline for now. They're fake, and the content phase removes them.

🧩 **Props:** `id: string`.

💾 **Commit:** `Split: ProjectPage`

---

### F8 · NotFoundPage

📁 **Move:** the folder [src/PageNotFound/](../src/PageNotFound/) → `src/pages/NotFound/`
📁 **Rename:** `pagenotfound.jsx` → `NotFoundPage.jsx`

![The 404 page and its game](img/split/F8-notfound.jpg)

📖 Your 404 game stays exactly as it is. Only its folder moves, so all pages live in one place.
Don't change `pagenotfoundSketch.js`. That's your code. Cleaning up the canvas helper (`skatch.jsx`) is its own step later.

💾 **Commit:** `Move: NotFoundPage into pages/`

---

### F9 · What's left in App.tsx

📁 **File:** [src/App.tsx](../src/App.tsx) (already exists)

![App picks Header + one page + Footer, or the terminal](img/split/F9-app.jpg)

📖 By now `App.tsx` should only:

1. hold the `theme` and `phosphor` state, plus the effect that sets `class="dark"`;
2. show `TerminalMode` when the theme is `terminal`;
3. otherwise show `Header`, **one page picked from the address**, and `Footer`.

Aim for about 70 lines. Delete leftover imports and types (`ActivePage` for example). If
`npm run typecheck` is clean, you're done.

💾 **Commit:** `Split: App.tsx is just the frame`

---

## After this

- **Optional renames:** `TechTagRect` → `Tag`. `ResilientImage` is a fine name (an image that falls back nicely), so keep it.
- **Terminal:** `TerminalMode.tsx` (1,335 lines) gets its own guide. It splits differently:
  the screen (React), the commands (`help`, `ls`, `cat`), the ASCII drawing, and the two games.
  The commands and drawing must work without React, so the curl and telnet server can reuse them later.
- **Stuck?** At any step you can ask me to do that step instead (our deal), or to review what you did.
  `git diff` shows me exactly what you changed.
