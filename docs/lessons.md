# Lessons: the parts you write yourself

Some steps in [split-plan.md](split-plan.md) are yours to write from scratch, not cut and paste.
These lessons teach the ideas behind them first, so you know *why* each line is there.

Read the lessons **before** the step they belong to:

- Before **B1 · content.ts**: Lessons 1, 2, 3
- Before **C1 · router.tsx**: Lessons 4, 5, 6, 7, 8
- Before **C2 · App.tsx uses the router**: Lesson 9
- For **"Your turn: remember the theme"** (end of step 1 in [walkthrough.md](walkthrough.md)): Lesson 10

Every lesson has the same parts:

- 📖 **The idea**, in plain words.
- 🖼 **A picture.**
- 🧪 **An example** that is *not* about your site, so you learn the idea and not just the answer.
- 🔬 **Try it**: small experiments you type into the browser console.
- ⚠️ **Common mistakes.**

After each group of lessons there's a 📝 **Homework**: the exact file and function names to write,
and a list of checks that tell you it works. When you're done, compare with the 🔍 box at the end
of that step in split-plan.md, or send me your `git diff` to review.

## How to open the browser console

Run `npm run dev` and open the site (usually `http://localhost:5173`).
Press **F12**, then click the **Console** tab. You can type JavaScript there and press Enter to run it.
The result shows on the next line.

---

## Lesson 1: A module is a library desk

🎯 **You need this for:** B1 · `src/data/content.ts`

### 📖 The idea

Every `.ts` file is a **module**: a little room of its own. Things inside it are private,
unless you put `export` in front of them. Other files can only use what's exported.

Think of a library. Visitors don't walk into the back room and dig through the shelves.
They ask at the **desk**: "can I have the book called Dune?" The desk goes and gets it.

If one day the books move to a warehouse across town, the visitors don't notice.
They still ask the same desk the same question.

![Visitors ask the desk; the desk fetches from the back room, later from a warehouse](img/lessons/L1-door.jpg)

That's exactly what `content.ts` is for. Pages are the visitors. `portfolioData.ts` is the back room.
Later the "warehouse" is Sanity, and the pages never change, because they only ever talked to the desk.

### 🧪 Example

```ts
// books.ts
export interface Book {
  id: string;
  title: string;
}

// No "export": other files can't reach this list directly.
const BOOKS: Book[] = [
  { id: 'dune', title: 'Dune' },
  { id: 'hobbit', title: 'The Hobbit' },
];

// The desk: the only way in.
export function getBooks(): Book[] {
  return BOOKS;
}
```

```ts
// shelf-page.ts
import { getBooks } from './books';

const books = getBooks(); // works
// BOOKS                  // error: BOOKS isn't exported, so this file can't see it
```

**Passing a type through the desk.** Sometimes the desk file gets a type from somewhere else and
wants to hand it on, so visitors only need one import:

```ts
// desk.ts
import type { Book } from './books';
export type { Book }; // "anyone who imports from me can have Book too"
```

`import type` / `export type` move only the *type* (the shape). No code is copied.

### ⚠️ Common mistakes

- Exporting the raw list "just in case". Then some page will use it directly, and the desk stops
  being the only way in.
- Forgetting `export` on a function, then getting "has no exported member" in another file.

---

## Lesson 2: Sorting without breaking the original

🎯 **You need this for:** B1 (`getProjects`, `getPosts` return the newest first)

### 📖 The idea

`list.sort(compare)` puts the items in order. Two things to know:

**1. `sort` changes the list itself.** It doesn't make a new list. If you sort the real data array,
every other part of the site that uses that array sees it reordered too. So copy first:
`[...list]` makes a new array with the same items (the `...` "spreads" them into a new `[ ]`).

**2. You tell `sort` how to order things with a compare function.** `sort` keeps picking two
items, `a` and `b`, and asks your function about them. Your function answers with a number:

![Sort asks about two items at a time: less than 0 means a first, more than 0 means b first](img/lessons/L2-sort.jpg)

