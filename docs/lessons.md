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

After each group of lessons there's a 📝 **Homework**. It starts with a short explanation of what the file is for and how it
works. Then come numbered steps that only say what to do, in order, so you can follow them line by line.
It ends with checks that tell you it works. When you're done, compare with the 🔍 box at the end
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

> You've already written this file. Read the steps anyway and check your version against them.
> Steps 5 to 8 are the two improvements from my review.

### What this file is for

`content.ts` is the only file in the site that knows where the projects, posts and About blocks come from.
Every page asks it for data by calling one of its functions, the way a visitor asks the desk in Lesson 1.
Today the functions read the hard-coded lists in `portfolioData.ts`. Later they'll fetch from Sanity,
and because the pages only ever call these functions, no page will need to change.

### How it works

The file has five small functions of three kinds:

- Two give you a whole list, newest first: `getProjects` and `getPosts`.
- Two give you one item by its id, or `undefined` if there's no such item: `getProject` and `getPost`.
- One gives the About blocks as they are: `getAboutBlocks`.

A sixth, private helper, `newestFirst`, is the compare function both sorts share.
The file also passes the three data types through, so pages get their types from here too.

### Before you start

Open [src/data/portfolioData.ts](../src/data/portfolioData.ts). Near the top you'll see the types `ProjectItem`,
`BlogPost` and `MasonryBlock`. Further down are the three lists: `PROJECTS`, `BLOG_POSTS` and `ABOUT_MASONRY`.
Notice that every project and every post has an `id` (like `'hyperion-raft-mesh'`) and an `updatedAt` written as
text like `'2026-09-28'`. Those two fields are all this file needs to know about.

### Step by step

1. Create a file named `content.ts` in the folder `src/data/`.
2. On the first line, import `PROJECTS`, `BLOG_POSTS` and `ABOUT_MASONRY` from `'./portfolioData'`.
3. On the second line, use `import type` to import `ProjectItem`, `BlogPost` and `MasonryBlock` from `'./portfolioData'`.
4. On the third line, write `export type` followed by the same three names inside curly braces.
5. Create a function named `newestFirst`. Do not put `export` in front of it. Give it two parameters, `a` and `b`, and give each one the type `{ updatedAt: string }`.
6. Inside `newestFirst`, call `localeCompare` on `b.updatedAt`, pass it `a.updatedAt`, and return the result.
7. Create an exported function named `getProjects` with no parameters and the return type `ProjectItem[]`.
8. Inside `getProjects`, copy `PROJECTS` into a new array with the spread operator, call `.sort` on that copy with `newestFirst` as its argument (no `()` after `newestFirst`), and return the result.
9. Create an exported function named `getProject` with one parameter, `id`, of type `string`, and the return type `ProjectItem | undefined`.
10. Inside `getProject`, call `.find` on `PROJECTS`. Pass `.find` an arrow function that takes `project` and checks that `project.id` equals `id`. Return the result.
11. Create an exported function named `getPosts`. Write it the same way as `getProjects`, but use `BLOG_POSTS` and the return type `BlogPost[]`.
12. Create an exported function named `getPost`. Write it the same way as `getProject`, but use `BLOG_POSTS`, name the arrow function's parameter `post`, and use the return type `BlogPost | undefined`.
13. Create an exported function named `getAboutBlocks` with no parameters and the return type `MasonryBlock[]`. Inside it, return `ABOUT_MASONRY`.
14. Save the file and open `src/App.tsx`.
15. Find the import from `'./data/portfolioData'`. Remove every name from it except `ThemeMode` and `PhosphorColor`, and change `import` to `import type`.
16. Below it, import `getProjects`, `getProject`, `getPosts`, `getPost` and `getAboutBlocks` from `'./data/content'`.
17. Below that, use `import type` to import `ProjectItem` and `BlogPost` from `'./data/content'`.
18. Find `const sortedProjects =`. Replace everything after the `=` with `getProjects()`. Delete the comment line above it.
19. Find `const sortedBlogs =`. Replace everything after the `=` with `getPosts()`.
20. Find `BLOG_POSTS.find(`. Replace that whole call, up to its closing `)`, with `getPost(blogIdParam)`.
21. Find `PROJECTS.find(`. Replace that whole call, up to its closing `)`, with `getProject(projectIdParam)`.
22. Find both places that say `ABOUT_MASONRY.map(`. In each one, replace `ABOUT_MASONRY` with `getAboutBlocks()`.
23. Save the file and run `npm run typecheck`.

