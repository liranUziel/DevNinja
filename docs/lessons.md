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

After each group of lessons there's a 📝 **Homework**. It starts by explaining what the file is for and how it
works, then gives numbered steps: exactly what to write, where, with which names, and which lesson example to
look at. It's not finished code, but there's enough to turn each step into code. It ends with checks that tell you it works. When you're done, compare with the 🔍 box at the end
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
> Steps 3 and 4 are the two improvements from my review.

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

1. **Import the data.** On the first line, import the three lists `PROJECTS`, `BLOG_POSTS` and `ABOUT_MASONRY`
   from `'./portfolioData'`. They are values (real arrays), so use a normal `import`.

2. **Import and pass on the types.** On the next line, import the types `ProjectItem`, `BlogPost` and
   `MasonryBlock` from the same file using `import type`, because they're only shapes, not values. Then add an
   `export type { ... }` line with the same three names. Now any page can get both the functions and the types
   from `content.ts` (Lesson 1, "passing a type through the desk").

3. **Write the shared compare function.** Write a function called `newestFirst`. Don't export it: only this file
   uses it. It takes two parameters, `a` and `b`. Give both the type `{ updatedAt: string }`, which means
   "anything that has an `updatedAt` text field". Projects and posts both fit that shape, so one function
   works for both lists. It returns the result of comparing `b`'s `updatedAt` with `a`'s using `localeCompare`.
   Putting `b` first is what makes the newest come first (Lesson 2: the table in the picture, and the movies example).

4. **Write `getProjects`.** Export a function `getProjects` with no parameters. Give it the return type
   `ProjectItem[]` (an array of projects), written after the `()` with a colon. Inside, return a *copy* of
   `PROJECTS` sorted with `newestFirst`. Make the copy by spreading the list into new square brackets
   (Lesson 2), then call `.sort` on the copy. Pass `newestFirst` itself to `.sort`, without `()`. You're
   handing over the function for `sort` to call, not calling it yourself.

5. **Write `getProject`.** Export a function `getProject` that takes one parameter, `id`, of type `string`.
   Its return type is `ProjectItem | undefined`, which honestly says "a project, or nothing" (Lesson 3).
   Inside, return the result of calling `.find` on `PROJECTS`, with a test that takes one project and checks
   whether its `id` equals the `id` parameter. Don't sort here: when you're looking for one item, order doesn't matter.

6. **Write `getPosts` and `getPost`.** Write the same two functions again for posts. `getPosts` returns
   `BlogPost[]`, built from `BLOG_POSTS` sorted with the same `newestFirst`. `getPost` takes an `id` string,
   returns `BlogPost | undefined`, and uses `.find` on `BLOG_POSTS`.

7. **Write `getAboutBlocks`.** Export a function `getAboutBlocks` with the return type `MasonryBlock[]` that
   simply returns `ABOUT_MASONRY`. It looks pointless today, but it keeps the "only door" rule: when the About
   text moves to Sanity, only this function changes.

8. **Use the door in `App.tsx`.** In [src/App.tsx](../src/App.tsx), change the import from
   `'./data/portfolioData'` so it only brings in the types `ThemeMode` and `PhosphorColor`. Import the five
   functions from `'./data/content'`, and the types `ProjectItem` and `BlogPost` from there too, with `import type`.
   Then replace each direct use:
   - The line that sorts `PROJECTS` into `sortedProjects` becomes a call to `getProjects()`.
     The same for `sortedBlogs` with `getPosts()`.
   - Inside the URL effect, the two `.find(...)` calls on `BLOG_POSTS` and `PROJECTS` become
     `getPost(blogIdParam)` and `getProject(projectIdParam)`.
   - Both `ABOUT_MASONRY.map(` become `getAboutBlocks().map(`.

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

#### Part 1: imports

1. **Imports.** The file must end in `.tsx`, because `Link` returns JSX. On the first line, import the hooks
   `useState` and `useEffect` from `'react'`. On the second line, use `import type` to bring in `MouseEvent` and
   `ReactNode` from `'react'`. `MouseEvent` is the type of a click event; `ReactNode` is the type of "whatever is
   written between a component's tags".