For text, `x.localeCompare(y)` gives exactly that kind of number: negative if `x` comes before `y`
alphabetically, positive if after, 0 if equal.

**Dates written as `'2026-09-30'` sort correctly as plain text**, because the biggest unit (the year)
comes first, then month, then day. That's why the data uses that format.

`a.localeCompare(b)` gives oldest first. Swap them, `b.localeCompare(a)`, for **newest first**.

### 🧪 Example

```js
const movies = [
  { title: 'Up', year: '2009' },
  { title: 'Coco', year: '2017' },
  { title: 'Cars', year: '2006' },
];

const newestFirst = [...movies].sort((a, b) => b.year.localeCompare(a.year));
// newestFirst: Coco (2017), Up (2009), Cars (2006)
// movies:      still Up, Coco, Cars, because we sorted a copy
```

The compare function can also live on its own with a name, which reads nicely:
`function newestFirst(a, b) { return b.year.localeCompare(a.year); }` then `[...movies].sort(newestFirst)`.

### 🔬 Try it

Paste the `movies` list into the console, then run each line and look at the result:

```js
[...movies].sort((a, b) => b.year.localeCompare(a.year)).map((m) => m.title)
// ['Coco', 'Up', 'Cars']
movies.map((m) => m.title)
// ['Up', 'Coco', 'Cars']   ← unchanged

movies.sort((a, b) => b.year.localeCompare(a.year));   // no copy this time
movies.map((m) => m.title)
// ['Coco', 'Up', 'Cars']   ← the original list changed!
```

### ⚠️ Common mistakes

- `PROJECTS.sort(...)` without the copy. It works, but it quietly reorders the real data.
- Getting oldest-first by mistake: if the order looks backwards, swap `a` and `b`.

---

## Lesson 3: Finding one thing, or nothing

🎯 **You need this for:** B1 (`getProject(id)`, `getPost(id)`)

### 📖 The idea

`list.find(test)` walks along the list and returns the **first** item where your test is true.
If nothing matches, it walks off the end and returns **`undefined`**.

![find stops at the first match; with no match it returns undefined](img/lessons/L3-find.jpg)

Because "nothing found" is a real possibility, the honest return type is `Movie | undefined`
("a Movie, or undefined"). TypeScript then **makes the caller check** before using it.
That's a good thing: it's how the site will know to show the 404 page instead of crashing.

### 🧪 Example

```ts
function getMovie(title: string): Movie | undefined {
  return MOVIES.find((m) => m.title === title);
}

const movie = getMovie('Nemo');
console.log(movie.year);              // ✗ TypeScript: 'movie' is possibly 'undefined'.
if (movie) console.log(movie.year);   // ✓ inside the if, TypeScript knows it's a Movie
```

### 🔬 Try it

With the `movies` list still in the console:

```js
movies.find((m) => m.title === 'Coco')   // { title: 'Coco', year: '2017' }
movies.find((m) => m.title === 'Nemo')   // undefined
```

### ⚠️ Common mistakes

- Using `.filter()` instead. It returns a *list* (maybe empty), not one item.
- Writing the return type as just `Movie`. Then TypeScript stops warning callers, and a wrong address crashes the page.

---

## 📝 Homework B1: `src/data/content.ts`

📁 **File:** [src/data/content.ts](../src/data/content.ts) (new: create it)

Write these, reading from `./portfolioData`:

- `getProjects(): ProjectItem[]`: all projects, newest `updatedAt` first, without changing `PROJECTS`.
- `getProject(id: string): ProjectItem | undefined`
- `getPosts(): BlogPost[]`: all posts, newest `updatedAt` first.
- `getPost(id: string): BlogPost | undefined`
- `getAboutBlocks(): MasonryBlock[]`
- Pass the types through: `ProjectItem`, `BlogPost`, `MasonryBlock`.

Bonus: both sorts use the same compare logic. Write it once as a named function and use it in both.

✅ **Done when:**

- `npm run typecheck` is clean.
- The home page still shows the 3 newest projects and 3 newest posts.
- `App.tsx` no longer imports `PROJECTS`, `BLOG_POSTS` or `ABOUT_MASONRY`.