### ✅ Check it

- `npm run typecheck` is clean.
- The home page still shows the 3 newest projects and the 3 newest posts, in the same order as before.
- Search `App.tsx` for `PROJECTS`, `BLOG_POSTS` and `ABOUT_MASONRY`: no results.
- The "nothing" case: put `console.log(getProject('nope'));` as the first line inside `App` for a moment.
  The console shows `undefined`. Remove it.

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

📁 **File:** [src/router.tsx](../src/router.tsx) (you've already created it; it's empty)

### What this file is for

`router.tsx` lets the site switch pages without the browser loading a new page.
Without it, every link makes the browser throw the whole site away and start again: the screen flashes,
React starts over, and Light Mode is lost. With it, the address bar still changes like on a normal site,
so Back, Forward, bookmarks and shared links all work, but React decides what to show.

### How it works

The file exports three things. Each one is small and does one job:

- **`usePath()`** is a hook. Any component can call it to get the current address, like `/blog`,
  and that component re-draws whenever the address changes.
- **`navigate(to)`** is a plain function. Call it to go somewhere. It changes the address and makes sure
  every `usePath` hears about it.
- **`<Link to="...">`** is a component: a normal link whose click calls `navigate` instead of loading a page.

This is how a click travels through the three of them:

![A click goes: Link, then navigate, then the popstate bell, then usePath, then React re-draws, then App shows the page](img/lessons/HW-router-flow.jpg)

When Back or Forward is pressed, the browser rings the bell itself, so boxes 4 to 6 happen without `navigate`.

### Before you start

Read Lessons 4 to 8. Then open Lesson 7's `useWindowWidth` and Lesson 8's `LoggingLink` side by side.
Most of this file is those two examples with different names, a different event and a different value.

### Step by step

1. Open `src/router.tsx`. It's empty.
2. On the first line, import `useState` and `useEffect` from `'react'`.
3. On the second line, use `import type` to import `MouseEvent` and `ReactNode` from `'react'`.
4. Create an exported function named `usePath` with no parameters and the return type `string`.
5. Inside `usePath`, create a state with `useState`. Name the value `path` and the setter `setPath`. Use `window.location.pathname` as the starting value.
6. Below the state, call `useEffect` with two arguments: an arrow function, and an empty array `[]`.
7. Inside that arrow function, create a constant named `update` that holds an arrow function with no parameters. In its body, call `setPath` with `window.location.pathname`.
8. Below `update`, call `window.addEventListener` with the event name `'popstate'` and the function `update`.
9. Below that, return an arrow function. In its body, call `window.removeEventListener` with the event name `'popstate'` and the function `update`.
10. After the `useEffect` call, return `path`.
11. Below `usePath`, create an exported function named `navigate` with one parameter, `to`, of type `string`, and the return type `void`.
12. Inside `navigate`, call `window.history.pushState` with three arguments: `null`, an empty string `''`, and `to`.
13. On the next line, call `window.dispatchEvent` with a `new PopStateEvent` whose name is `'popstate'`.
14. On the next line, call `window.scrollTo` with `0` and `0`.
15. Below `navigate`, create an interface named `LinkProps` with four fields: `to` of type `string`, `className` of type `string`, `children` of type `ReactNode`, and `onClick` of type `() => void`. Put a `?` after the names `className` and `onClick`.
16. Below the interface, create an exported function named `Link`. Destructure its props as `to`, `className`, `children` and `onClick`, and give them the type `LinkProps`.
17. Inside `Link`, create a constant named `handleClick` that holds an arrow function with one parameter, `e`, of type `MouseEvent<HTMLAnchorElement>`.
18. As the first line inside `handleClick`, call `onClick` with optional chaining, written `onClick?.()`.
19. On the next line, write an `if` whose condition is five checks joined with `||`: `e.button` is not equal to `0`, `e.ctrlKey`, `e.metaKey`, `e.shiftKey`, `e.altKey`. Inside the `if`, write only `return`.
20. After the `if`, call `e.preventDefault()`.
21. On the next line, call `navigate` with `to`.
22. After `handleClick`, return an `<a>` element. Set its `href` to `{to}`, its `className` to `{className}` and its `onClick` to `{handleClick}`. Put `{children}` between the opening `<a>` and the closing `</a>`.
23. Save the file and run `npm run typecheck`.