#### Part 2: `usePath`

2. **The function.** Export a function called `usePath` with no parameters and the return type `string`.
   The name must start with `use`; that's how React knows it's a hook.

3. **The state.** As the first line inside, create a state variable `path` with its setter `setPath`.
   Its starting value is the current address's pathname (Lesson 4). This is box 1 in the Lesson 7 picture.

4. **The listener.** Below that, add a `useEffect` whose dependency list is empty, `[]`, so it's set up once,
   when the component first appears. Inside the effect, do three things in this order:
   - Create a constant called `update`: an arrow function with no parameters that calls `setPath` with the
     pathname *again*. It reads the address at the moment the event fires, so it gets the new one.
   - Add `update` as a listener for the `'popstate'` event on `window` (Lesson 6).
   - Return a cleanup arrow function that removes that same `update` listener from `window`. It must be the
     same `update` variable, not a new arrow function (Lesson 6, common mistakes).

   Compare with `useWindowWidth`: `'resize'` becomes `'popstate'`, and `window.innerWidth` becomes the
   pathname. Everything else has exactly the same shape.

5. **Return the value.** After the `useEffect`, return `path`.

#### Part 3: `navigate`

6. **The function.** Export a function called `navigate` with one parameter, `to`, of type `string`.
   Its return type is `void`, which means it gives nothing back.

7. **Three lines, in this order.**
   - Call `window.history.pushState` with `null`, `''` and `to` (Lesson 5). The address changes, silently.
   - Ring the bell yourself: call `window.dispatchEvent` with a `new PopStateEvent` whose name is `'popstate'`
     (Lesson 6). This is what makes every `usePath` listener run. Put a one-line comment above it saying
     why: `pushState` doesn't announce anything.
   - Call `window.scrollTo(0, 0)`, so the new page starts at the top, like a real page load does.

#### Part 4: `Link`

8. **The props.** Above the component, write an interface called `LinkProps` with four fields:
   - `to`: a `string`.
   - `className`: an *optional* `string`. A `?` after the field name makes it optional.
   - `children`: a `ReactNode`.
   - `onClick`: an optional function that takes nothing and returns nothing, written as the type `() => void`.
     The phone menu will use it to close itself (step E2).

9. **The function.** Export a function called `Link` that takes its props destructured,
   `{ to, className, children, onClick }`, typed as `LinkProps`.

10. **The click handler.** Inside `Link`, create a constant called `handleClick`. It's an arrow function with one
    parameter, `e`, of type `MouseEvent<HTMLAnchorElement>`. The part in angle brackets says "a mouse event that
    happened on an `<a>` element". Inside it, in this order:
    - **First, call `onClick` if it was given.** Write the call as `onClick?.()`. The `?.` means "only call it
      if it exists"; when nobody passed an `onClick`, nothing happens. It goes first so the phone menu closes
      even when someone Ctrl+clicks a link.
    - **Then the "not a plain left click" check**, exactly as in Lesson 8's `LoggingLink`. If `e.button` is not
      `0`, or any of `e.ctrlKey`, `e.metaKey`, `e.shiftKey` or `e.altKey` is true, `return` straight away.
      The browser then does its normal new-tab or new-window thing.
    - **Otherwise**, call `e.preventDefault()`, then `navigate(to)`.

11. **What it shows.** Return an `<a>` element with `href` set to `to`, `className` set to `className`,
    `onClick` set to `handleClick`, and `{children}` between the opening and closing tags.
    Keep the real `href`: it's what makes hovering, right-click "Copy link" and Ctrl+click work (Lesson 8).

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

1. **Import the router.** At the top of `App.tsx`, with the other imports, import `Link`, `navigate` and `usePath`
   from `'./router'`.