🔍 Then compare with the box at the end of **B1** in split-plan.md.

---

## Lesson 4: Reading the address

🎯 **You need this for:** C1 · `src/router.tsx` (`usePath`)

### 📖 The idea

The address in the browser's address bar has parts, and JavaScript can read each one from
`window.location` (or just `location`).

![The parts of an address: host, pathname, search, hash](img/lessons/L4-url.jpg)

The router only cares about the **pathname**: the part that says *which page*.

### 🔬 Try it

Open `http://localhost:5173/about?ref=home#comments` and type in the console:

```js
location.pathname   // '/about'
location.search     // '?ref=home'
location.hash       // '#comments'
location.host       // 'localhost:5173'
```

---

## Lesson 5: Changing the address without loading a page

🎯 **You need this for:** C1 (`navigate`)

### 📖 The idea

When you click a normal link, the browser throws the page away and asks the server for a new one.
For a React site that means everything starts over: the screen flashes, and any state (like Light Mode) is lost.

The browser keeps a **history pile**: one card per address you visited.
Back and Forward move up and down the pile.

`history.pushState(null, '', '/about')` adds a card to the pile and changes the address bar,
**but loads nothing and tells nobody**. The page stays exactly as it is.
That's what we want: the address changes, then *we* decide what to show.

![The history pile: pushState adds a card silently; Back and Forward move and fire popstate](img/lessons/L5-history.jpg)

(The `null` and `''` are two old arguments almost nobody uses. Always pass them like that.)

### 🔬 Try it

On your site's home page, in the console:

```js
history.pushState(null, '', '/hello')
```

