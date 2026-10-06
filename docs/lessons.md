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

After each group of lessons there's a 📝 **Homework**, built like a school assignment: a goal, then numbered
**tasks**. Each task says what to build: its name, what it takes, what it gives back, what it must do, and an
**example** of it in use with the expected result. The lessons show the syntax. Each homework ends with
**Done when** checks, then points you to my version, so you can compare once you're finished.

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

## 📝 Homework B1: The data door

**Goal:** write a file that hands out the site's projects, blog posts and About blocks through five small functions,
so that no other file ever imports the raw data lists.

📁 **File:** create [src/data/content.ts](../src/data/content.ts)
📚 **Lessons you'll need:** 1, 2 and 3

> You've already done this homework. Go through the tasks and check your file against each one.
> Tasks 2 and 3 contain the two improvements from my review.

### Task 1 · Imports and types

At the top of `content.ts`, import the three data lists `PROJECTS`, `BLOG_POSTS` and `ABOUT_MASONRY`
from `./portfolioData`. From the same file, import the three types `ProjectItem`, `BlogPost` and
`MasonryBlock` as *types only*. Then export those same three types again from `content.ts`, so any other file can get
both the functions and the types from `content.ts` alone. Lesson 1, in the part "Passing a type through the desk",
shows the two kinds of line you need.

**Example:** when this task is done, another file can write this, and it works:

```ts
import type { BlogPost, ProjectItem } from './data/content';
```

### Task 2 · `newestFirst(a, b)`

Write a function named `newestFirst` that `.sort()` can use to put items in newest-first order.
It takes two items, `a` and `b`. Each item can be anything that has an `updatedAt` field holding a date
written as text, like `'2026-09-28'`. Give both parameters the type `{ updatedAt: string }`, so the
same function works for projects and for posts. The function returns a negative number when `a` is newer
than `b`, a positive number when `b` is newer than `a`, and `0` when both have the same date. Compare the two
dates as text with `localeCompare`, the way Lesson 2 sorts its movies by year. Don't export this function:
only `content.ts` uses it.

**Example:**

```ts
newestFirst({ updatedAt: '2026-09-28' }, { updatedAt: '2026-08-01' }); // -1  (a is newer)
newestFirst({ updatedAt: '2026-01-14' }, { updatedAt: '2026-06-22' }); // 1   (b is newer)
newestFirst({ updatedAt: '2026-05-12' }, { updatedAt: '2026-05-12' }); // 0   (same date)
```

### Task 3 · `getProjects()` and `getPosts()`

Write and export two functions that return a whole list, newest first. `getProjects` takes nothing and
returns every project, sorted with `newestFirst`. Its return type is `ProjectItem[]`. `getPosts` does the
same for the blog posts and returns a `BlogPost[]`. Neither function may change the order of the original
`PROJECTS` or `BLOG_POSTS` arrays. Sort a copy, never the original. Lesson 2 shows how to make the copy, and
what goes wrong without it.

**Example:**

```ts
getProjects().length;  // 6
getProjects()[0].id;   // 'hyperion-raft-mesh'  (updated 2026-09-28, the newest project)
getPosts().length;     // 7
getPosts()[0].id;      // 'modular-architecture-in-full-stack-systems'  (2026-09-30, the newest post)
```

### Task 4 · `getProject(id)` and `getPost(id)`

Write and export two functions that find one item by its id. `getProject` takes one `string`, `id`,
and returns the project whose `id` is exactly that text. When no project has that id, it returns `undefined`,
so its return type is `ProjectItem | undefined`. `getPost` does the same for the blog posts, with the return type
`BlogPost | undefined`. Use `.find`, as in Lesson 3. Don't sort anything here.

**Example:**

```ts
getProject('hyperion-raft-mesh');            // the Hyperion project object
getProject('nope');                          // undefined
getPost('zero-allocation-state-machines');   // the post whose readTime is '7 min read'
getPost('nope');                             // undefined
```