### ✅ Check it

Nothing uses the router yet, so test it with a tiny test component at the bottom of `App.tsx`.
It's a component of its own so the hook runs at its top, as Lesson 7 says:

```tsx
function RouterTest() {
  return (
    <div className="fixed bottom-2 right-2 z-50 font-mono text-xs">
      {usePath()} <Link to="/about">go</Link>
    </div>
  );
}
```

Import `usePath` and `Link` from `'./router'`, render `<RouterTest />` next to the footer, then check:

- It shows the current path, like `/`.
- In the console, type `console.log('still here')`. Click **go**: the address and the text both change to
  `/about`, and the console message is **still there**. A real page load clears the console, so this proves
  nothing reloaded. The page also switches to About: today's `App.tsx` still has `syncStateFromUrl`
  listening for `popstate`, so it hears your bell too (Lesson 6). That proves your bell works.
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

## 📝 Homework C2: `App.tsx` uses the router

📁 **File:** [src/App.tsx](../src/App.tsx) (already exists). Also one line in [src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx).

### What changes, and why

Right now `App.tsx` remembers which page is open in three pieces of state: `activePage`, `selectedProject`
and `selectedBlogPost`. A big `useEffect` (`syncStateFromUrl`) copies the address into that state when the
site opens and whenever Back or Forward is pressed. Three functions, `switchPage`, `openProjectPage` and
`openBlogPostPage`, do the opposite: they change the state *and* write the address. That's two copies of the
same truth, kept in step by hand.

After this step, the address is the only truth. Every time App draws, it reads the address with `usePath()` and
**works out** the same three values from it (Lesson 9). The long `? :` chain that picks the page doesn't change
at all, because it still finds the three names it reads. Every button that called `switchPage` or `open...Page`
becomes a `Link`, or calls `navigate`.

![For each address: section, id, selectedProject, selectedBlogPost, activePage, and which page shows](img/lessons/HW-app-flow.jpg)

Look at the project row: `activePage` is `'notfound'`, yet the project page shows. That's because the chain checks
`selectedProject` *before* it looks at `activePage`.

### Before you start

Finish C1 and its test. Read Lesson 9. Commit first, so `git diff` can show you everything this step changes.
The line numbers below are from your file as it is now; they drift a little as you edit, so search for the quoted text.

### Step by step

Do the steps in this order. They start at the bottom of `App.tsx` and work up, so each line number is still correct when you get to it. The line numbers are from your file as it is now.