1. Look at the address bar: it says `/hello`. The page didn't change at all. **pushState is silent.**
2. Press the browser's **Back** button: the address goes back to `/`.
3. Press **Forward**: the address is `/hello` again, and this time **the 404 page appears**.
   Why now and not in step 1? Because the Forward button fires an event, and today's `App.tsx`
   listens for it (that's its `syncStateFromUrl`). Lesson 6 is about exactly that.

---

## Lesson 6: Events: listening, and ringing the bell yourself

🎯 **You need this for:** C1 (`usePath` listens, `navigate` announces)

### 📖 The idea

An **event** is the browser saying "something just happened". You can ask to be told:

```js
window.addEventListener('popstate', myFunction);   // "call myFunction whenever popstate happens"
window.removeEventListener('popstate', myFunction); // "stop calling it"
```

The Back and Forward buttons fire an event called **`popstate`** on `window`.
`pushState` fires **nothing** (Lesson 5).

The trick for the router: after `pushState`, **ring the bell yourself**:

```js
window.dispatchEvent(new PopStateEvent('popstate'));
```

Everyone listening for `popstate` hears it, exactly as if Back had been pressed.
So one listener handles all three cases: Back, Forward, and your own `navigate`.

![Back/Forward and dispatchEvent ring the popstate bell; pushState never does; listeners hear it](img/lessons/L6-events.jpg)

### 🔬 Try it

On the home page, in the console, run these one at a time:

```js
const onPop = () => console.log('popstate! address is now', location.pathname);
window.addEventListener('popstate', onPop);

history.pushState(null, '', '/one');
// nothing is printed: pushState is silent

window.dispatchEvent(new PopStateEvent('popstate'));
// prints: popstate! address is now /one
// ...and the site shows the 404 page, because it heard your bell too.
// Your 404 game's hidden console message appears as well.

history.back();
// prints: popstate! address is now /

window.removeEventListener('popstate', onPop);
history.forward();
// nothing printed by onPop any more (it stopped listening)
```

### ⚠️ Common mistakes

- **Removing with a new function.** `removeEventListener('popstate', () => ...)` does nothing,
  because that arrow is a *different* function from the one you added. Keep the function in a variable
  (like `onPop`) and pass that same variable to both.
- Forgetting to remove a listener. It keeps running even after the thing that added it is gone.

---

## Lesson 7: A hook that follows something outside React

🎯 **You need this for:** C1 (`usePath`)

### 📖 The idea

React only re-draws a component when its **state** changes. The address lives outside React,
in the browser. React doesn't know when it changes.

So we build a bridge, a **custom hook**:

1. Keep a copy of the value in state, starting with its current value.
2. When the component appears, start listening for the event that means "it changed".
   When it fires, put the new value into state, and React re-draws.
3. When the component goes away, stop listening. `useEffect` does this with the function you **return**
   from it (the "cleanup").

![The hook's life: read, listen, event, re-render, stop listening](img/lessons/L7-hook.jpg)

A custom hook is just a function whose name starts with `use` and that calls other hooks.
Any component can call it and get the live value.

### 🧪 Example: the window's width

This follows the browser window's width. The `resize` event fires whenever the window changes size.

```tsx
import { useEffect, useState } from 'react';

export function useWindowWidth(): number {
  // 1. Start with the width right now.
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    // 2. When it changes, copy the new width into state.
    const update = () => setWidth(window.innerWidth);
    window.addEventListener('resize', update);
    // 3. Cleanup: stop listening when the component goes away.
    return () => window.removeEventListener('resize', update);
  }, []); // [] = set this up once, not on every render

  return width;
}
```

Any component can now write `const width = useWindowWidth();` and it re-draws whenever the window is resized.

`usePath` is the same shape. Ask yourself two questions: *which value* do I copy, and *which event* tells me it changed?
Lessons 4 and 6 have both answers.

### 🔬 Try it (optional)

Put `useWindowWidth` and this tiny component at the bottom of `App.tsx`:

```tsx
function WidthBadge() {
  return <div className="fixed bottom-2 right-2 z-50 font-mono text-xs">{useWindowWidth()}px</div>;
}
```

Add `<WidthBadge />` just before `<Footer />` (or the footer's spot), then resize the browser window and
watch the number change. **Remove both afterwards.**

### ⚠️ Common mistakes

- Forgetting the `[]` at the end of `useEffect`. Then it adds a new listener after *every* render.
- Calling a hook inside an `if`, or after an early `return`. Hooks must run in the same order every render,
  so call them at the top of the component.

---

## Lesson 8: Taking over a link click

🎯 **You need this for:** C1 (`Link`)

### 📖 The idea

A click on `<a href="/about">` makes the browser load a whole new page (Lesson 5).
Inside a click handler, **`e.preventDefault()`** says "browser, don't do your normal thing".
Then you can call your own `navigate('/about')` instead.

But people use links in other ways too, and those should keep working:

- **Ctrl+click** (Cmd on a Mac) or the **middle button** opens a new tab.
- **Shift+click** opens a new window.

So only take over a **plain left click**. `e.button` is 0 for the left button, and `e.ctrlKey`, `e.metaKey`
(Cmd), `e.shiftKey`, `e.altKey` say whether those keys were held.

![A plain left click is handled by the site; anything else is left to the browser](img/lessons/L8-click.jpg)

**Why keep a real `<a href>` at all,** instead of a `<button>` that calls `navigate`? Because then:
hovering shows the address in the corner, right-click → "Copy link" works, Tab reaches it,
screen readers announce it as a link, and Ctrl+click opens a new tab. You get all that for free.

### 🧪 Example: a link that logs instead of leaving

```tsx
import type { MouseEvent, ReactNode } from 'react';

interface LoggingLinkProps {
  href: string;
  children: ReactNode;
}

export function LoggingLink({ href, children }: LoggingLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Not a plain left click? Let the browser do what it normally does.
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    console.log('would go to', href);
  };

  return (
    <a href={href} onClick={handleClick}>
      {children}
    </a>
  );
}
```

Your `Link` is the same idea, except it calls `navigate(to)` instead of `console.log`,
and passes `className` on to the `<a>` so it can be styled.

**One more thing for later:** the phone menu (step E2) needs to close itself when a link is clicked.
So give `Link` an optional `onClick` prop too, and call it first thing inside your click handler.

### 🔬 Try it (optional)

Put `<LoggingLink href="/about">test link</LoggingLink>` somewhere on the page for a minute:
a plain click prints to the console and stays put; Ctrl+click opens `/about` in a new tab. Remove it afterwards.

---

## 📝 Homework C1: `src/router.tsx`

📁 **File:** [src/router.tsx](../src/router.tsx) (new: create it)

Write and export:

- `usePath(): string`: the current pathname, kept up to date (Lessons 4, 6, 7).
- `navigate(to: string): void`: change the address without loading (Lesson 5), ring the `popstate` bell
  (Lesson 6), and scroll to the top with `window.scrollTo(0, 0)`, like a real page change.
- `Link({ to, className, children, onClick? })`: a real `<a href={to}>` that takes over plain left clicks (Lesson 8).

✅ **Done when:** test it before step C2 with a tiny test component at the bottom of `App.tsx`
(a component of its own, so the hook runs at its top, as Lesson 7 says):

```tsx
function RouterTest() {
  return (
    <div className="fixed bottom-2 right-2 z-50 font-mono text-xs">
      {usePath()} <Link to="/about">go</Link>
    </div>
  );
}
```

Render `<RouterTest />` next to the footer, then check:

- It shows the current path, like `/`.
- In the console, type `console.log('still here')`. Click **go**: the address and the text change
  to `/about`, and the console message is **still there**. (A real page load clears the console,
  so this proves nothing reloaded.)
- Pressing **Back** changes the text back to `/`.
- **Ctrl+click** on **go** opens a new tab.
- `npm run typecheck` is clean.

Remove `RouterTest`, then compare with the 🔍 box at the end of **C1** in split-plan.md.

---

## Lesson 9: Turning an address into a page

🎯 **You need this for:** C2 · `src/App.tsx`

### 📖 The idea

**Splitting the path into parts.** `'/blog/my-post'.split('/')` cuts the text at every `/`.
Because the path *starts* with `/`, the first piece is an empty string.
`.filter(Boolean)` throws away the empty pieces. Then **array destructuring**,
`const [section, id] = parts`, gives the first two parts names. Missing parts become `undefined`.

![From '/blog/my-post' to section and id, step by step](img/lessons/L9-split.jpg)

**Don't store what you can work out.** The old `App.tsx` kept three pieces of state
(`activePage`, `selectedProject`, `selectedBlogPost`) *and* the address. It needed a whole function,
`syncStateFromUrl`, to keep them agreeing with each other, and every bug in that area came from them not agreeing.

The new way: the **address is the only truth**. Every time App draws, it *works out* the page from
the address. A worked-out value can never be out of date, because it's recalculated every time.
This is called **derived state**.

### 🧪 Example: a shop

```ts
function describe(path: string): string {
  const [section, id] = path.split('/').filter(Boolean);

  if (!section) return 'the front page';
  if (section === 'shop' && !id) return 'the list of all products';
  if (section === 'shop') return `product ${id}`;
  return 'not found';
}

describe('/');          // 'the front page'
describe('/shop');      // 'the list of all products'
describe('/shop/42');   // 'product 42'
describe('/about');     // 'not found'
```

The order of the `if`s matters: the most specific checks come first, and anything that matches
nothing falls through to "not found" at the end.

### 🔬 Try it

```js
'/blog/my-post'.split('/')                   // ['', 'blog', 'my-post']
'/blog/my-post'.split('/').filter(Boolean)   // ['blog', 'my-post']
'/'.split('/').filter(Boolean)               // []
const [section, id] = '/shop/shoes'.split('/').filter(Boolean);
section   // 'shop'
id        // 'shoes'
```

Paste the `describe` function too, and try your own paths.

### ⚠️ Common mistakes

- Forgetting `filter(Boolean)`. Then `section` is always `''` (the empty first piece).
- Keeping the old state *and* adding the new path. Now there are two truths again. Delete the old state.

### 📝 Homework C2

Do step **C2** in split-plan.md. It now makes sense line by line: work out `section` and `id`
from `usePath()`, then work out `selectedProject`, `selectedBlogPost` and `activePage` from those,
instead of keeping them in state. Its checks and its 🔍 box are in split-plan.md.

---

## Lesson 10: Remembering a setting

🎯 **You need this for:** "Your turn: remember the theme" (end of step 1 in walkthrough.md)

### 📖 The idea

**`localStorage`** is a small notebook the browser keeps for each website. It survives refreshing
and closing the browser. It stores only **text**, under a name (a **key**):

- `localStorage.setItem('fontSize', 'large')` writes.
- `localStorage.getItem('fontSize')` reads. It gives `'large'`, or **`null`** if nothing was saved.

Three careful habits:

1. **It can throw an error.** Some private windows and some privacy settings block it.
   Wrap reads and writes in `try { ... } catch { ... }` so the site still works without it.
2. **Check what you read.** Anyone can type anything into the notebook from the console.
   Only accept the values you expect, and fall back to a default otherwise.
3. **Read it once, at the start.** `useState(someFunction)` (the function itself, *without* `()`) tells React:
   "call this once to get the starting value". Then save in a `useEffect` whenever the value changes.

![The notebook, and how a component reads it once and saves on change](img/lessons/L10-storage.jpg)

### 🧪 Example: remembering a font size

```tsx
type FontSize = 'small' | 'large';

function readSavedFontSize(): FontSize {
  try {
    const saved = localStorage.getItem('fontSize');
    if (saved === 'small' || saved === 'large') return saved;
  } catch {
    // Storage is blocked (some private windows): use the default.
  }
  return 'small';
}

function Settings() {
  // No () after readSavedFontSize: React calls it once, for the starting value.
  const [fontSize, setFontSize] = useState<FontSize>(readSavedFontSize);

  // Save whenever it changes.
  useEffect(() => {
    try {
      localStorage.setItem('fontSize', fontSize);
    } catch {
      // Can't save: the setting just won't be remembered.
    }
  }, [fontSize]);

  return (
    <button onClick={() => setFontSize(fontSize === 'small' ? 'large' : 'small')}>{fontSize}</button>
  );
}
```

### 🔬 Try it

```js
localStorage.setItem('hello', 'world')
// now refresh the page (F5), then:
localStorage.getItem('hello')     // 'world'  ← it survived the refresh
localStorage.getItem('nothing')   // null
localStorage.removeItem('hello')  // clean up
```

In dev tools, the **Application** tab → **Local Storage** shows the whole notebook for the site.

### ⚠️ Common mistakes

- `useState(readSaved())` *with* `()` works, but reads the notebook on every render instead of once.
- Trusting the saved text without checking it, then ending up in a theme called `'banana'`.

## 📝 Homework: remember the theme

📁 **File:** [src/App.tsx](../src/App.tsx) (already exists)

- Write `readSavedTheme(): ThemeMode` that returns the saved `'light'` or `'dark'`, or `'dark'` if
  there's nothing (or junk) saved.
- Use it as the starting value of the `theme` state.
- In the effect that sets `class="dark"`, also save the theme, **except** when it's `'terminal'`.
  The terminal is a short visit, not a setting, so a refresh should never drop someone straight into it.

✅ **Done when:**

- Choose Light Mode, refresh: still light.
- Open the terminal, refresh: you're back on the site, in the theme you had before.
- In the console, `localStorage.setItem('theme', 'banana')`, refresh: dark, no errors.
- `npm run typecheck` is clean.

If you're doing the split steps too: your `App.tsx` will have these extra lines compared with the
F9 box in split-plan.md. That's expected.

<details>
<summary>🔍 Compare with my version</summary>

**In `src/App.tsx`**

```tsx
// Only light and dark are remembered. The terminal is a short visit, not a setting.
function readSavedTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage is blocked (some private windows): use the default.
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readSavedTheme);
  // ...

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    if (theme === 'terminal') return;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Can't save: the choice just won't be remembered.
    }
  }, [theme]);
```

</details>

You'll notice a split-second dark flash on refresh when Light Mode is saved, because `index.html` starts with
`class="dark"` before React runs. Fixing that needs a tiny script in `index.html`. Tell me when you get there.