### Task 5 · `getAboutBlocks()`

Write and export a function named `getAboutBlocks` that takes nothing and returns the About blocks,
`ABOUT_MASONRY`, with the return type `MasonryBlock[]`.

**Example:**

```ts
getAboutBlocks().length;  // 6
getAboutBlocks()[0].id;   // 'bio-lead'
```

### Task 6 · Make `App.tsx` use the data door

Change `src/App.tsx` so it gets all of its data through `content.ts`:

- **Imports.** The import from `./data/portfolioData` keeps only the two types `ThemeMode` and `PhosphorColor`.
  Import the five functions from `./data/content`, and import the types `ProjectItem` and `BlogPost` from
  `./data/content` too.
- **Replace each use of the raw lists:**
  - `sortedProjects` gets its value from `getProjects()`, and `sortedBlogs` from `getPosts()`.
  - Inside the URL effect, the `.find(...)` on `BLOG_POSTS` becomes `getPost(blogIdParam)`, and the
    `.find(...)` on `PROJECTS` becomes `getProject(projectIdParam)`.
  - Both `ABOUT_MASONRY.map(` become `getAboutBlocks().map(`.

### ✅ Done when

- `npm run typecheck` is clean.
- The home page shows the same 3 projects and 3 posts, in the same order as before.
- Searching `App.tsx` for `PROJECTS`, `BLOG_POSTS` or `ABOUT_MASONRY` finds nothing.
- With `console.log(getProject('nope'));` as the first line inside `App`, the console prints `undefined`.
  Remove that line afterwards.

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

## 📝 Homework C1: The router

**Goal:** write three exports that let the site change pages without the browser reloading:

- a **hook** that tells any component what the current address is,
- a **function** that goes to a new address,
- a **link component** that uses that function.

📁 **File:** [src/router.tsx](../src/router.tsx) (you've already created it; it's empty)
📚 **Lessons you'll need:** 4, 5, 6, 7 and 8

This is how the three pieces you're about to write pass a click along:

![A click goes: Link, then navigate, then the popstate event, then usePath, then React re-draws, then App shows the page](img/lessons/HW-router-flow.jpg)

### Task 1 · `usePath()`

Write and export a custom hook named `usePath`. It takes nothing and returns the path part of the current
address as a `string`, like `'/blog/my-post'` (Lesson 4 shows where to read it from). The hook keeps the path
in a `useState` whose starting value is the browser's current path. It also listens for the `'popstate'` event
on `window`. Every time that event fires, it puts the browser's current path into the state, so the component
that called `usePath` re-renders with the new value. Set the listener up inside a `useEffect` that runs only once.
That `useEffect` must return a cleanup function that removes the *same* listener (Lesson 6, "Common mistakes").
Lesson 7's `useWindowWidth` is exactly this hook for a different value and a different event: use it as your
model. Import `useState` and `useEffect` from `'react'` at the top of the file.

**Example:**

```tsx
function WhereAmI() {
  const path = usePath();
  return <p>{path}</p>;
}
// On the About page this shows "/about".
// After you press the browser's Back button, it shows the previous page's path on its own.
```

### Task 2 · `navigate(to)`

Write and export a function named `navigate`. It takes one `string`, `to`, the address to go to (like `'/about'`),
and returns nothing (`void`). It does three things, in this order:

1. It changes the address in the address bar to `to` without loading a page, using `history.pushState` (Lesson 5).
2. It fires a `'popstate'` event on `window` itself, so every `usePath` in the site hears about the change.
   Lesson 6 shows how to fire it with `dispatchEvent`.
3. It scrolls the window back to the top.

**Example:**

```ts
navigate('/about');
// The address bar now shows /about, and nothing reloaded.
// Every usePath() now returns '/about'.
// The page is scrolled to the top.
```

### Task 3 · `<Link>`

Write and export a component named `Link`. It looks and acts like a normal link, but it switches pages with
`navigate` instead of making the browser reload. First write an interface `LinkProps` for its four props:

- `to`: the address, a `string`.
- `className`: an optional `string`.
- `children`: what's shown inside the link, of type `ReactNode`.
- `onClick`: an optional function that takes nothing and returns nothing.

**What it renders.** `Link` renders a real `<a>` element with `href` set to `to`, the given `className`, and the
children inside.

**What a click does.** First, it calls `onClick` if one was given. Then:

- On a **plain left click** (the left mouse button, with Ctrl, Cmd, Shift and Alt all *not* held), it stops the
  browser's normal page load and calls `navigate(to)`.
- On **any other click** (middle button, Ctrl+click and so on), it does nothing more, so the browser opens a new
  tab or window as usual.

Lesson 8's `LoggingLink` handles clicks in exactly this way. Import the types `MouseEvent` and `ReactNode` from
`'react'`. `MouseEvent<HTMLAnchorElement>` is the type of the click event on an `<a>`.

**Example:**

```tsx
<Link to="/blog" className="hover:underline">Blog</Link>
<Link to="/about" onClick={() => console.log('menu closed')}>About</Link>
```

- Clicking **Blog** switches to `/blog` without a reload.
- Ctrl+clicking **Blog** opens `/blog` in a new tab.
- Clicking **About** prints `menu closed` in the console, then switches to `/about`.

### Task 4 · Test your router

At the bottom of `App.tsx`, write a temporary component named `RouterTest`. It shows the result of `usePath()`,
and next to it a `<Link>` to `/about` with the text `go`. Give its outer `<div>` the classes
`fixed bottom-2 right-2 z-50 font-mono text-xs` so it sits in the bottom-right corner. Import `usePath` and `Link`
into `App.tsx`. Then render `<RouterTest />` just before the footer, and check:

- It shows `/` on the home page.
- Type `console.log('still here')` in the browser console, then click **go**. The address and the text both change
  to `/about`, the page switches to About, and your console message is still there. (A real reload would clear it.)
- Press the browser's **Back** button: the text shows `/` again.
- Ctrl+click **go**: `/about` opens in a new tab.
- `npm run typecheck` is clean.

When everything passes, delete `RouterTest` and `<RouterTest />`.

🔍 Then compare with the box at the end of **C1** in split-plan.md.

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

## 📝 Homework C2: App uses the router

**Goal:** `App.tsx` stops storing which page is open. On every render, it reads the address with `usePath()` and works
the page out from it. Every button or link that changes the page becomes a `<Link>` or a call to `navigate`.

📁 **Files:** [src/App.tsx](../src/App.tsx), and one line in [src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx)
📚 **Lesson you'll need:** 9

> The line numbers below are where things are *before you start*. They move as you edit,
> so find each place by searching (Ctrl+F) for the quoted text.

### Task 1 · The menu list

Import `Link`, `navigate` and `usePath` from `./router`. Then, just above `export default function App()`
(line 40), create a constant named `NAV_ITEMS` that lists the four menu entries. Each entry is an object with a
`label` (the text shown in the menu) and a `to` (the address it opens). The entries, in this order, are:

- Home → `/`
- Portfolio → `/projects`
- Blog → `/blog`
- About → `/about`

**Example:**

```ts
NAV_ITEMS.length;  // 4
NAV_ITEMS[2];      // { label: 'Blog', to: '/blog' }
```

### Task 2 · Work out the page from the address

Find `// Page & View State` (line 50). Delete the three `useState`s under it that hold `activePage`,
`selectedProject` and `selectedBlogPost`, and in the same place work out those three values from the address
instead:

1. Get the address with `usePath()`, and split it into its first two parts, `section` and `id`, exactly as in Lesson 9.
2. `selectedProject` is `getProject(id)` when `section` is `'projects'` *and* there is an `id`. In every other case
   it is `undefined`.