1. Open `src/App.tsx`.
2. Go to line 1181 and change `</button>` to `</Link>`. Then go to line 1176 and replace lines 1176 and 1177 (`type="button"` and `onClick=...`) with one line: `to="/404"`. Then change `<button` on line 1175 to `<Link` (this is the `<button` above `/404`).
3. Go to line 1171 and change `</button>` to `</Link>`. Then go to line 1166 and replace lines 1166 and 1167 (`type="button"` and `onClick=...`) with one line: `to="/blog"`. Then change `<button` on line 1165 to `<Link` (this is the `<button` above `Journal (`).
4. Go to line 1164 and change `</button>` to `</Link>`. Then go to line 1159 and replace lines 1159 and 1160 (`type="button"` and `onClick=...`) with one line: `to="/projects"`. Then change `<button` on line 1158 to `<Link` (this is the `<button` above `Portfolio (`).
5. Go to line 927 and change `</button>` to `</Link>`. Then go to line 921 and replace lines 921 and 922 (`type="button"` and `onClick=...`) with one line: `to="/blog"`. Then change `<button` on line 920 to `<Link` (this is the `<button` above `All Articles (`).
6. Go to line 889 and change `</button>` to `</Link>`. Then go to line 883 and replace lines 883 and 884 (`type="button"` and `onClick=...`) with one line: `to="/projects"`. Then change `<button` on line 882 to `<Link` (this is the `<button` above `Full Portfolio (`).
7. Go to line 827 and change `</button>` to `</a>`. Then go to line 822 and replace lines 822 and 823 (`type="button"` and `onClick=...`) with one line: `href="#section-contact"`. Then change `<button` on line 821 to `<a` (this is the `<button` above `Contact Me`).
8. Go to line 819 and change `</button>` to `</Link>`. Then go to line 814 and replace lines 814 and 815 (`type="button"` and `onClick=...`) with one line: `to="/projects"`. Then change `<button` on line 813 to `<Link` (this is the `<button` above `View Portfolio`).
9. Go to line 559. Replace `switchPage('home')` with `navigate('/')`.
10. Go to line 555. Replace `openBlogPostPage(post)` with a call to `navigate` with the template string `` `/blog/${post.id}` ``.
11. Go to line 554. Replace `switchPage('blog')` with `navigate('/blog')`.
12. Go to line 548. Replace `openProjectPage(project)` with a call to `navigate` with the template string `` `/projects/${project.id}` ``.
13. Go to line 547. Replace `switchPage('portfolio')` with `navigate('/projects')`.
14. Go to line 543. In the comment, delete the text `(/blogs?blog_id=...)`.
15. Go to line 512. Select everything from the start of line 512 to the end of line 527 (from `{(['home', 'portfolio', 'blog', 'about']` down to the `)}` just above `</div>`) and delete it. Line 512 is now an empty line.
16. On the empty line 512, write `NAV_ITEMS.map` inside `{ }`. Give `.map` an arrow function that takes `item` and returns one `<Link>` element.
17. Give that `<Link>` these attributes: `key` set to `item.to`; `to` set to `item.to`; `onClick` set to an arrow function that calls `setMobileMenuOpen(false)`; and `className` set to a template string. Inside the template string, write `py-1.5 ` and then a `${ }` that holds a ternary: if `item.to === '/' + (section ?? '')` then `'text-accent font-semibold'`, otherwise `''`. Put `{item.label}` between the opening `<Link>` and the closing `</Link>`.
18. Go to line 434. Change `</a>` to `</Link>`.
19. Go to line 418. Delete lines 418 to 421 completely (the `onClick={(e) => {` block, down to its `}}`). Then on line 417, change `href={item.href}` to `to={item.to}`. On line 416, change `item.id` to `item.to`. On line 415, change `<a` to `<Link`.
20. Go to line 413. Replace `activePage === item.id` with `item.to === '/' + (section ?? '')`.
21. Go to line 405. Select everything from the start of line 405 to the end of line 412 (from `{(` down to `).map((item) => {`) and delete it. On the empty line 405, write `{NAV_ITEMS.map((item) => {`.
22. Go to line 398 and change `</a>` to `</Link>`. Then replace lines 390 to 394 (`href="/"` and the `onClick={(e) => {` block down to its `}}`) with one line: `to="/"`. Then on line 389, change `<a` to `<Link` (this is the logo, the `<a` above `Dev Ninja`).
23. Go to line 366. Replace `openBlogPostPage(post)` with a call to `navigate` with the template string `` `/blog/${post.id}` ``. Keep the two lines above it.
24. Go to line 362. Change the value of `href` to the template string `` `/blog/${post.id}` ``.
25. Go to line 331. Replace `openBlogPostPage(post)` with a call to `navigate` with the template string `` `/blog/${post.id}` ``.
26. Go to line 303. Replace `switchPage('portfolio')` with `navigate('/projects')`.
27. Go to line 302. Change the condition inside `if ( )` to `activePage !== 'portfolio'`.
28. Go to line 277. Replace `openProjectPage(project)` with a call to `navigate` with the template string `` `/projects/${project.id}` ``.
29. Go to line 132. Delete lines 132 to 178: from `const openBlogPostPage` down to the empty line just above `/**`.
30. Go to line 73. Delete lines 73 to 131: from the comment `// Parse URL (` down to the empty line after `}, []);`.
31. Go to line 51. Select everything from the start of line 51 to the end of line 57 (the three `useState` calls for `activePage`, `selectedProject` and `selectedBlogPost`) and delete it. Line 51 is now an empty line.
32. On the empty line 51, create a constant named `path` and set it to `usePath()`.
33. On the next line, create the two constants `section` and `id` with array destructuring: write `const [section, id] =` followed by `path.split('/').filter(Boolean)`.
34. On the next line, create a constant named `selectedProject`. Set it with a ternary: the condition is `section === 'projects' && id`, the value if true is `getProject(id)`, and the value if false is `undefined`.
35. On the next line, create a constant named `selectedBlogPost` the same way: the condition is `section === 'blog' && id`, and the value if true is `getPost(id)`.
36. On the next line, create a variable with `let`, named `activePage`, with the type `ActivePage`, and set it to `'notfound'`.
37. Below it, write an `if` with the condition `!section` that sets `activePage` to `'home'`.
38. Add an `else if` with the condition `!id && section === 'projects'` that sets `activePage` to `'portfolio'`.
39. Add an `else if` with the condition `!id && section === 'blog'` that sets `activePage` to `'blog'`.
40. Add an `else if` with the condition `!id && section === 'about'` that sets `activePage` to `'about'`.
41. Go to line 39, the empty line above `export default function App()`. Create a constant named `NAV_ITEMS`. Set it to an array of four objects. Give each object a `label` and a `to`: `'Home'` and `'/'`, `'Portfolio'` and `'/projects'`, `'Blog'` and `'/blog'`, `'About'` and `'/about'`.
42. Go to line 36 (the import from `'./data/content'`). Below it, import `Link`, `navigate` and `usePath` from `'./router'`.
43. Save the file.
44. Open `src/components/BlogDetailView.tsx`. On line 59, change `/blogs?blog_id={post.id}` to `/blog/{post.id}`. Save the file.
45. Run `npm run typecheck`.