2. **The menu list.** Just above `export default function App()` (line 40), create a constant called `NAV_ITEMS`:
   an array of four objects, each with a `label` and a `to`. They are Home `'/'`, Portfolio `'/projects'`,
   Blog `'/blog'` and About `'/about'`. These are the new addresses (the table in the C1 picture of split-plan.md).
   Both menus will use this one list.

3. **Delete the page state.** Find `// Page & View State` (line 50). Delete the three `useState` lines for
   `activePage`, `selectedProject` and `selectedBlogPost`. The last two are spread over three lines each, ending
   at `);`. Leave the state lines below them (filters, mobile menu, contact form) alone.

4. **Work the page out from the address.** In that same spot, write these, in this order, and change the comment
   above them to say what they are now:
   - A constant `path`, set to `usePath()`.
   - Split it into `section` and `id` exactly as in Lesson 9: split on `'/'`, filter with `Boolean`,
     then destructure the first two parts.
   - A constant `selectedProject`: if `section` is `'projects'` **and** there is an `id`, it's `getProject(id)`;
     otherwise it's `undefined`. Write it on one line, using `&&` for "and" and `? :` for "if … otherwise".
     Read aloud, it says: "section is projects and id exists ? getProject(id) : undefined".
   - The same for `selectedBlogPost`, with `'blog'` and `getPost(id)`.
   - `activePage`. Declare it with `let` (not `const`, because the next lines may change it), give it the type
     `ActivePage`, and start it as `'notfound'`. Then an `if` / `else if` chain:
     - no `section` → `'home'`;
     - no `id` and `section` is `'projects'` → `'portfolio'`;
     - no `id` and `section` is `'blog'` → `'blog'`;
     - no `id` and `section` is `'about'` → `'about'`.

     Any other address stays `'notfound'`. Check your chain against the table in the picture.

   These lines sit where the old state was, so they're above the `if (theme === 'terminal')` return.
   That's where hooks must be (Lesson 7, common mistakes).

5. **Delete the URL effect.** Find the comment `// Parse URL (` (line 73). Delete it and the whole `useEffect`
   below it, down to and including its closing `}, []);` (around line 130). `usePath` does this job now.

6. **Delete the three navigation functions.** Delete `openBlogPostPage`, `openProjectPage` and `switchPage`,
   from line 132 down to the end of `switchPage`, just before the comment about the left side of the toggle switch.