3. `selectedBlogPost` works the same way for `'blog'`, using `getPost(id)`.
4. `activePage` is declared with `let` and the type `ActivePage`. Its value is:
   - `'home'` when there is no section,
   - `'portfolio'` for exactly `/projects`,
   - `'blog'` for exactly `/blog`,
   - `'about'` for exactly `/about`,
   - `'notfound'` for every other address, including any address that has an `id`.

These lines must stay above `if (theme === 'terminal')`, where the old `useState`s were.

Your values must match this table. Each row is one address, with the values your code should give for it:

![For each address: section, id, selectedProject, selectedBlogPost, activePage, and which page shows](img/lessons/HW-app-flow.jpg)

### Task 3 · Delete the old way of switching pages

Delete the `useEffect` that starts with the comment `// Parse URL (` (lines 73 to 130). Then delete the three
functions after it, `openBlogPostPage`, `openProjectPage` and `switchPage` (lines 132 to 177).

After this, `npm run typecheck` shows 19 errors: one for every place that still calls one of those three
functions. Task 4 fixes them all.

### Task 4 · Replace every page switch

Fix each place using one of these three rules:

- **Rule 1 (`<Link>`):** an element whose only job is to open another page becomes a `<Link>` with the right `to`.
  Remove its `type`, `href` and `onClick`. Keep its `className` and everything inside it.
- **Rule 2 (`navigate`):** where the code needs a *function*, call `navigate` with the address instead.
  That's the `onBack`, `onSelectProject`, `onSelectPost` and `onGoHome` props, and the `onClick` of a card or row.
- **Rule 3 (plain `<a>`):** **Contact Me** only scrolls down the same page. It becomes a plain `<a>` with
  `href="#section-contact"`.

These are all the places, from the top of the file to the bottom:

- **Project card.** Search `openProjectPage(project)`, line 277. Rule 2. It goes to `/projects/` followed by the project's id.
- **A tag inside a card.** Search `|| selectedProject`, line 302. It goes to `/projects`, using `navigate`. It
  should do this only when you're not already on the Portfolio page, so the condition becomes just
  `activePage !== 'portfolio'`.
- **Blog row.** Search `openBlogPostPage(post)`, lines 331 and 366, and the `href` on line 362. Rule 2. The row and
  its **Read Article** link both go to `/blog/` followed by the post's id. The **Read Article** link keeps its
  `e.preventDefault()` and `e.stopPropagation()`, and its `href` shows that same address.
- **Logo.** Search `switchPage('home')`, line 393 (the `<a>` starts on line 389). Rule 1. It goes to `/`.
- **Desktop menu.** Search `Primary Navigation`, line 403.
  - Build the links with `NAV_ITEMS.map`, instead of the list that's written inside the JSX now.
  - Each item is a `<Link>` with `key` and `to` set to the item's `to`.
  - An item counts as active when its `to` equals `'/'` plus the section, or just `'/'` when there's no section.
    Write the check as `item.to === '/' + (section ?? '')`.
- **Phone menu.** Search `as ActivePage[]`, line 512. Also build it with `NAV_ITEMS.map`. Each item is a `<Link>` that:
  - shows its `label`,
  - gets the classes `text-accent font-semibold` when it's active (the same check as the desktop menu),
  - closes the menu when clicked: its `onClick` calls `setMobileMenuOpen(false)`.
- **Project page props.** Search `onBack={() => switchPage('portfolio')}`, line 547. Rule 2. `onBack` goes to
  `/projects`, and `onSelectProject` goes to `/projects/` plus the chosen project's id.
- **Blog post page props.** Search `onBack={() => switchPage('blog')}`, line 554. Rule 2. `onBack` goes to `/blog`,
  and `onSelectPost` goes to `/blog/` plus the chosen post's id.
- **404 page.** Search `onGoHome`, line 559. Rule 2. It goes to `/`.
- **View Portfolio** button. Line 813. Rule 1, to `/projects`.
- **Contact Me** button. Line 821. Rule 3.
- **Full Portfolio** button. Line 882. Rule 1, to `/projects`.
- **All Articles** button. Line 920. Rule 1, to `/blog`.
- **Footer.** Lines 1158, 1165 and 1175. Rule 1. **Portfolio** goes to `/projects`, **Journal** to `/blog`,
  and **/404** to `/404`.