### ✅ Check it

- `npm run typecheck` is clean.
- Click every link: the logo, the 4 menu links, project cards, blog rows, both "see all" links, the footer links,
  and Previous/Next on a post. Each shows the right page with no reload. Use the console trick from C1 to be sure.
- The menu underlines the current section, also on a project page and a blog post.
- Refresh on `/blog/zero-allocation-state-machines`: the post opens.
- `/blog/nope`, `/projects/nope` and `/whatever` show the 404 page.
- Back and Forward step through the pages you visited.
- In a phone-sized window, the menu closes after you tap a link.
- **Contact Me** scrolls down to the contact box.
- Clicking a tag on a home-page card takes you to the Portfolio page, filtered by that tag.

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

📁 **File:** [src/App.tsx](../src/App.tsx) (already exists)

### What this changes

Today, refreshing the page always brings back Dark Mode, even if the visitor picked Light.
After this, the site remembers the choice between visits.

### How it works

The site uses the notebook from Lesson 10 at two moments (look at the bottom row of the Lesson 10 picture):

- **When the site opens**, it reads the saved theme and starts with it.
- **Whenever the theme changes**, it writes the new one down.

The terminal is never written down. It's a short visit, not a setting, so a refresh should never drop
someone straight into it.

### Before you start

Read Lesson 10. Keep its `readSavedFontSize` and `Settings` example open: your code has exactly the same two parts,
with "theme" instead of "font size".

### Step by step

Do the steps in this order. They start lower in `App.tsx` and work up.

1. Open `src/App.tsx`.
2. Find the line `document.documentElement.classList.toggle('dark', theme === 'dark');` (line 47 in your file today).
3. Below it, write an `if` with the condition `theme === 'terminal'`. Inside the `if`, write only `return`.
4. Below the `if`, write a `try` block. Inside it, call `localStorage.setItem` with the key `'theme'` and the value `theme`.
5. After the `try` block, write a `catch` block with no parameter. Inside it, write the comment `// Can't save: the theme just won't be remembered.`
6. Find `useState<ThemeMode>('dark')` (line 42 today). Replace `'dark'` with `readSavedTheme`. Do not add `()` after it.
7. Find `export default function App()` (line 40 today). Above it, create a function named `readSavedTheme` with no parameters and the return type `ThemeMode`.
8. Inside `readSavedTheme`, write a `try` block. Inside it, create a constant named `saved` and set it to `localStorage.getItem` called with the key `'theme'`.
9. Below that, still inside the `try` block, write an `if` with the condition: `saved` equals `'light'`, or `saved` equals `'dark'`. Inside the `if`, return `saved`.
10. After the `try` block, write a `catch` block with no parameter. Inside it, write the comment `// Storage is blocked: use the default.`
11. After the `catch` block, return `'dark'`.
12. Save the file and run `npm run typecheck`.

### ✅ Check it

- Choose Light Mode, then refresh: still light.
- Open the terminal, then refresh: you're back on the site, in the theme you had before the terminal.
- In the console, type `localStorage.setItem('theme', 'banana')`, then refresh: dark, with no errors.
- In dev tools, **Application** tab → **Local Storage**: there's a `theme` entry that changes when you click the toggle.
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