7. **Let TypeScript find the rest.** Run `npm run typecheck`. Every error now points at a place that called one
   of the deleted functions; there are 19. Fix them by kind:
   - **The logo** (about line 389). Change the `<a>` into a `<Link>` with `to="/"`. Delete its whole `onClick`
     and keep the `className`. Change the closing `</a>` into `</Link>`.
   - **The desktop menu** (about line 404). Replace the inline array and its `as { ... }[]` with `NAV_ITEMS.map(...)`.
     Inside, `isActive` becomes: "the item's `to` equals `'/'` plus the section", using `section ?? ''` so that on
     the home page, where `section` is `undefined`, it compares against just `'/'`. (`??` means "if the left side is
     `undefined`, use the right side instead".) The `<a>` becomes a `<Link>` with `key` and `to` both set to
     `item.to`. Delete its `href` and `onClick`, and keep the `className` with `isActive` as it is.
   - **The phone menu** (about line 512). Replace the `['home', 'portfolio', …]` list of `<button>`s with
     `NAV_ITEMS.map`, making a `<Link>` for each item:
     - `key` and `to` are `item.to`.
     - `onClick` is an arrow function that calls `setMobileMenuOpen(false)`, so the menu closes.
     - The `className` uses the same active check as the desktop menu.
     - It shows `{item.label}`.

     You can drop the `capitalize` and `cursor-pointer` classes: the labels are already capitalised, and links
     show a pointer anyway.
   - **The project card** (`renderProjectCard`, about line 277). The `onClick` on the `<article>` becomes an arrow
     function that calls `navigate` with a template string: `/projects/` followed by `${project.id}`. Inside the
     card, the tag's `onClick` has an `if (activePage !== 'portfolio' || selectedProject)` that calls
     `switchPage('portfolio')`. Make it simply: if `activePage` isn't `'portfolio'`, `navigate('/projects')`.
   - **The blog row** (`renderBlogRow`, about line 331). The `<article>`'s `onClick` navigates to `/blog/` plus the
     post's id. The "Read Article" `<a>` inside gets its `href` set to that same address. In its `onClick`, keep
     `e.preventDefault()` and `e.stopPropagation()`, and replace `openBlogPostPage(post)` with the same `navigate`
     call. Keep `stopPropagation`: without it the click would also reach the `<article>` and navigate twice.
   - **The two detail views** (about line 547):
     - `onBack` becomes an arrow function that navigates to `'/projects'` (or `'/blog'`).
     - `onSelectProject` becomes an arrow function that takes `project` and navigates to `/projects/` plus its id.
     - `onSelectPost` works the same way with `/blog/`.
   - **The 404 page** (about line 559). `onGoHome` becomes an arrow function that navigates to `'/'`.
   - **The hero buttons** (about line 813).
     - **View Portfolio** becomes a `<Link>` to `'/projects'`. Delete `type` and `onClick`, and keep the `className`.
     - **Contact Me** becomes a plain `<a>` with `href="#section-contact"`. A `#` link only scrolls the same page,
       so it needs no router at all.
   - **"Full Portfolio" and "All Articles"** (about lines 884 and 922). Each `<button>` becomes a `<Link>` to
     `'/projects'` or `'/blog'`. Delete `type` and `onClick`, and keep the `className` and what's inside.
   - **The footer** (about line 1160). The Portfolio and Journal buttons become `<Link>`s to `'/projects'` and
     `'/blog'`. The `/404` button becomes a `<Link>` to `'/404'`.

8. **One text fix.** In `BlogDetailView.tsx`, line 59 shows `/blogs?blog_id={post.id}` as the breadcrumb.
   Change it to `/blog/{post.id}`, so it shows the new address.

9. **Tidy one comment.** The comment above the page chain (about line 543) still mentions `/blogs?blog_id=...`.
   Update it, or delete it.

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

1. **A function that reads the saved theme.** Above `export default function App()` (line 40), write a function
   called `readSavedTheme` with no parameters and the return type `ThemeMode`. Give it a short comment above it
   saying that only light and dark are remembered. Inside, three parts in this order:
   - A `try` block. In it, read the item called `'theme'` from `localStorage` into a constant called `saved`.
     Then: if `saved` is exactly `'light'` or exactly `'dark'`, return `saved`.
   - A `catch` block with nothing in it except a one-line comment saying why it's empty: storage is blocked in
     some private windows, and then we just use the default.
   - After the try/catch, return `'dark'`. This line runs when nothing was saved, when the saved text is junk,
     or when storage was blocked.

   The check in the `if` matters. `getItem` can return any text, or `null`. Comparing it with the two allowed
   words is what turns "any text" into a real `ThemeMode`, and TypeScript follows along: inside that `if`, it
   knows `saved` can only be `'light'` or `'dark'`, so returning it is allowed.

2. **Start with the saved theme.** On line 42, the theme state starts with `useState<ThemeMode>('dark')`.
   Put `readSavedTheme` where `'dark'` is, **without** `()` after it. React then calls it once,
   for the starting value (Lesson 10).

3. **Save whenever it changes.** Just below, the `useEffect` that toggles the `dark` class (lines 45 to 48)
   already runs every time `theme` changes, because `theme` is in its dependency list. That makes it the right
   place to save. After the `classList.toggle` line, add:
   - If `theme` is `'terminal'`, `return`. The effect stops here, so the terminal is never saved.
   - A `try` block that writes the item `'theme'` with the value `theme` to `localStorage`.
   - A `catch` block that's empty except for a one-line comment: if we can't save, the choice just won't be remembered.

4. **Nothing else.** Exiting the terminal already calls `setTheme('dark')`, and the effect saves that like any other change.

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