### Task 5 · The breadcrumb text

In `BlogDetailView.tsx`, line 59 shows the post's address above the title. Make it show the new address,
`/blog/` followed by the post's id, instead of `/blogs?blog_id=` followed by the id.

### ✅ Done when

- `npm run typecheck` is clean.
- Every link works: the logo, the four menu links, project cards, blog rows, **Full Portfolio**, **All Articles**,
  the footer links, and Previous/Next on a post. Each opens the right page with no reload. Use the console trick
  from C1 Task 4 to be sure.
- The menu underlines the current section, also on a project page and on a blog post.
- Refreshing the browser on `/blog/zero-allocation-state-machines` opens that post.
- `/blog/nope`, `/projects/nope` and `/whatever` all show the 404 page.
- Back and Forward step through the pages you visited.
- In a phone-sized window, the menu closes after you tap a link.
- **Contact Me** scrolls down to the contact box.
- Clicking a tag on a home-page card opens the Portfolio page, filtered by that tag.

🔍 Then compare with the box at the end of **C2** in split-plan.md.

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

**Goal:** the site remembers whether the visitor chose Light or Dark, and starts with that choice the next time
they open it or refresh.

📁 **File:** [src/App.tsx](../src/App.tsx)
📚 **Lesson you'll need:** 10

### Task 1 · `readSavedTheme()`

Above `export default function App()`, write a function named `readSavedTheme`. It takes nothing and returns
a `ThemeMode`: the theme saved in the browser, or `'dark'` when there isn't a valid one. It reads the text stored
in `localStorage` under the key `'theme'`:

- If that text is exactly `'light'` or exactly `'dark'`, return it.
- In every other case, return `'dark'`. That covers nothing saved (`getItem` gives `null`), any other text, and
  `localStorage` throwing an error, which it does in some private windows. Catch the error; don't let it crash the site.

Lesson 10's `readSavedFontSize` is this same function for a different setting.

**Example:**

| What's saved under `'theme'` | `readSavedTheme()` returns |
| --- | --- |
| `'light'` | `'light'` |
| `'dark'` | `'dark'` |
| nothing | `'dark'` |
| `'banana'` | `'dark'` |
| (storage is blocked and throws) | `'dark'` |

### Task 2 · Start with the saved theme

The `theme` state (search `useState<ThemeMode>('dark')`) must start with the value `readSavedTheme` gives.
React must call `readSavedTheme` only once, when `App` first appears, not on every render.
Lesson 10 shows the difference between passing the function and calling it.

**Example:** you chose Light Mode, then refreshed. The site starts in Light Mode.

### Task 3 · Save every change, except the terminal

Find the `useEffect` that adds or removes the `dark` class (search `classList.toggle`). After that line, save the
current theme in `localStorage` under the key `'theme'`. This effect already runs every time `theme` changes.

- When the theme is `'terminal'`, don't save anything.
- If saving throws an error, ignore it: the choice just won't be remembered.

**Example:**

- Click the left side of the toggle (Light). `localStorage.getItem('theme')` in the console gives `'light'`.
- Open the terminal (three clicks on the right side). It still gives the theme you had before, never `'terminal'`.

### ✅ Done when

- Choose Light Mode, then refresh: it's still light.
- Open the terminal, then refresh: you're back on the site in the theme you had before.
- In the console, run `localStorage.setItem('theme', 'banana')`, then refresh: the site is dark, with no errors.
- In dev tools, **Application** tab → **Local Storage**: there's a `theme` entry that changes when you use the toggle.
- `npm run typecheck` is clean.

If you're also doing the split steps, your `App.tsx` will have these extra lines compared with the F9 box in
split-plan.md. That's expected.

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
