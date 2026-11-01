# Lessons 1: the parts you write yourself

Some steps in [split-plan.md](split-plan.md) are yours to write from scratch, not cut and paste. This file teaches
everything those steps need, from the very first JavaScript shortcut to the last homework. Nothing in a homework
uses something that wasn't taught here first. Every homework task says where its pieces were taught, on its
**🧰 Uses** line.

## How this file works

### The reading order

Read from the top. If you only want to get ready for one step of split-plan.md, this is what each step needs:

| Before this step | Read these, in this order |
| --- | --- |
| Anything at all | **Setup** (the playground page) and **Lesson 0** (the JavaScript, TypeScript and JSX you'll see) |
| **B1 · content.ts** | Lessons 1, 2 and 3, then 📝 Homework B1 |
| **C1 · router.tsx** | Lessons 4, 5 and 6, 🔧 Build-along 1, Lessons 7 and 8, 🔧 Build-along 2, then 📝 Homework C1 |
| **C2 · App.tsx uses the router** | Lesson 9, 🔧 Build-along 3, then 📝 Homework C2 |
| **"Your turn: remember the theme"** (end of step 1 in [walkthrough.md](walkthrough.md)) | Lesson 10, 🔧 Build-along 4, then 📝 Homework: remember the theme |

### The three kinds of section

**Lessons** teach one idea each. They have the same parts every time:

- 🎯 **You need this for:** which homework uses it.
- 📖 **The idea**, in plain words.
- 🖼 **A picture** of the idea.
- 🧪 **An example** that is *not* about your site, so you learn the idea and not just one answer.
- 🔎 **Line by line**: what each line of the example does.
- 🔬 **Try it**: small experiments to type into the browser console or the playground.
- ⚠️ **Common mistakes**, and what you see when you make them.

🔧 **Build-alongs** show how the separate ideas join into one working program. You type a small example into the
playground page (see Setup) and grow it stage by stage, watching the screen and the console as you go. Some stages
are broken on purpose, so you see what goes wrong and why. Each build-along ends with a 📌 cheat sheet and three
🏋 practice challenges (an easy fix, a medium add-on, a hard bug hunt), with hidden answers.

📝 **Homework** is where you write real code for your site. Each homework has:

- a **Goal**: what your site can do when you're finished;
- 📁 the **files** you change, and 📚 the lessons you need;
- numbered **Tasks**. Each task has:
  - 🧰 **Uses**: every piece of syntax and every idea the task needs, and the lesson that taught it;
  - **Write it**: numbered steps that say exactly what to write and where;
  - ✅ **Check**: what you should see when the task works, and how to test it;
  - 💡 **Solution**: my answer, hidden. Click the ▶ in front of it to open it.
- ✅ **Done when**: the final checks for the whole homework.

**How to use the hidden solutions.** Try the task first. Open the solution when you've finished (to compare), or
when you've been stuck for a while (to unblock yourself). If you open it early, close it again, write the code
yourself without looking, and only then compare. Copying it straight in teaches you nothing.

### The signs used in the steps

| Sign | Means |
| --- | --- |
| 📁 | Create a file, or open one to change it. The path is always given. |
| 🧩 | Change `Playground.tsx` so it shows a demo (see Setup, Step 5). |
| ▶ **What you see** | Exactly what should appear on the screen or in the console. If you see something else, stop and compare your code with the lesson's. |
| 🔎 **What just happened** | Why you saw that. |

---

## Tools you'll use

### The browser console

The console is a box in the browser where you can type JavaScript and see the result straight away. Many lessons ask
you to "try it in the console".

1. Run `npm run dev` in the terminal (see the next section), and open your site in the browser. It's usually
   `http://localhost:5173`.
2. Press **F12**. (Or right-click anywhere on the page → **Inspect**.) A panel opens: the developer tools.
3. Click the **Console** tab at the top of that panel.
4. Click in the empty line at the bottom of the console, type `1 + 1`, and press **Enter**. The console shows `2` on
   the next line.

Things that are good to know:

- **The first time you paste**, Chrome and Edge refuse and show a warning that ends with
  *"Please type 'allow pasting' below and press Enter to allow pasting."* That's a safety guard against scams. Type
  `allow pasting`, press Enter, then paste again. You only need to do this once.
- **Several lines at once:** pasting several lines works. To type a new line yourself without running anything yet,
  press **Shift+Enter**.
- **`undefined` after a line** is normal. The console always shows what a line *gives back*, and many lines (like
  `console.log(...)`, or `let x = 5`) give back nothing, which is `undefined`.
- **Red text is an error.** The first line of it says what went wrong. On the right, a link like `App.tsx:42` takes you
  to the line that caused it.
- **Clearing:** press **Ctrl+L**, or click the 🚫 icon at the top of the console.
- **`console.log(...)` in your code** prints into this same console. That's how the build-alongs show you when each
  line runs.

### The terminal, and `npm run typecheck`

The terminal is where you run commands. In VS Code: menu **Terminal → New Terminal** (or press **Ctrl+`**, the key
under Esc). It opens at the bottom, already in your project folder.

- `npm run dev` starts your site at `http://localhost:5173`. It keeps running; leave that terminal open. To stop it,
  click in the terminal and press **Ctrl+C**.
- `npm run typecheck` checks all your TypeScript for mistakes, without starting anything. Run it in a *second*
  terminal (click the **+** at the top right of the terminal panel), so the site can keep running in the first one.

When everything is fine, `npm run typecheck` prints only these two lines and stops:

```text
> dev-ninja@0.1.0 typecheck
> tsc --noEmit
```

That's what **"`npm run typecheck` is clean"** means in every ✅ Check. When something is wrong, it prints one line
per mistake, like this:

```text
src/App.tsx(42,7): error TS2304: Cannot find name 'navigat'.
```

Read it as: in the file `src/App.tsx`, at line 42, column 7, there's a mistake, and the text at the end says what it
is. Here, `navigat` is a typo: no such name exists. In VS Code, the same mistakes are also underlined in red right in
the file.

---

## Setup: a playground page

**What you're making:** a second page, separate from your site, where you run the 🔧 build-along examples. It's 3 new
files. You don't change any file you already have.

> **"But there's already a `main.tsx`!"** Yes, and you leave it alone. Every HTML page has one `<script src="...">`
> line that says which file to start. Your site's `index.html` starts `src/main.tsx`. The new `playground.html` will
> start a *different* `main.tsx`, inside the new `src/playground/` folder. Same name, different folders, and each
> page only runs its own:
>
> ```text
> index.html       → /src/main.tsx             → your site     (http://localhost:5173/)
> playground.html  → /src/playground/main.tsx  → the playground (http://localhost:5173/playground.html)
> ```

When you're done, the new files sit here:

```text
Dev-Ninja-React/
  index.html              (already there, don't change)
  playground.html         ← new, step 1
  package.json            (already there)
  src/
    main.tsx              (already there, don't change)
    App.tsx               (already there)
    playground/           ← new folder, step 2
      main.tsx            ← new, step 2
      Playground.tsx      ← new, step 3
```

**Creating files and folders in VS Code:** in the Explorer on the left, right-click the folder that should hold the new
item, then choose **New File…** or **New Folder…**, type the name, and press Enter.

### Step 1 · Create `playground.html`

📁 **File:** `playground.html`, in the `Dev-Ninja-React` folder itself: the same folder as `index.html` and
`package.json`. Not inside `src`. (Right-click the empty space at the bottom of the Explorer to create a file at the top
level.)

**What it is:** the page you'll open in the browser. Its `<script>` line tells the browser to start
`src/playground/main.tsx` (step 2).

Copy this into it:

```html
<!doctype html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <title>Playground</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/playground/main.tsx"></script>
  </body>
</html>
```

🔎 **Line by line.**

- `<!doctype html>` says "this is a normal, modern web page".
- `class="dark"` on `<html>` switches on your site's dark colours, the same way your site's own `index.html` does.
- `<title>Playground</title>` is the text on the browser tab.
- `<div id="root"></div>` is an empty box. React will draw the whole playground inside it.
- `<script type="module" src="/src/playground/main.tsx">` starts the playground's code. Vite (the tool behind
  `npm run dev`) turns the `.tsx` into plain JavaScript on the fly.

### Step 2 · Create `src/playground/main.tsx`

📁 **File:** first create a new folder `playground` inside `src`. Then create `main.tsx` inside that new folder.

**What it is:** the playground's start file. It puts the `Playground` component (step 3) on the page, the same way
your site's `src/main.tsx` puts `App` on the site.

Copy this into it:

```tsx
import { createRoot } from 'react-dom/client';
import '../index.css';
import { Playground } from './Playground';

createRoot(document.getElementById('root')!).render(<Playground />);
```

🔎 **Line by line.**

- `import { createRoot } from 'react-dom/client';` gets React's function that takes over a box on the page.
- `import '../index.css';` loads your site's styles, so Tailwind classes like `font-mono` and your colours work here
  too. The `../` means "go up one folder": from `src/playground/` up to `src/`.
- `import { Playground } from './Playground';` gets the component from step 3. The `./` means "in this same folder".
- `document.getElementById('root')` finds the `<div id="root">` from step 1.
- The `!` after it tells TypeScript "trust me, this box exists". Without it, TypeScript worries that `getElementById`
  could find nothing (`null`) and refuses to continue.
- `createRoot(...).render(<Playground />)` tells React: draw `Playground` inside that box, and keep it up to date.

### Step 3 · Create `src/playground/Playground.tsx`

📁 **File:** `Playground.tsx` (with a capital **P**), in the same `src/playground/` folder.

**What it is:** what the playground page shows: a title, a **hide / show** button, and one spot where you put the demo
you're trying.

Copy this into it:

```tsx
import { useState } from 'react';

// The page that shows whatever demo you're trying. Put the demo where the comment says.
export function Playground() {
  const [show, setShow] = useState(true);

  return (
    <main className="p-8 space-y-4 font-mono text-sm">
      {/* Plain outlines, so buttons look like buttons */}
      <style>{'button { border: 1px solid; padding: 2px 10px; border-radius: 4px; margin-right: 6px; }'}</style>
      <h1 className="text-xl font-bold">Playground</h1>
      <button onClick={() => setShow(!show)}>{show ? 'hide' : 'show'} the demo</button>
      {show && (
        <div className="space-y-2">
          {/* ↓ the demo goes here ↓ */}
        </div>
      )}
    </main>
  );
}
```

🔎 **Line by line.** You don't need to understand all of this yet. Lesson 0 and Build-along 1 explain every piece.

- `const [show, setShow] = useState(true);` keeps one remembered value, `show`, which starts as `true`.
- `<style>{'button { ... }'}</style>` gives every button a thin border. Your site's styles remove the borders from
  buttons, and in the playground you want to see them.
- The button's text is `hide the demo` while `show` is `true`, and `show the demo` while it's `false`
  (`show ? 'hide' : 'show'`, Lesson 0). Clicking it flips `show` (`setShow(!show)`).
- `{show && ( ... )}` draws the box with the demo **only while `show` is `true`** (Lesson 0, Part C).

The **hide / show** button is there on purpose. Hiding the demo removes its components from the page, so the
build-alongs can show you what happens when a component goes away.

### Step 4 · Open it

Run `npm run dev`, then open **http://localhost:5173/playground.html** in the browser. Press **F12** and click the
**Console** tab too: the build-alongs print their results there.

✅ **You should see:** the title **Playground** and a button **hide the demo**, and no red errors in the console.
The normal address, **http://localhost:5173/**, still shows your site as before.

If the page is blank, look for a red error in the console. It's almost always a file in the wrong folder, or a
file name typed differently (`Playground.tsx` needs the capital P).

### Step 5 · How to show a demo

The build-alongs say things like "show `<RunOrderDemo />` in the playground". Every time, that means two small edits in
`src/playground/Playground.tsx`:

1. **Add an import line at the top**, under `import { useState } from 'react';`. The build-along gives you the exact line,
   for example:

   ```tsx
   import { RunOrderDemo } from './RunOrderDemo';
   ```

2. **Replace the comment** `{/* ↓ the demo goes here ↓ */}` with the demo. Before:

   ```tsx
   <div className="space-y-2">
     {/* ↓ the demo goes here ↓ */}
   </div>
   ```

   After:

   ```tsx
   <div className="space-y-2">
     <RunOrderDemo />
   </div>
   ```

When a later stage says to show something else, change what's inside that `<div className="space-y-2">`, and the import
at the top, the same way. Sometimes it's several lines, like two displays and a button; they all go inside that same `<div>`.
Old imports you no longer use can stay; they don't hurt.

The playground isn't part of your site: `npm run build` ignores it. When you've finished the lessons, you can delete
`playground.html` and the `src/playground/` folder.

---

## Lesson 0: The JavaScript, TypeScript and JSX you'll see

🎯 **You need this for:** every homework. Each piece of syntax below is used in at least one task. When a task's
**🧰 Uses** line mentions one, this is where it's explained.

This lesson has three parts:

- **Part A · JavaScript**: the language itself. Try every example in the browser console.
- **Part B · TypeScript**: writing down what *kind* of value something is, so mistakes are caught before the page runs.
- **Part C · JSX**: the HTML-like part of a component.

### Part A · JavaScript

Try each example in the browser console. The comment after each line (`// ...`) is what the console shows for it.

#### `const` and `let`: naming a value

`const` gives a value a name that can't be pointed at anything else later. `let` gives a name that can:

```js
const site = 'Dev Ninja';
site = 'Other';      // TypeError: Assignment to constant variable.
let score = 1;
score = 2;           // fine: let can change
score                // 2
```

Use `const` unless you know the value will change. A `const` list can still have its *contents* changed, though:

```js
const list = [];
list.push('a');      // adds 'a' to the end of the list
list                 // ['a']   (the name still points at the same list; only what's inside changed)
```

That matters in Lesson 2.

#### Numbers: `+=` and `%`

```js
let count = 0;
count += 5;          // the same as: count = count + 5
count                // 5
7 % 2                // 1   (% is the remainder: 7 divided by 2 is 3, remainder 1)
8 % 2                // 0   (no remainder, so 8 is even)
```

`n % 2 === 0` is the usual way to ask "is `n` even?".

#### Objects and lists

An **object** groups named values together, inside `{ }`. Each `name: value` pair is called a **field** (or
property). Read a field with a dot:

```js
const item = { label: 'Blog', to: '/blog' };
item.label           // 'Blog'
item.to              // '/blog'
item.color           // undefined   (no such field)
```

A **list** (an *array*) holds values in order, inside `[ ]`. Count them with `.length`, and read one with its
position in `[ ]`. Positions start at **0**:

```js
const items = [
  { label: 'Home', to: '/' },
  { label: 'Blog', to: '/blog' },
];
items.length         // 2
items[0]             // { label: 'Home', to: '/' }   (the FIRST item is number 0)
items[1].label       // 'Blog'
items[5]             // undefined   (there's no item at position 5)
```

A list of objects, like `items`, is how the site describes its menu, its projects and its blog posts.

#### Template strings

Backticks (`` ` ``) instead of quotes let you put values inside text with `${ }`:

```js
const id = 'my-post';
`/blog/${id}`          // '/blog/my-post'
'/blog/' + id          // '/blog/my-post'  (the same thing, written the old way, with +)
`2 + 2 = ${2 + 2}`     // '2 + 2 = 4'      (any JavaScript can go inside ${ })
```

#### Arrow functions

A short way to write a function. The part before `=>` lists the parameters; the part after is what it does:

```js
const double = (n) => n * 2;              // one expression: its value is given back automatically
const triple = (n) => { return n * 3; };  // with { }, you must write return yourself
const broken = (n) => { n * 3; };         // with { } and no return: it gives back nothing
double(4)                                  // 8
triple(4)                                  // 12
broken(4)                                  // undefined
const sayHi = () => console.log('hi');     // no parameters: empty ()
```

All three are the same as the long form, `function double(n) { return n * 2; }`.

When the thing an arrow function gives back is long, wrap it in `( )` so it can spread over several lines. You'll see
this with JSX: `(link) => ( <li>...</li> )` gives back the `<li>`.

#### Handing over a function vs calling it

A function's name *without* `()` is the function itself, which you can hand to someone to call later. *With* `()`,
you call it right now:

```js
const later = sayHi;    // hands over the function: nothing printed yet
later()                 // prints 'hi' now
const now = sayHi();    // calls it immediately: prints 'hi', and now is undefined
```

This matters in several places:

- `.sort(newestFirst)` gives `sort` the function, for `sort` to call (Lesson 2).
- `useState(readSaved)` gives React the function, so React calls it once (Lesson 10).
- `onClick={handleClick}` gives the button the function, for the click to call.
- `onBack={() => navigate('/blog')}` gives a small *new* function that calls `navigate` later, when the button is clicked.

Writing `onBack={navigate('/blog')}` would call `navigate` immediately, while the page is still drawing.

#### `===` (equal) and `!==` (not equal)

```js
2 === 2      // true
2 !== 2      // false   (!== is "not equal", the opposite of ===)
1 !== 0      // true    (1 is not equal to 0)
2 === '2'    // false   (a number is never equal to text)
2 == '2'     // true    (== with two signs converts first: avoid it)
```

Always use the three-sign versions, `===` and `!==`.

#### The `? :` choice (ternary)

`condition ? valueIfTrue : valueIfFalse` is an `if` that gives back a value:

```js
const n = 3;
n % 2 === 0 ? 'even' : 'odd'   // 'odd'
```

You can chain them. Read a chain from left to right, and stop at the first condition that's true:

```js
const stage = 'playing';
stage === 'won' ? 'You won!' : stage === 'playing' ? 'Keep going' : 'Press +5'
// 'Keep going'   (not 'won', but 'playing', so the middle value)
```

#### Truthy and falsy

In an `if`, or with `!`, `&&` and `||`, these count as *false*: `''` (empty text), `0`, `null`, `undefined` and
`false`. Everything else counts as *true*:

```js
Boolean('')          // false
Boolean('blog')      // true
Boolean(undefined)   // false
Boolean(0)           // false
!undefined           // true  (! flips it, so `!id` means "there is no id")
```

`Boolean(x)` is a built-in function that answers "does `x` count as true?". Lesson 9 hands this same function to
`.filter`.

#### `&&` (and), `||` (or)

```js
true && 'yes'            // 'yes'      (both must be true)
false && 'yes'           // false
undefined || 'default'   // 'default'  (either one; it gives back the first truthy value)
false || false || true   // true       (with several, one true one is enough)
```

So `section === 'blog' && id` is only truthy when the section is `'blog'` *and* there is an `id`.

#### `??` (fall back only on undefined or null)

```js
let section;          // undefined
section ?? ''         // ''      (left side is undefined, so use the right side)
'blog' ?? ''          // 'blog'
'' ?? 'x'             // ''      (empty text is not undefined, so it stays)
```

#### `?.()` (call it only if it exists)

```js
let onClick;          // undefined: nobody gave us a function
onClick?.()           // undefined, and nothing happens
onClick()             // TypeError: onClick is not a function
```

#### `return;` part-way through (leave early)

`return` ends a function straight away, even in the middle. The lines below it don't run:

```js
function greet(name) {
  if (!name) return;           // no name? leave now
  console.log('hello', name);  // only reached when there is a name
}
greet('Sam')   // prints: hello Sam
greet('')      // prints nothing
```

(After each call the console also shows `undefined`. That's what the function gave back: nothing.)

#### Destructuring

Take values out of a list, or out of an object, by name:

```js
const [first, second] = ['blog', 'my-post'];       // first = 'blog', second = 'my-post'
const [a, b] = [];                                 // a and b are undefined
const { label, to } = { label: 'Blog', to: '/blog' };  // label = 'Blog', to = '/blog'
```

- With `[ ]`, the names are given **by position**: the first name gets the first item, and so on.
- With `{ }`, the names must **match the field names**: `label` gets the `label` field.

`const [count, setCount] = useState(0)` is list destructuring: `useState` gives back a list of two things.
Props are object destructuring (Part B).

#### `try` / `catch`

Run something that might fail, without crashing:

```js
try {
  JSON.parse('not json');      // this throws an error...
  console.log('never printed');
} catch {
  console.log('it failed, but the page keeps running');
}
console.log('next line runs');
// it failed, but the page keeps running
// next line runs
```

When a line inside `try { }` fails, JavaScript jumps straight to `catch { }`. Without the `try`, the error would stop
everything after it.

### Part B · TypeScript types

TypeScript is JavaScript plus **types**: notes that say what kind of value something is. Then `npm run typecheck`
tells you when the code doesn't match, before you even open the browser.

You don't have to write a type everywhere. TypeScript works most of them out: after `const n = 3`, it already knows
`n` is a number. You write types in these places:

- after a function's **parameters**, as in `(text: string)`;
- after the `)` of a function, for what it **gives back**, as in `): number`;
- in **interfaces** and **type** names, which describe shapes;
- sometimes on a variable, as in `let page: Page`.

These are all the kinds of types the homework asks you to write:

| You write | It means |
| --- | --- |
| `function add(a: number, b: number): number` | `a` and `b` are numbers, and it gives back a number |
| `function log(text: string): void` | it gives back nothing (`void`) |
| `string[]`, `ProjectItem[]` | a list of strings, a list of projects |
| `'light' \| 'dark'` | exactly one of these two words (the `\|` means "or") |
| `string \| undefined` | a string, or nothing |
| `{ updatedAt: string }` | any object that has an `updatedAt` text field |
| `type Size = 'small' \| 'large';` | gives a type a name, so you can reuse it |
| `let page: Page = 'home';` | a variable of that type (`let` because it may change later; `const` can't) |
| `() => void` | a function that takes nothing and gives back nothing |
| `useState<FontSize>('small')`, `MouseEvent<HTMLAnchorElement>` | angle brackets fill in the type something works with: a state holding a `FontSize`, a mouse event on an `<a>` |

**Interfaces, and optional fields.** An `interface` names the shape of an object. A `?` after a field name means
"this field may be left out":

```ts
interface ButtonProps {
  label: string;
  onClick?: () => void; // optional
}
```

`interface` and `type` can both name an object's shape. This file uses `interface` for props and `type` for choices
like `'small' | 'large'`.

**Typed props.** A component gets its props as one object. You destructure it, and give it an interface:

```tsx
import type { ReactNode } from 'react';

interface BoxProps {
  title: string;
  excited?: boolean; // optional
  children: ReactNode; // whatever is written between <Box> and </Box>
}

export function Box({ title, excited, children }: BoxProps) {
  return (
    <div>
      <h2>
        {title}
        {excited ? '!' : ''}
      </h2>
      {children}
    </div>
  );
}
```

🔎 **Line by line.**

- `import type { ReactNode } from 'react';` gets the type `ReactNode`: "anything React can draw" (text, a number,
  JSX, or nothing).
- `interface BoxProps` lists the props `Box` accepts: a `title` (text), an optional `excited` (true or false), and
  `children`.
- `{ title, excited, children }: BoxProps` destructures the props object into three names, and says the object has
  the shape `BoxProps`.
- `{excited ? '!' : ''}` adds a `!` only when `excited` is true.
- `{children}` draws whatever was written between `<Box>` and `</Box>`.

`<Box title="Hello" excited><p>inside the box</p></Box>` hands `Box` the object
`{ title: 'Hello', excited: true, children: <p>inside the box</p> }`. (Writing `excited` with no value means
`excited={true}`.) It shows **Hello!** with the paragraph under it. `<Box title="Calm">…</Box>` leaves `excited` out,
so it's `undefined` and shows **Calm** without the `!`. To see it, put it in `src/playground/Box.tsx` and show both in
the playground.

#### 🔬 Try it: make TypeScript complain

📁 Create `src/playground/types-practice.ts`, paste this in, and run `npm run typecheck`:

```ts
// 1. Parameter types and a return type
function add(a: number, b: number): number {
  return a + b;
}
add(2, 3);
add('2', 3);

// 2. void: the function gives nothing back
function logTwice(text: string): void {
  console.log(text);
  console.log(text);
}
logTwice('hi');

// 3. A list, and a choice between exact words
const sizes: string[] = ['small', 'large'];
type Size = 'small' | 'large';
const good: Size = 'small';
const bad: Size = 'medium';

// 4. "Something, or undefined"
function findName(id: string): string | undefined {
  return id === 'a' ? 'Alice' : undefined;
}
const found = findName('b');
console.log(found.length);
if (found) console.log(found.length);

// 5. An object shape, with an optional field
interface ButtonProps {
  label: string;
  onClick?: () => void;
}
const p1: ButtonProps = { label: 'OK' };
const p2: ButtonProps = { label: 'OK', onClick: () => console.log('clicked') };
const p3: ButtonProps = { onClick: () => console.log('clicked') };

console.log(sizes, good, bad, p1, p2, p3);
```

▶ **What you see.** Exactly four errors, one for each mistake:

```text
types-practice.ts(6,5): Argument of type 'string' is not assignable to parameter of type 'number'.
types-practice.ts(19,7): Type '"medium"' is not assignable to type 'Size'.
types-practice.ts(26,13): 'found' is possibly 'undefined'.
types-practice.ts(36,7): Property 'label' is missing in type '{ onClick: () => void; }' but required in type 'ButtonProps'.
```

🔎 **What just happened.** The numbers in brackets are (line, column):

- **Line 6:** `add` wants numbers, and `'2'` (in quotes) is text.
- **Line 19:** `Size` allows only `'small'` or `'large'`.
- **Line 26:** `findName` may give back `undefined`, and `undefined` has no `.length`. Line 27 is fine: inside
  `if (found)`, TypeScript knows `found` is a string.
- **Line 36:** `label` isn't optional, so it can't be left out. `p1` is fine: it leaves out `onClick`, which *is*
  optional.

**Delete `types-practice.ts` afterwards**, or `npm run typecheck` will keep showing these four errors.

### Part C · JSX: the HTML-like part

A **component** is a function whose name starts with a capital letter and that gives back **JSX**: the HTML-like code
after its `return`. React calls the function and draws what it gives back. JSX looks like HTML, with a few
differences:

- **`className`, not `class`.** `class` is a reserved word in JavaScript, so JSX uses `className` for CSS classes.
- **Every tag must be closed.** A tag with nothing inside closes itself with `/>`: `<RouterTest />`, `<img ... />`.
- **One outer element.** A component gives back one element; everything else goes inside it.
- **`{ }` means "JavaScript here".** Inside the text, `{name}` shows the *value* of `name`. In an attribute,
  `href={to}` uses the value of `to`, while `href="to"` (in quotes) is the fixed text "to".
- **Comments** are written `{/* like this */}`.
- **Show something only sometimes:** `{show && <p>...</p>}` draws the `<p>` only while `show` is truthy.
- **Pick one of two things:** `{show ? <A /> : <B />}`, or with text, `{show ? 'yes' : 'no'}`.
- **Events:** `onClick={handleClick}` hands the button a function to call on each click (Part A, "Handing over a
  function vs calling it").

#### 🔬 Try it: JSX in the playground

📁 Create `src/playground/JsxBasics.tsx`:

```tsx
import { useState } from 'react';

export function JsxBasics() {
  const name = 'Sam';
  const count = 3;
  const [show, setShow] = useState(true);

  return (
    <div className="space-y-2 border p-3">
      {/* 1. Braces put a JavaScript value into the text */}
      <p>Hello, {name}! You have {count} messages.</p>
      <p>Tomorrow you'll have {count + 1}.</p>
      <p>Hello, name!</p>

      {/* 2. In an attribute: quotes are fixed text, braces are a value */}
      <p className="underline">always underlined</p>
      <p className={count > 2 ? 'font-bold' : ''}>bold only when count is more than 2</p>

      {/* 3. Show something only when a condition is true */}
      <button onClick={() => setShow(!show)}>show / hide the secret</button>
      {show && <p>the secret: 42</p>}

      {/* 4. Pick one of two things */}
      <p>{show ? 'The secret is showing.' : 'The secret is hidden.'}</p>
    </div>
  );
}
```

🧩 In `Playground.tsx`, add `import { JsxBasics } from './JsxBasics';` at the top, and show `<JsxBasics />`.

▶ **What you see.**

```text
Hello, Sam! You have 3 messages.
Tomorrow you'll have 4.
Hello, name!
always underlined                        (underlined)
bold only when count is more than 2      (bold)
[show / hide the secret]
the secret: 42
The secret is showing.
```

Click **show / hide the secret**: the line `the secret: 42` disappears, and the last line changes to
`The secret is hidden.`. Click again and both come back.

🔎 **What just happened.**

- `{name}` and `{count + 1}` were worked out and shown as values. `Hello, name!` has no braces, so it's just text.
- `className={count > 2 ? 'font-bold' : ''}` worked out the class: `count` is 3, so the class is `font-bold`.
- `{show && <p>...</p>}`: while `show` is `true`, the `<p>` is drawn. While it's `false`, nothing is drawn there.
- The click called `setShow(!show)`, React drew the component again, and both `show` lines changed with it.
  Build-along 1 shows exactly how that redraw works.

⚠️ **Common mistakes.**

- Writing `class=` instead of `className=`. `npm run typecheck` says
  `Property 'class' does not exist on type ... Did you mean 'className'?`
- Forgetting the braces: `<p>Hello, name!</p>` shows the word "name", not its value.
- Forgetting to close a tag, like `<RouterTest>` without `/>`. The file stops working, and VS Code underlines the
  rest of it in red.

---

## Lesson 1: A module is a library desk

🎯 **You need this for:** B1 · `src/data/content.ts`

### 📖 The idea

Every `.ts` and `.tsx` file is a **module**: a little room of its own. Things inside it are private, unless you put
`export` in front of them. Other files can only use what's exported, and they get it with `import`.

Think of a library. Visitors don't walk into the back room and dig through the shelves. They ask at the **desk**:
"can I have the book called Dune?" The desk goes and gets it.

If one day the books move to a warehouse across town, the visitors don't notice. They still ask the same desk the
same question.

![Visitors ask the desk; the desk fetches from the back room, later from a warehouse](img/lessons/L1-door.jpg)

That's exactly what `content.ts` is for:

- The **pages** (`App.tsx` and the components) are the visitors.
- `portfolioData.ts`, where the projects and posts are written out, is the **back room**.
- `content.ts` is the **desk**: a few functions like `getProjects()` that hand the data out.
- Later the "warehouse" is Sanity. Then only the desk changes, and the pages never notice, because they only ever
  talked to the desk.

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

```tsx
// Shelf.tsx
import { getBooks } from './books';

export function Shelf() {
  const books = getBooks();
  return (
    <p>
      {books.length} books. The first one is {books[0].title}.
    </p>
  );
}
```

🔎 **Line by line.**

- `export interface Book` describes one book, and `export` lets other files use the name `Book` too.
- `const BOOKS: Book[] = [...]` is the list itself. It has **no** `export`, so it stays private to `books.ts`.
- `export function getBooks(): Book[]` is the desk. It's exported, and it gives back the list.
- In `Shelf.tsx`, `import { getBooks } from './books';` asks for the desk by name. The names inside `{ }` must be
  exactly the exported names.
- `'./books'` is the path to the file: `./` means "the same folder", and you leave off the `.ts` at the end.

### Kinds of import and export

| In the file that shares | In the file that uses it | Notes |
| --- | --- | --- |
| `export function getBooks() {...}` | `import { getBooks } from './books';` | A **named** export. The name in `{ }` must match. |
| `export interface Book {...}` | `import type { Book } from './books';` | A type. `import type` brings only the type (Part B of Lesson 0), never any code. |
| `export default function App() {...}` | `import App from './App';` | The **default** export: one per file, imported *without* `{ }`. Your `App.tsx` uses this. |
| `export type { Book };` | `import type { Book } from './desk';` | Passes on a type that this file imported from somewhere else (below). |

Paths: `./` is "this folder", and `../` is "one folder up". `'react'`, with no `./`, means a package installed in
`node_modules`.

**Passing a type through the desk.** Sometimes the desk file gets a type from somewhere else and wants to hand it on,
so visitors only need one import:

```ts
// desk.ts
import type { Book } from './books';
export type { Book }; // "anyone who imports from me can have Book too"
```

Now a page can write `import type { Book } from './desk';` and never needs to know about `books.ts`.
`import type` / `export type` move only the *type* (the shape). No code is copied.

### 🔬 Try it

1. 📁 Create `src/playground/books.ts` and `src/playground/Shelf.tsx` with the two files from the example.
2. 🧩 In `Playground.tsx`, add `import { Shelf } from './Shelf';` at the top, and show `<Shelf />`.

▶ **What you see.** `2 books. The first one is Dune.`

3. Now break it on purpose. In `Shelf.tsx`, change the import to `import { BOOKS } from './books';` and run
   `npm run typecheck`:

   ```text
   src/playground/Shelf.tsx(1,10): error TS2724: '"./books"' has no exported member named 'BOOKS'. Did you mean 'Book'?
   ```

   `BOOKS` isn't exported, so `Shelf.tsx` can't have it. (TypeScript also guesses that you meant a name that looks
   similar, `Book`. Ignore the guess.) Change the import back.

4. One more: in `Playground.tsx`, change the import to `import Shelf from './Shelf';` (no `{ }`). The typecheck says
   `... has no default export. Did you mean to use 'import { Shelf } from ...' instead?` `Shelf` is a named export, so
   it needs the `{ }`. Change it back.

### ⚠️ Common mistakes

- Exporting the raw list "just in case". Then some page will use it directly, and the desk stops being the only way
  in.
- Forgetting `export` on a function, then getting "has no exported member" in the other file.
- Mixing up named and default: `{ }` for named exports, no `{ }` for the default one.

---

## Lesson 2: Sorting without breaking the original

🎯 **You need this for:** B1 (`getProjects`, `getPosts` give back the newest first)

### 📖 The idea

`list.sort(compare)` puts the items of a list in order. Two things to know:

**1. `sort` changes the list itself.** It doesn't make a new list. If you sort the real data array, every other part
of the site that uses that array sees it reordered too. So copy first: `[...list]` makes a new array with the same
items. The `...` "spreads" the items out, and the `[ ]` around them collects them into a brand-new list.

**2. You tell `sort` how to order things with a compare function.** `sort` keeps picking two items, calls them `a` and
`b`, and asks your function about them. Your function answers with a number:

![Sort asks about two items at a time: less than 0 means a first, more than 0 means b first](img/lessons/L2-sort.jpg)

- **less than 0**: put `a` first;
- **more than 0**: put `b` first;
- **0**: they're equal, keep them as they are.

You never call the compare function yourself. You hand it to `sort` (without `()`, Lesson 0), and `sort` calls it as
many times as it needs.

**Comparing text.** `x.localeCompare(y)` gives exactly that kind of number for two pieces of text: negative if `x`
comes before `y` alphabetically, positive if after, 0 if they're the same:

```js
'2009'.localeCompare('2017')   // -1   ('2009' comes first)
'2017'.localeCompare('2009')   // 1
'2017'.localeCompare('2017')   // 0
```

**Dates written as `'2026-09-30'` sort correctly as plain text**, because the biggest unit (the year) comes first,
then the month, then the day. That's why the data uses that format.

`a.year.localeCompare(b.year)` gives **oldest first**. Swap them, `b.year.localeCompare(a.year)`, for **newest
first**: now a newer `a` gives a negative number, so `a` goes first.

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

🔎 **Line by line.**

- `[...movies]` makes a new list with the same three movies.
- `.sort((a, b) => b.year.localeCompare(a.year))` sorts that new list. The arrow function is the compare function:
  given two movies, it compares their years, newest first.
- The result goes into `newestFirst`. `movies` itself is untouched.

The compare function can also live on its own with a name, which reads nicely:

```js
function newestFirst(a, b) {
  return b.year.localeCompare(a.year);
}
[...movies].sort(newestFirst);   // the function itself, no () after newestFirst
```

### 🔬 Try it

Paste the `movies` list into the console, then run each line and look at the result. `.map((m) => m.title)` makes a
new list with just the titles, so the result is short and easy to read. (`.map` runs the function on every item and
collects what it gives back. Build-along 3 uses it again.)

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

- `PROJECTS.sort(...)` without the copy. It works, but it quietly reorders the real data for everyone.
- Getting oldest-first by mistake. If the order looks backwards, swap `a` and `b`.
- `.sort(newestFirst())` with `()`. That calls the function with no items, instead of handing it to `sort`.

---

## Lesson 3: Finding one thing, or nothing

🎯 **You need this for:** B1 (`getProject(id)`, `getPost(id)`)

### 📖 The idea

`list.find(test)` walks along the list, calls your `test` function with each item, and gives back the **first** item
for which the test says `true`. If no item matches, it walks off the end and gives back **`undefined`**.

![find stops at the first match; with no match it returns undefined](img/lessons/L3-find.jpg)

Because "nothing found" is a real possibility, the honest return type is `Movie | undefined` ("a Movie, or
undefined"). TypeScript then **makes the caller check** before using it. That's a good thing: it's how the site will
know to show the 404 page instead of crashing on an address like `/blog/nope`.

### 🧪 Example

```ts
interface Movie {
  title: string;
  year: string;
}

const MOVIES: Movie[] = [
  { title: 'Up', year: '2009' },
  { title: 'Coco', year: '2017' },
];

function getMovie(title: string): Movie | undefined {
  return MOVIES.find((m) => m.title === title);
}

const movie = getMovie('Nemo');
console.log(movie.year);              // ✗ TypeScript: 'movie' is possibly 'undefined'.
if (movie) console.log(movie.year);   // ✓ inside the if, TypeScript knows it's a Movie
```

🔎 **Line by line.**

- `(m) => m.title === title` is the test. `find` calls it with each movie in turn (`m`). It answers `true` when that
  movie's title is the one we're looking for.
- `find` stops at the first `true` and gives back that movie. For `'Nemo'`, no movie matches, so it gives back
  `undefined`.
- `: Movie | undefined` says honestly that both can happen.
- `movie.year` is refused by TypeScript, because `movie` might be `undefined`, which has no `.year`.
- Inside `if (movie)`, TypeScript knows `movie` can't be `undefined` (that's falsy, Lesson 0), so `movie.year` is
  allowed.

### 🔬 Try it

With the `movies` list from Lesson 2 still in the console:

```js
movies.find((m) => m.title === 'Coco')   // { title: 'Coco', year: '2017' }
movies.find((m) => m.title === 'Nemo')   // undefined
```

### ⚠️ Common mistakes

- Using `.filter()` instead. It gives back a *list* of every match (maybe an empty one), not one item.
- Writing the return type as just `Movie`. Then TypeScript stops warning the callers, and a wrong address crashes the
  page.

---

## 📝 Homework B1: The data door

**Goal:** a file, `content.ts`, that hands out the site's projects, blog posts and About blocks through five small
functions, so that no other file ever imports the raw data lists.

📁 **Files:** create [src/data/content.ts](../src/data/content.ts) (Tasks 1 to 5), then change
[src/App.tsx](../src/App.tsx) (Task 6)
📚 **You'll need:** Lessons 1, 2 and 3

> **You've already done this homework.** Go through the tasks anyway, and compare your file with each one. Your
> `content.ts` works, but it's missing two things the tasks ask for: the shared `newestFirst` function (Tasks 2 and 3),
> and the return types (Tasks 3, 4 and 5). Your `App.tsx` still imports `ProjectItem` and `BlogPost` from
> `./data/portfolioData` (Task 6).

**What's in the data.** `src/data/portfolioData.ts` (the back room) exports three lists and their types:

| List | Type of each item | Holds | Fields you'll use |
| --- | --- | --- | --- |
| `PROJECTS` | `ProjectItem` | the 6 projects | `id`, `updatedAt` |
| `BLOG_POSTS` | `BlogPost` | the 7 blog posts | `id`, `updatedAt` |
| `ABOUT_MASONRY` | `MasonryBlock` | the 6 boxes on the About page | none |

`updatedAt` is the date the item was last changed, written as text like `'2026-09-28'`. `id` is a short unique name,
like `'hyperion-raft-mesh'`.

### Task 1 · Imports and types

🧰 **Uses:** `import`, `import type` and `export type` (Lesson 1).

**Write it.**

1. Create the file `src/data/content.ts`, in the same folder as `portfolioData.ts`.
2. On the first line, import the three lists `ABOUT_MASONRY`, `BLOG_POSTS` and `PROJECTS` from `'./portfolioData'`.
3. On the second line, import the three types `BlogPost`, `MasonryBlock` and `ProjectItem` from `'./portfolioData'`,
   with `import type`.
4. On the third line, export those same three types again with `export type { ... };`, so any other file can get the
   types from `content.ts` too (Lesson 1, "Passing a type through the desk").

✅ **Check:** `npm run typecheck` is clean.

<details>
<summary>💡 Solution</summary>

```ts
import { ABOUT_MASONRY, BLOG_POSTS, PROJECTS } from './portfolioData';
import type { BlogPost, MasonryBlock, ProjectItem } from './portfolioData';

export type { BlogPost, MasonryBlock, ProjectItem };
```

- Line 1 brings in the three lists. They're data (real values), so it's a plain `import`.
- Line 2 brings in the three types. Types aren't values, so it's `import type`.
- Line 3 hands the three types on. Now `App.tsx` can write `import type { BlogPost } from './data/content';`.

</details>

### Task 2 · `newestFirst(a, b)`

🧰 **Uses:** typed parameters and the object shape `{ updatedAt: string }` (Lesson 0, Part B); `localeCompare` and
compare functions (Lesson 2).

This is the compare function that Task 3 hands to `.sort()`. Projects and posts are different types, but both have an
`updatedAt` field, so one function can sort both.

**Write it.** Below the imports:

1. Write a function named `newestFirst`. Don't export it: only `content.ts` uses it.
2. It has two parameters, `a` and `b`. Give **both** the type `{ updatedAt: string }`: "any object that has an
   `updatedAt` text field".
3. Its body is one line: return `b.updatedAt.localeCompare(a.updatedAt)`. That's `b` first, then `a`, for newest
   first (Lesson 2).

✅ **Check:** at the very bottom of `content.ts`, add these three lines for a moment:

```ts
console.log(newestFirst({ updatedAt: '2026-09-28' }, { updatedAt: '2026-08-01' }));
console.log(newestFirst({ updatedAt: '2026-01-14' }, { updatedAt: '2026-06-22' }));
console.log(newestFirst({ updatedAt: '2026-05-12' }, { updatedAt: '2026-05-12' }));
```

Open your site with the console open. You should see `-1` (the first is newer, so it goes first), then `1` (the second
is newer), then `0` (same date). Then delete the three lines.

<details>
<summary>💡 Solution</summary>

```ts
// For sort(): the item updated most recently comes first.
function newestFirst(a: { updatedAt: string }, b: { updatedAt: string }) {
  return b.updatedAt.localeCompare(a.updatedAt);
}
```

When `a` is newer, `b.updatedAt` comes *before* `a.updatedAt` as text, so `localeCompare` gives a negative number, and
`sort` puts `a` first.

</details>

### Task 3 · `getProjects()` and `getPosts()`

🧰 **Uses:** return types like `ProjectItem[]` (Lesson 0, Part B); copying with `[...list]`, and `.sort` with a compare
function you hand over without `()` (Lesson 2; Lesson 0, Part A).

**Write it.**

1. Write and export a function named `getProjects`. It takes nothing, and its return type is `ProjectItem[]` (a list
   of projects).
2. Its body is one line: return a **copy** of `PROJECTS`, sorted with `newestFirst`. Make the copy with
   `[...PROJECTS]`, then call `.sort` on it with `newestFirst` (no `()` after `newestFirst`).
3. Write and export `getPosts` the same way, for `BLOG_POSTS`, with the return type `BlogPost[]`.

> **Why sort at all, when the page looks the same?** The data in `portfolioData.ts` happens to be written newest
> first already, so you won't see a difference on the home page. The sort makes sure that stays true when you add a
> project in the wrong place, or when the data comes from Sanity in some other order.

✅ **Check:** for a moment, add these lines at the bottom of `content.ts`, open the site, and look at the console:

```ts
console.log(getProjects().length);
console.log(getProjects()[0].id);
console.log(getPosts().length);
console.log(getPosts()[0].id);
console.log(getProjects() !== PROJECTS);
```

You should see:

```text
6
hyperion-raft-mesh
7
modular-architecture-in-full-stack-systems
true
```

The last line, `true`, means `getProjects()` gave back a *different* list from `PROJECTS`: a copy. If it says `false`,
you sorted the original. Delete the five lines afterwards.

<details>
<summary>💡 Solution</summary>

```ts
export function getProjects(): ProjectItem[] {
  return [...PROJECTS].sort(newestFirst);
}

export function getPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(newestFirst);
}
```

- `[...PROJECTS]` is the copy, so `sort` reorders the copy and not the real list.
- `.sort(newestFirst)` hands `sort` the function (no `()`), and `sort` calls it for each pair it compares.
- `sort` gives back the sorted list, so you can `return` its result straight away.

</details>

### Task 4 · `getProject(id)` and `getPost(id)`

🧰 **Uses:** `.find` and `| undefined` (Lesson 3); arrow functions and `===` (Lesson 0, Part A).

**Write it.**

1. Write and export a function named `getProject`. It has one parameter, `id`, of type `string`. Its return type is
   `ProjectItem | undefined` (a project, or nothing).
2. Its body is one line: return the result of `PROJECTS.find(...)`. The test you give `find` is an arrow function with
   one parameter, `project`, that is true when `project.id === id`.
3. Write and export `getPost` the same way, for `BLOG_POSTS`, with the return type `BlogPost | undefined`. Call the
   arrow function's parameter `post`.

Don't sort anything here: `find` doesn't care about the order.

✅ **Check:** for a moment, add these lines at the bottom of `content.ts`:

```ts
console.log(getProject('hyperion-raft-mesh')?.title);
console.log(getProject('nope'));
console.log(getPost('zero-allocation-state-machines')?.readTime);
console.log(getPost('nope'));
```

(The `?.` before `title` reads the field only if something was found; Lesson 0 showed `?.()` for functions, and it
works the same way for fields.) You should see:

```text
Hyperion Distributed Raft Mesh
undefined
7 min read
undefined
```

Delete the lines afterwards.

<details>
<summary>💡 Solution</summary>

```ts
export function getProject(id: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.id === id);
}

export function getPost(id: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.id === id);
}
```

`find` calls the arrow function with each project in turn and gives back the first one whose `id` matches, or
`undefined` when none does.

</details>

### Task 5 · `getAboutBlocks()`

🧰 **Uses:** a return type (Lesson 0, Part B).

**Write it.** Write and export a function named `getAboutBlocks`. It takes nothing, its return type is
`MasonryBlock[]`, and it returns `ABOUT_MASONRY`. The About page shows the blocks in the order they're written, so
there's nothing to sort.

✅ **Check:** for a moment, add `console.log(getAboutBlocks().length);` and `console.log(getAboutBlocks()[0].id);` at the
bottom of `content.ts`. The console shows `6`, then `bio-lead`. Delete the two lines afterwards.

<details>
<summary>💡 Solution</summary>

```ts
export function getAboutBlocks(): MasonryBlock[] {
  return ABOUT_MASONRY;
}
```

It looks almost too simple, but it matters: once every page asks `getAboutBlocks()`, moving the blocks to Sanity only
changes this one function.

</details>

### Task 6 · Make `App.tsx` use the data door

🧰 **Uses:** `import` and `import type` (Lesson 1).

`App.tsx` used to import the raw lists from `./data/portfolioData` and sort and search them itself. Now it asks the
desk instead. Do these edits in `src/App.tsx`:

**Write it.**

1. **The `portfolioData` import** (near the top, search `from './data/portfolioData'`). Remove `PROJECTS`,
   `BLOG_POSTS`, `ABOUT_MASONRY`, `ProjectItem` and `BlogPost` from it. It keeps only `ThemeMode` and
   `PhosphorColor`.
2. **New imports**, under the other imports:
   - the five functions `getAboutBlocks`, `getPost`, `getPosts`, `getProject` and `getProjects`, from
     `'./data/content'`;
   - the two types `BlogPost` and `ProjectItem`, from `'./data/content'`, with `import type`.
3. **The two sorted lists** (search `const sortedProjects` and `const sortedBlogs`). Each one used to sort a copy of a
   raw list itself. Make `sortedProjects` get its value from `getProjects()`, and `sortedBlogs` from `getPosts()`.
4. **The two searches** inside the effect that reads the address (search `blogIdParam` and `projectIdParam`). Replace
   the `BLOG_POSTS.find(...)` with `getPost(blogIdParam)`, and the `PROJECTS.find(...)` with
   `getProject(projectIdParam)`.
5. **The About blocks** (search `ABOUT_MASONRY.map(`; there are two). Change both to `getAboutBlocks().map(`.

✅ **Check:**

- `npm run typecheck` is clean.
- Searching `App.tsx` (Ctrl+F) for `PROJECTS`, `BLOG_POSTS` or `ABOUT_MASONRY` finds nothing.
- The home page shows the same 3 projects and 3 posts, in the same order as before, and the About page shows its
  6 boxes.

<details>
<summary>💡 Solution</summary>

The imports:

```tsx
import { PhosphorColor, ThemeMode } from './data/portfolioData';
// ...the other imports stay as they are...
import { getAboutBlocks, getPost, getPosts, getProject, getProjects } from './data/content';
import type { BlogPost, ProjectItem } from './data/content';
```

The two sorted lists. Before:

```tsx
const sortedProjects = [...PROJECTS].sort((a, b) =>
  b.updatedAt.localeCompare(a.updatedAt)
);
// ...
const sortedBlogs = [...BLOG_POSTS].sort((a, b) =>
  b.updatedAt.localeCompare(a.updatedAt)
);
```

After:

```tsx
const sortedProjects = getProjects();
// ...
const sortedBlogs = getPosts();
```

The two searches. Before:

```tsx
const foundBlog = BLOG_POSTS.find(
  (b) => b.id.toLowerCase() === blogIdParam.toLowerCase()
);
// ...
const foundProject = PROJECTS.find(
  (p) => p.id.toLowerCase() === projectIdParam.toLowerCase()
);
```

After:

```tsx
const foundBlog = getPost(blogIdParam);
// ...
const foundProject = getProject(projectIdParam);
```

And both `ABOUT_MASONRY.map(` become `getAboutBlocks().map(`.

(Homework C2 deletes that address effect completely, so the two searches only have to work until then.)

</details>

### ✅ Done when

- `npm run typecheck` is clean.
- Your whole `content.ts` matches the five solutions above (the order of the functions doesn't matter).
- Searching `App.tsx` for `PROJECTS`, `BLOG_POSTS` or `ABOUT_MASONRY` finds nothing.
- The home page shows the same 3 projects and 3 posts, in the same order as before.

🔍 Then compare with the box at the end of **B1** in split-plan.md.

---

## Lesson 4: Reading the address

🎯 **You need this for:** C1 · `src/router.tsx` (`usePath`)

### 📖 The idea

**`window` is the browser tab, as a JavaScript object.** Everything about the tab hangs off it: its address
(`window.location`), its history (`window.history`), its size (`window.innerWidth`), its events. Every file on the
page can reach `window`. You can also leave the `window.` off: `location` is the same thing as `window.location`.

**An address has parts**, and JavaScript can read each one from `window.location`:

![The parts of an address: host, pathname, search, hash](img/lessons/L4-url.jpg)

For `http://localhost:5173/about?ref=home#comments`:

| Part | Value | What it's for |
| --- | --- | --- |
| `location.host` | `'localhost:5173'` | which computer, and which port on it |
| `location.pathname` | `'/about'` | **which page** |
| `location.search` | `'?ref=home'` | extra settings for the page (the old site used this for `?blog_id=...`) |
| `location.hash` | `'#comments'` | a spot to jump to on the page |

The router only cares about the **pathname**: the part that says *which page*. `/` is the home page, `/blog` the blog
list, `/blog/my-post` one post.

**Why typing `/about` still opens your site.** Your site is one single page, `index.html`. While `npm run dev` runs,
the dev server answers **every** address (`/about`, `/blog/anything`, `/whatever`) with that same `index.html`. So
React always starts, and it's the React code's job to look at the pathname and decide what to show. That's what the
router does. (When you put the site online, the hosting needs the same setting. We'll do that when we get there.)

**A link that is only a hash**, like `<a href="#comments">`, doesn't load anything. The browser just scrolls to the
element whose `id` is `comments` on the same page, and adds `#comments` to the address. That's how the home page's
**Contact Me** button will jump to the contact box (`id="section-contact"`).

### 🔬 Try it

Open `http://localhost:5173/about?ref=home#comments` and type in the console:

```js
location.pathname   // '/about'
location.search     // '?ref=home'
location.hash       // '#comments'
location.host       // 'localhost:5173'
window.location.pathname === location.pathname   // true   (two names for the same thing)
```

### ⚠️ Common mistakes

- Reading `location.href` (the whole address) and then trying to cut the page out of it. `pathname` already is that
  part.
- Expecting `pathname` to change by itself while the page stays the same. It only changes when the address changes,
  and Lesson 5 shows how to change it without loading a page.

---

## Lesson 5: Changing the address without loading a page

🎯 **You need this for:** C1 (`navigate`)

### 📖 The idea

When you click a normal link, the browser throws the page away and asks the server for a new one. For a React site
that means everything starts over: the screen flashes, and any state (like Light Mode, or what you typed in a box) is
lost.

The browser keeps a **history pile** for each tab: one card per address you visited. **Back** and **Forward** move up
and down the pile.

`history.pushState(null, '', '/about')` adds a card to the pile and changes the address bar, **but loads nothing and
tells nobody**. The page stays exactly as it is. That's what a router wants: the address changes, and then *your* code
decides what to show.

![The history pile: pushState adds a card silently; Back and Forward move and fire popstate](img/lessons/L5-history.jpg)

`pushState` takes three arguments:

1. `null`: a value to store on the card. We don't need one.
2. `''`: a title. Browsers ignore it.
3. `'/about'`: the new address. This is the only one that matters.

So always pass `null` and `''` first, exactly like that.

### 🔬 Try it

On your site's home page, in the console:

```js
history.pushState(null, '', '/hello')
```

1. Look at the address bar: it says `/hello`. The page didn't change at all. **pushState is silent.**
2. Press the browser's **Back** button: the address goes back to `/`.
3. Press **Forward**: the address is `/hello` again, and this time **the 404 page appears**. Why now and not in step 1?
   Because the Forward button *fires an event*, and today's `App.tsx` listens for it (that's its `syncStateFromUrl`).
   Lesson 6 is about exactly that.

### Scrolling to the top

A real page load always starts at the top of the new page. `pushState` doesn't load anything, so the page stays
scrolled exactly where it was. To jump to the top yourself, call:

```js
window.scrollTo(0, 0)
```

The two numbers are the position to scroll to, in pixels: how far from the left, and how far from the top. `(0, 0)` is
the top-left corner. Your site turns on smooth scrolling in `index.css` (`scroll-behavior: smooth`), so it glides up
instead of jumping.

🔬 **Try it.** On your site's home page, scroll halfway down. In the console, run
`history.pushState(null, '', '/hello')`: the address changes, but the page stays where it is. Then run
`window.scrollTo(0, 0)`: the page glides back to the top.

### ⚠️ Common mistakes

- Expecting the page to change after `pushState`. It never does by itself. Something has to notice the new address
  (Lesson 6).
- Writing `history.pushState('/about')` with just the address. The address is the *third* argument.

---

## Lesson 6: Events: listening, and ringing the bell yourself

🎯 **You need this for:** C1 (`usePath` listens, `navigate` announces)

### 📖 The idea

An **event** is the browser saying "something just happened": a click, a key press, the window changing size, the
Back button. Every event has a **name**, like `'click'`, `'resize'` or `'popstate'`. You can ask to be told when one
happens. Think of it as a **bell**: when it rings, everyone who asked to be told hears it.

```js
window.addEventListener('popstate', myFunction);    // "call myFunction whenever popstate happens"
window.removeEventListener('popstate', myFunction); // "stop calling it"
```

- The function you hand over is called a **listener**. You hand it over *without* `()` (Lesson 0), and the browser
  calls it each time the bell rings.
- To stop listening, you must hand `removeEventListener` the **same** function you gave `addEventListener`. Not one
  that looks the same: the very same one, kept in a variable.

**The Back and Forward buttons ring a bell called `popstate`** on `window`. `pushState` rings **nothing** (Lesson 5).

**The trick for the router:** after `pushState`, **ring the bell yourself**:

```js
window.dispatchEvent(new PopStateEvent('popstate'));
```

- `new PopStateEvent('popstate')` makes a `popstate` event: the same kind the Back button makes.
- `window.dispatchEvent(...)` rings it on `window`.

Everyone listening for `popstate` hears it, exactly as if Back had been pressed. So one listener handles all three
cases: Back, Forward, and your own `navigate`.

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

🔎 **What just happened.**

- `onPop` is a listener, kept in a constant so you can remove it later.
- `pushState` changed the address, and nobody heard anything.
- `dispatchEvent` rang the bell: `onPop` ran and printed the new address. Today's `App.tsx` also has a `popstate`
  listener, so it switched to the 404 page (it doesn't know `/one`).
- `history.back()` is the Back button, from code. It rang the bell by itself.
- After `removeEventListener`, `onPop` was gone, so `history.forward()` printed nothing from it.

### ⚠️ Common mistakes

- **Removing with a new function.** `removeEventListener('popstate', () => ...)` does nothing, because that arrow is a
  *different* function from the one you added. Keep the function in a variable (like `onPop`) and pass that same
  variable to both.
- **Forgetting to remove a listener.** It keeps running even after the thing that added it is gone.
- **A typo in the event name.** `'popState'` is a different name from `'popstate'`, and nothing ever rings it. No error
  is shown; the listener just never runs.

---

## 🔧 Build-along 1: How React runs your component

🎯 **After this you can:** say, line by line, when a component's code runs: when it first appears, after a click, and
when it disappears. You'll also know the one thing you must never write in a component's body.
📋 **You need:** the playground page (Setup above), Lesson 0, and Lesson 6.

Some words first:

- A **component** is a function that gives back JSX (Lesson 0, Part C).
- A **render** is one call of that function. React calls it to find out what to draw.
- **State** is a value React remembers for a component between renders. You get it from `useState`.
- An **effect** is code you ask React to run *after* it has drawn, with `useEffect`.

![How React runs your component: call your function, draw, run effects; later an event calls setX and your function runs again](img/lessons/BA1-run-order.jpg)

### Stage 1 · Watch a component run

📁 Create `src/playground/RunOrderDemo.tsx`:

```tsx
import { useEffect, useState } from 'react';

export function RunOrderDemo() {
  // useState gives the starting value (0) the first time, and the newest value every time after.
  const [count, setCount] = useState(0);

  // Everything in the body runs on EVERY render.
  console.log('render: count is', count);

  useEffect(() => {
    // Runs once, after the first render, because of the [] at the end.
    console.log('effect: runs once, after the first render');

    // The function we return is the cleanup: React runs it when the component is removed.
    return () => console.log('cleanup: the component is gone');
  }, []);

  const handleClick = () => {
    console.log('click: asking React to change count');
    setCount(count + 1); // asks React for a new render with count + 1
  };

  return <button onClick={handleClick}>clicked {count} times</button>;
}
```

🔎 **Line by line.**

- `const [count, setCount] = useState(0);` gives back two things (list destructuring, Lesson 0): the current value,
  `count`, and a function to change it, `setCount`. The names are up to you; `x` and `setX` is the habit.
- `console.log('render: ...')` sits directly in the body, so it runs on every render.
- `useEffect(() => { ... }, [])` takes two things: a function to run after drawing, and a list. The empty list `[]`
  means "only after the first render".
- `return () => console.log('cleanup: ...')` inside the effect hands React a second function, the **cleanup**, for
  React to run when the component is removed.
- `handleClick` is a function kept in a constant. It's handed to the button with `onClick={handleClick}`, so it runs on
  each click.
- `setCount(count + 1)` doesn't change `count` on the spot. It asks React to render again with the new value.

🧩 At the top of `Playground.tsx`, add `import { RunOrderDemo } from './RunOrderDemo';`. Then put `<RunOrderDemo />`
where the comment says "the demo goes here".

▶ **What you see.** When the page loads:

```text
render: count is 0
effect: runs once, after the first render
```

Click the button twice:

```text
click: asking React to change count
render: count is 1
click: asking React to change count
render: count is 2
```

Click **hide the demo**, then **show the demo**:

```text
cleanup: the component is gone
render: count is 0
effect: runs once, after the first render
```

🔎 **What just happened.** Follow along with the picture:

- **A component is just a function.** React calls it to find out what to draw; that call is a **render**. Every line
  in the body runs on every render.
- **`useState(0)` is not "set count to 0".** The `0` is only the *starting* value. React keeps the value between
  renders and hands back the newest one each time.
- **The effect ran once.** It ran after the first draw, and not on the clicks, because of the empty `[]`.
- **A click doesn't change `count` directly.** `setCount(count + 1)` *asks* React to change it. React then calls your
  function again, and this time `useState` returns the new value. That's why "render" appears after every click.
- **Hiding the demo removed the component**, so React ran the function the effect *returned*: the cleanup.
- **Showing it again made a brand-new component.** The count is back to 0, and the effect ran again.

**The list at the end of `useEffect`** decides when the effect runs:

| You write | The effect runs |
| --- | --- |
| `useEffect(fn)` (no list) | after **every** render |
| `useEffect(fn, [])` | once, after the **first** render |
| `useEffect(fn, [x])` | after the first render, and again **whenever `x` changed** (Build-along 4) |

Before each new run, and when the component is removed, React runs the cleanup from the previous run (if there is
one).

### Stage 2 · The one rule: never change state in the body

📁 Add this to the same file, `RunOrderDemo.tsx`:

```tsx
export function BrokenDemo() {
  const [count, setCount] = useState(0);
  setCount(count + 1); // ✗ changes state while React is still drawing
  return <p>{count}</p>;
}
```

🧩 In `Playground.tsx`, change the import to `import { BrokenDemo, RunOrderDemo } from './RunOrderDemo';`, and show
`<BrokenDemo />` instead of `<RunOrderDemo />`.

▶ **What you see.** The page goes blank, and the console says:

```text
Too many re-renders. React limits the number of renders to prevent an infinite loop.
```

🔎 **What just happened.** The body runs on every render. `setCount` in the body asks for another render. That render
runs the body again, which calls `setCount` again, and so on forever. React gives up after a few dozen tries.

This happens even when the value stops changing. For example, `setPath(window.location.pathname)` in a hook's body
crashes in exactly the same way.

**The rule:** change state only inside event handlers (like `handleClick`) and inside effects, including listeners
that an effect sets up. Never change it directly in the body.

Put `<RunOrderDemo />` back before you continue.

### 📌 Cheat sheet

```tsx
function MyComponent() {
  // BODY: runs on every render. Read values, work things out, return JSX. Never call setX here.
  const [x, setX] = useState(startValue); // startValue is used only the first time

  useEffect(() => {
    // Runs after the first render only (because of the [] below).
    // Start anything that lives outside React here: listeners, timers.
    return () => {
      // CLEANUP: runs when the component is removed. Undo what you started above.
    };
  }, []);

  const handleClick = () => setX(newValue); // ✓ changing state inside a handler

  return <div>{x}</div>;
}
```

### 🏋 Practice

**Easy · fix it.** This component prints `cleanup` and `effect` again on every click. It should print `effect` only
once. Find what's missing, and fix it.

```tsx
export function Chatty() {
  const [n, setN] = useState(0);
  console.log('render:', n);
  useEffect(() => {
    console.log('effect');
    return () => console.log('cleanup');
  });
  return <button onClick={() => setN(n + 1)}>clicked {n}</button>;
}
```

<details>
<summary>Answer</summary>

The `useEffect` has no second argument. Without it, the effect runs after *every* render, and React runs the previous
cleanup first each time (see the table in Stage 1). Add `[]` as the second argument (`}, []);`). After the fix, a click
prints only `render: ...`.

</details>

**Medium · add to it.** In `RunOrderDemo`, add:

- a second button, **−1**, that lowers the count;
- a line under the buttons that says, for example, `3 is odd` or `4 is even`.

Work out "even" or "odd" from `count` in the body. Don't store it in a second state. Hint: `count % 2 === 0` is `true`
for even numbers (Lesson 0).

<details>
<summary>Answer</summary>

```tsx
export function RunOrderDemo() {
  const [count, setCount] = useState(0);
  const parity = count % 2 === 0 ? 'even' : 'odd'; // worked out on every render, never stored

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>−1</button>
      <p>
        {count} is {parity}
      </p>
    </div>
  );
}
```

The logging lines and the effect are left out here to keep it short. Keeping them is fine.

</details>

**Hard · debug it.** This button should add 2, but it only adds 1. Explain why, then fix it.

```tsx
export function PlusTwo() {
  const [n, setN] = useState(0);
  const addTwo = () => {
    setN(n + 1);
    setN(n + 1);
  };
  return <button onClick={addTwo}>{n}</button>;
}
```

<details>
<summary>Answer</summary>

During one click, `n` is the value from the render the button belongs to, say `0`. Both lines ask React for "0 + 1",
so the result is 1. To build on the newest value, pass `setN` a *function*: `setN((current) => current + 1)`. React
runs those functions one after the other, 0 → 1 → 2, so writing that line twice adds 2.

</details>

---

## Lesson 7: A hook that follows something outside React

🎯 **You need this for:** C1 (`usePath`)

### 📖 The idea

React only draws a component again when its **state** changes (Build-along 1). Some values don't live in React at all.
The address lives in the browser, and so does the window's width. The browser changes them without telling React. So
a component that simply reads `window.location.pathname` in its body keeps showing the value from its last render, and
goes out of date.

So we build a bridge, a **custom hook**. It does three things:

1. **Keep a copy of the value in state**, starting with its current value.
2. **When the component appears, start listening** for the event that means "it changed". When the event fires, put
   the new value into state, and React draws the component again.
3. **When the component goes away, stop listening.** `useEffect` does this with the function you **return** from it:
   the cleanup (Build-along 1).

![The hook's life: read, listen, event, re-render, stop listening](img/lessons/L7-hook.jpg)

**What a custom hook is.** It's just a function:

- whose name starts with `use`. That's React's rule: the name tells React (and your editor) that hooks are called
  inside it;
- that calls other hooks, like `useState` and `useEffect`;
- that gives back something the component needs.

Any component can call it and get the live value. Each component that calls it gets **its own** copy of the state, and
its own listener.

**The rules of hooks.** Call hooks (`useState`, `useEffect`, and your own `use...` functions) only at the top level
of a component or of another hook. Never inside an `if`, a loop, or an event handler, and never after an early
`return`. React tells the hooks apart by the order they're called in, so the order must be the same on every render.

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

🔎 **Line by line.**

- `export function useWindowWidth(): number` is a hook (its name starts with `use`) that gives back a number.
- `useState(window.innerWidth)` keeps the width in state. The starting value is the width right now.
- `const update = () => setWidth(window.innerWidth);` is the listener. It reads the width again and puts it into
  state. Calling `setWidth` here is allowed, because it runs when the event fires, not in the body (Build-along 1,
  Stage 2).
- `window.addEventListener('resize', update);` tells the browser to call `update` every time the window changes size.
- `return () => window.removeEventListener('resize', update);` is the cleanup. It removes the **same** `update`
  (Lesson 6).
- `}, []);` means the effect runs once, after the first render, so there's only ever one listener per component.
- `return width;` hands the number to the component that called the hook.

**What happens when you resize the window**, step by step:

1. The browser rings the `resize` bell.
2. `update` runs and calls `setWidth` with the new width.
3. React renders the component again.
4. This time, `useState` inside `useWindowWidth` gives back the new width, so the component shows it.

Any component can now write `const width = useWindowWidth();` and it re-draws whenever the window is resized.

`usePath` is the same shape. Ask yourself two questions: *which value* do I copy, and *which event* tells me it
changed? Lessons 4 and 6 have both answers.

### 🔬 Try it (optional)

In the playground, create `src/playground/WidthBadge.tsx`. Put `import { useEffect, useState } from 'react';` at the
top, then `useWindowWidth` from above, then this tiny component:

```tsx
export function WidthBadge() {
  return <div className="fixed bottom-2 right-2 z-50 font-mono text-xs">{useWindowWidth()}px</div>;
}
```

🧩 Show `<WidthBadge />` in the playground (import it with `import { WidthBadge } from './WidthBadge';`).

▶ **What you see.** A number like `1280px` in the bottom-right corner. Drag the edge of the browser window to make it
narrower or wider, and the number changes as you drag.

### ⚠️ Common mistakes

- **Forgetting the `[]`** at the end of `useEffect`. Then the effect runs after *every* render: it removes the old
  listener and adds a new one each time. That still works, but it's wasted work.
- **Calling `setWidth(window.innerWidth)` directly in the body** instead of in a listener. That's the
  "Too many re-renders" crash from Build-along 1, Stage 2.
- **Removing a different function** in the cleanup, like `() => window.removeEventListener('resize', () => ...)`. The
  listener is never removed (Lesson 6).
- **Calling a hook inside an `if`**, or after an early `return`. Hooks must run in the same order every render, so
  call them at the top of the component.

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

### 🔎 The example, line by line

- **`e` is the click itself.** When someone clicks, React calls your click function and hands it one argument: an
  **event object** that describes the click. It's named `e` by habit; any name works. It holds facts about the click,
  like `e.button` (which mouse button) and `e.ctrlKey` (was Ctrl held?), and functions that act on the click, like
  `e.preventDefault()`.
- **`e: MouseEvent<HTMLAnchorElement>`** gives `e` its type: a mouse event that happened on an `<a>`.
  `HTMLAnchorElement` is the browser's name for an `<a>` element (a `<button>` is `HTMLButtonElement`). `MouseEvent`
  comes from the `import type` line at the top. Leave it out of that import, and `npm run typecheck` says
  `Type 'MouseEvent' is not generic.` That's because the browser has its own type with the same name, and that one
  doesn't take `<...>`.
- **The `if` line** says: if the button is not the left one (`e.button !== 0`), *or* Ctrl is held, *or* Cmd is held,
  *or* Shift, *or* Alt, then `return;`, which leaves `handleClick` straight away. The two lines below it don't run, so
  the browser does its normal thing. (`!==`, `||` and `return;` are all in Lesson 0, Part A.)
- **`e.preventDefault()`** is only reached on a plain left click. From here on, the browser won't load the `href`
  page: the click is yours.
- **`onClick={handleClick}`** hands the function to the `<a>`, with no `()` (Lesson 0, "Handing over a function vs
  calling it"). React calls it on every click of that `<a>`, and passes the event object in as `e`.

Your `Link` is the same idea, except it calls `navigate(to)` instead of `console.log`,
and passes `className` on to the `<a>` so it can be styled.

**One more thing for later:** the phone menu (step E2) needs to close itself when a link is clicked.
So give `Link` an optional `onClick` prop too, and call it first thing inside your click handler.

### 🔬 Try it (optional)

Create `src/playground/LoggingLink.tsx` with the example above, and show `<LoggingLink href="/about">test link</LoggingLink>`
in the playground. A plain click prints to the console and stays put; Ctrl+click opens `/about` in a new tab.

### A click also reaches the parents: `stopPropagation`

When you click something, the click goes to that element first, and then to **every element around it**, one after
another, up to the top of the page. This is called *bubbling*. So if a clickable button sits inside a clickable box,
one click runs **both** `onClick`s: the button's first, then the box's.

`e.stopPropagation()` stops the click from going any further up. It's a different thing from `e.preventDefault()`:

- `preventDefault()` stops the **browser's own action** (for a link: loading the page).
- `stopPropagation()` stops the click from reaching the **parent elements' `onClick`s**.

📁 Create `src/playground/ClickTravels.tsx`:

```tsx
export function ClickTravels() {
  return (
    <div className="border p-4" onClick={() => console.log('box clicked')}>
      <p>the box</p>
      <button onClick={() => console.log('normal button clicked')}>normal button</button>
      <button
        onClick={(e) => {
          e.stopPropagation(); // the click stops here, so the box never hears it
          console.log('quiet button clicked');
        }}
      >
        quiet button
      </button>
    </div>
  );
}
```

Show `<ClickTravels />` in the playground (import it from `./ClickTravels`).

**Why `(e) =>` with no type here?** The function is written right inside `onClick={...}`, so TypeScript can see where
it goes and works out `e`'s type by itself. A function made separately, in a constant like `LoggingLink`'s
`handleClick`, needs the type written out. Without it, `npm run typecheck` says
`Parameter 'e' implicitly has an 'any' type.`

▶ **What you see.**

- Click **normal button**: the console says `normal button clicked`, then `box clicked`.
- Click **quiet button**: only `quiet button clicked`.
- Click the box itself, around the buttons: only `box clicked`.

Your site has this exact situation. Each blog row on the home page is clickable, and inside it is a **Read Article**
link. The link's click calls `e.stopPropagation()`, so the row doesn't *also* react to the same click.

### ⚠️ Common mistakes

- **Calling `e.preventDefault()` on every click**, without the `if` line first. Then Ctrl+click and middle-click stop
  opening new tabs. (Homework C1, Step 4.2, shows you exactly this.)
- **Putting the `if` line after `e.preventDefault()`.** By then the browser's action is already cancelled, so leaving
  early doesn't help any more. The check must come first.
- **Mixing up the two:** `preventDefault()` stops the browser's action, and `stopPropagation()` stops the parents'
  `onClick`s. They don't replace each other.
- **Using a `<button>` that calls `navigate`** instead of an `<a href>`. It switches pages, but you lose everything a
  real link gives you for free (see "Why keep a real `<a href>`" above).

---

## 🔧 Build-along 2: Three pieces that work together

🎯 **After this you can:** build a value that lives *outside* React and that many components share. You'll write
three pieces that work together:

- a **hook** that reads the value and stays up to date,
- a **function** that changes it,
- a **component** that calls that function when it's clicked.

This is exactly the shape of the router you'll write in Homework C1. Here it's a shared counter instead of an address.

📋 **You need:** Build-along 1, and Lessons 6, 7 and 8.

![The shared counter: a click goes from IncrementButton to increment, which rings countchange; every useCount hears it and its component re-renders](img/lessons/BA2-three-pieces.jpg)

### Stage 0 · When `useState` is enough, and when it isn't

Before building anything shared, see what plain `useState` can and can't do. This stage has three small demos.

📁 Create `src/playground/WhyNotUseState.tsx`:

```tsx
import { useState } from 'react';

// Demo 1: every component has its own useState.
export function OwnCount({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <p>
      {label}: {count} <button onClick={() => setCount(count + 1)}>+1</button>
    </p>
  );
}

// Demo 2: one useState in a parent, passed down as a prop ("lifting state up").
function Display({ label, count }: { label: string; count: number }) {
  return (
    <p>
      {label}: {count}
    </p>
  );
}

export function LiftedCounter() {
  const [count, setCount] = useState(0); // the one copy, in the parent
  return (
    <div>
      <Display label="first" count={count} />
      <Display label="second" count={count} />
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

// Demo 3: a value that lives OUTSIDE React (the window's width), copied into useState once.
export function WidthNoListening() {
  const [width] = useState(window.innerWidth);
  return <p>width when this appeared: {width}px</p>;
}
```

#### Demo 1 · Each component has its own `useState`

🧩 In `Playground.tsx`, add `import { OwnCount } from './WhyNotUseState';` at the top, and show:

```tsx
<OwnCount label="first" />
<OwnCount label="second" />
```

▶ **What you see.** Click **first**'s +1 twice. It says `first: 2`, but `second: 0`.

🔎 **What just happened.** Each `<OwnCount>` is a separate component with its **own** `useState`. They don't share
anything. A +1 button *outside* them couldn't change either one, because only a component can call its own `setCount`.

#### Demo 2 · Lift the state up into a parent

🧩 Import `LiftedCounter` the same way, and show `<LiftedCounter />` instead.

▶ **What you see.** Click **+1** twice. It says `first: 2` *and* `second: 2`. They always agree.

🔎 **What just happened.** There's only one `useState`, in the parent `LiftedCounter`. It passes `count` down to both
`Display`s as a prop. When the count changes, React re-runs the parent, and both children get the new prop.
**When one parent component owns the value, this is the right answer.** For a real counter, use this.

#### Demo 3 · A value React doesn't own

🧩 Import `WidthNoListening`, and show `<WidthNoListening />` instead.

▶ **What you see.** It shows a number, like `width when this appeared: 1280px`. Now make the browser window narrower or
wider. **The number doesn't change.**

🔎 **What just happened.** The window's width belongs to the browser, not to any component. The browser changes it
*without telling React*, so `useState` copied it once and never heard about it again. No parent component can own it
either. The only way to stay up to date is to **listen** for the event the browser fires when it changes (`resize`).
Lesson 7's `useWindowWidth` does exactly that.

**This is the router's situation.** The address belongs to the browser, and the Back and Forward buttons change it
without telling React. The code that changes it, `navigate`, is also called from all over the site: the header, the
cards, the footer, the phone menu. So the router needs a hook that **listens**, just like `useWindowWidth`.

In Stages 1 to 4 below, the counter **pretends** to be a value like that. It lives outside React and only announces
its changes with an event. That way you practise the router's exact pattern on something tiny.

### Stage 1 · A value outside React (and why the screen doesn't change)

📁 Create `src/playground/counter.tsx`:

```tsx
// The shared value. It lives outside every component, the way the address lives in the browser.
let count = 0;

// Changes the value.
export function increment(by: number): void {
  count += by;
  console.log('count is now', count);
}

// Shows the value.
export function CountDisplay() {
  return <p>count: {count}</p>;
}
```

In `Playground.tsx`, add `import { CountDisplay, increment } from './counter';`, and put this where the demo goes:

```tsx
<CountDisplay />
<button onClick={() => increment(1)}>+1</button>
```

▶ **What you see.** Click **+1** three times. The console says `count is now 1`, `2`, `3`, but the screen still says `count: 0`.

🔎 **Line by line.**

- `let count = 0;` is written at the top of the file, **outside every function**. A variable like that is created
  once, when the file is first loaded, and it stays for as long as the page is open. Every function in the file sees
  the same one. That's what makes it *shared*. It's `let`, not `const`, because it will change.
- `increment(by)` adds `by` to `count` (`count += by`, Lesson 0) and prints the new number.
- `CountDisplay` shows `count` with `{count}` (Lesson 0, Part C).
- In the playground, the button's `onClick` is a small arrow function that calls `increment(1)` later, on each click.

🔎 **What just happened.** `count` *did* change. But React only draws again when **state** changes (Build-along 1),
and `count` is a plain variable, not React state. So React never called `CountDisplay` again.

### Stage 2 · Copy it into state (still not enough)

📁 In `counter.tsx`, add `import { useState } from 'react';` at the very top. Then add the hook `useCount` below
`increment`, and **replace** the old `CountDisplay` with this new one, which uses the hook:

```tsx
// A hook: gives a component the value, as React state.
export function useCount(): number {
  const [value, setValue] = useState(count); // setValue isn't used yet
  return value;
}

export function CountDisplay() {
  const value = useCount();
  return <p>count: {value}</p>;
}
```

▶ **What you see.** Click **+1**: the console counts up, and the screen *still* says `count: 0`.

🔎 **What just happened.** The value is now React state, but nothing ever calls `setValue`. `useState(count)` copied
`count` once, as the *starting* value, when the display first appeared (Build-along 1), and it never looks at `count`
again. `increment` changes `count` and tells nobody. We need a way for `increment` to tell every `useCount` "the value changed". That's what an
event (Lesson 6) is for.

### Before Stage 3 · Your own events

The browser fires its own events, like `click`, `resize` and `popstate`. But you can also **make up an event** and fire
it yourself. You need three things:

- **A name.** Any text you choose, like `'hello'`. The name is the only thing that connects the code that rings the
  bell to the code that listens for it. It must match exactly, including upper and lower case.
- **A place to ring it.** `window` is one object that every file on the page can reach, so it works like a notice
  board: anything can listen on it, and anything can ring on it.
- **The event itself.** `new Event('hello')` makes an event with that name, and `window.dispatchEvent(...)` rings it.

When you call `dispatchEvent`, the browser **immediately** calls every function that was added with
`addEventListener` for that name, one after another, *before* `dispatchEvent` finishes. Then your code carries on
with the next line.

📁 Create `src/playground/HelloEvent.tsx`:

```tsx
import { useEffect, useState } from 'react';

// Rings the 'hello' bell. The two logs show WHEN the listeners run.
function ringHello(): void {
  console.log('before ringing');
  window.dispatchEvent(new Event('hello'));
  console.log('after ringing');
}

// Listens for 'hello' and counts how many times it heard it.
export function HelloListener({ label }: { label: string }) {
  const [heard, setHeard] = useState(0);

  useEffect(() => {
    const onHello = () => {
      console.log(label, 'heard hello');
      // The function form: React passes in the newest count (explained under the code).
      setHeard((current) => current + 1);
    };
    window.addEventListener('hello', onHello);
    return () => window.removeEventListener('hello', onHello);
  }, []);

  return (
    <p>
      {label} heard hello {heard} times
    </p>
  );
}

// One button rings the right name, the other rings a name that is spelled differently.
export function HelloButtons() {
  return (
    <div>
      <button onClick={ringHello}>ring 'hello'</button>
      <button onClick={() => window.dispatchEvent(new Event('Hello'))}>ring 'Hello'</button>
    </div>
  );
}
```

🧩 In `Playground.tsx`, add `import { HelloButtons, HelloListener } from './HelloEvent';` at the top, and show:

```tsx
<HelloListener label="first" />
<HelloListener label="second" />
<HelloButtons />
```

**Why `setHeard((current) => current + 1)` and not `setHeard(heard + 1)`?** The listener `onHello` is created once,
in the first render, when `heard` was 0, and it keeps seeing *that* 0 forever. So `setHeard(heard + 1)` would always mean
"set it to 0 + 1". Giving `setHeard` a *function* instead asks React to call it with the **newest** value: React
passes the current count in as `current`, and you give back `current + 1`. If you want to see the bug, change that line to
`setHeard(heard + 1)` and ring three times: it stays at `1`. Then change it back.

▶ **What you see.** Both lines start at `heard hello 0 times`. Click **ring 'hello'**: both go to 1, and the console shows:

```text
before ringing
first heard hello
second heard hello
after ringing
```

Click **ring 'Hello'** (capital H): nothing happens at all, on the screen or in the console.

🔎 **What just happened.**

- **The listeners never knew about the button,** and the button never knew about the listeners. The only thing they share
  is the name `'hello'` and the notice board, `window`.
- **The listeners ran in the middle,** between `before ringing` and `after ringing`. `dispatchEvent` calls them all
  right away, then returns.
- **`'Hello'` is a different name,** so nobody was listening for it.
- **Each listener calls its own `setHeard`.** That's allowed, because it happens inside a listener, not in the body
  (Build-along 1). It's also how the counter's displays will update in Stage 3.

That's all a home-made event is: a name you made up, rung with `dispatchEvent` and heard with `addEventListener`.
There's nothing to register or set up first. Lesson 6 did the same thing with the browser's own name,
`new PopStateEvent('popstate')`.

### Stage 3 · Ring a bell, and listen for it

📁 Replace **everything** in `counter.tsx` with this version. It's the whole file: the hook, the function, the button
component and the display. The numbered comments match the six boxes in the picture above.

```tsx
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

let count = 0;

export function useCount(): number {
  // Start with the value as it is right now.
  const [value, setValue] = useState(count);

  useEffect(() => {
    // 4. When the bell rings, copy the newest value into state. React then re-runs the component (5, 6).
    const update = () => setValue(count);
    console.log('start listening');
    window.addEventListener('countchange', update);

    // When the component goes away, stop listening, using the SAME update function.
    return () => {
      console.log('stop listening');
      window.removeEventListener('countchange', update);
    };
  }, []); // set this up once, not on every render

  return value;
}

export function increment(by: number): void {
  count += by;
  // 3. Ring the bell. Every useCount that is listening hears it.
  window.dispatchEvent(new Event('countchange'));
}

interface IncrementButtonProps {
  by: number;
  children: ReactNode; // whatever is written between <IncrementButton> and </IncrementButton>
  onClick?: () => void; // optional: something extra to run first (Stage 4 uses it)
}

// 1. A button that adds `by` to the shared count.
export function IncrementButton({ by, children, onClick }: IncrementButtonProps) {
  // 2. Runs on every click of the button.
  const handleClick = () => {
    onClick?.(); // run the extra function, but only if one was passed
    increment(by); // then change the shared value, which rings the bell
  };
  return <button onClick={handleClick}>{children}</button>;
}

export function CountDisplay({ label }: { label: string }) {
  const value = useCount();
  return (
    <p>
      {label}: {value}
    </p>
  );
}
```

In `Playground.tsx`, import `CountDisplay` and `IncrementButton` from `./counter`, and show two displays and one
button:

```tsx
<CountDisplay label="first" />
<CountDisplay label="second" />
<IncrementButton by={1}>+1</IncrementButton>
```

▶ **What you see.**

- On load, the console says `start listening` twice, once for each display.
- Click **+1**: **both** displays change together: 1, 2, 3…
- Click **hide the demo**: `stop listening` twice.
- Click **show the demo**: `start listening` twice, and both displays show the current count, not 0.

🔎 **What just happened.** Follow one click through the six boxes of the picture:

1. You click **+1**, which is an `<IncrementButton by={1}>`. React runs the `handleClick` you gave its `<button>`.
2. `handleClick` calls `onClick?.()`. Nobody passed an `onClick` here, so it's `undefined`, and nothing happens
   (Lesson 0). Then it calls `increment(1)`.
3. `increment(1)` adds 1 to `count`, then rings the `'countchange'` bell with `dispatchEvent`.
4. Each `useCount` set up a listener when its component first appeared (its effect), so both hear the bell. Each
   listener calls `setValue(count)` with the new number. That's allowed: it's inside a listener, not the body.
5. React re-runs both `CountDisplay` components, and their `useState` now returns the new value.
6. Both displays show the same number.

And when components come and go:

- When a component is removed, its cleanup removes its listener. Nothing is left listening for a component that no
  longer exists.
- When a component appears again, `useState(count)` starts it with whatever `count` is *at that moment*.

`'countchange'` is a name we made up. You can make up any event name, as long as the listener and the bell use
exactly the same text.

### Stage 4 · The button's extra `onClick`

`IncrementButton` already has an optional `onClick` prop (it's in the Stage 3 file). Now use it. In `Playground.tsx`,
below the **+1** button, add a second button:

```tsx
<IncrementButton by={5} onClick={() => console.log('big jump!')}>+5</IncrementButton>
```

▶ **What you see.** **+1** adds 1 and prints nothing. **+5** prints `big jump!` in the console, then adds 5.

🔎 **What just happened.**

- **Two different things are called `onClick` in `IncrementButton`:**
  - the **prop** `onClick` is the function you pass in, as in `<IncrementButton onClick={...}>`. Inside the
    component it's the variable `onClick`, and `handleClick` calls it with `onClick?.()`;
  - the **attribute** `onClick` on the `<button>` tells React what to run when the button is clicked. It's always
    `handleClick`.
- **On +5** the prop is your arrow function, so `onClick?.()` runs it and prints `big jump!`. Then `increment(5)`
  runs.
- **On +1** nobody passed the prop, so `onClick?.()` does nothing, and only `increment(1)` runs.

Notice who knows about whom:

- `IncrementButton` doesn't know who *shows* the count. It only calls `increment`.
- `CountDisplay` doesn't know who *changed* the count. It only listens.
- The bell connects them. You can add a third display or a fourth button anywhere on the page, and they all just work.

### From the counter to the router

Homework C1 asks for the same three pieces. Only the *value* and the *event* are different:

| Counter (this build-along) | Router (Homework C1) |
| --- | --- |
| The shared value: `count` | The address: `window.location.pathname` |
| `useCount()` returns the value, and listens for `'countchange'` | `usePath()` returns the path, and listens for `'popstate'` |
| `increment(by)` changes `count`, then rings `'countchange'` | `navigate(to)` changes the address with `history.pushState`, then rings `'popstate'` |
| `<IncrementButton by={5}>` renders a `<button>`, and calls `increment` on click | `<Link to="/blog">` renders an `<a href>`, and calls `navigate` on a plain left click (Lesson 8) |
| `onClick?.()` runs an extra function first | The same; the phone menu will use it to close itself |
| Only `increment` rings `'countchange'` | The browser *also* rings `'popstate'` on Back and Forward, so `usePath` follows those too |

### 📌 Recipe: a hook that follows a value React doesn't own

**Inside the hook:**

1. **`useState`**, starting with the outside value as it is right now.
2. **`useEffect` with `[]`**, which does three things:
   - makes an `update` function that reads the outside value again and puts it into the state;
   - calls `addEventListener(eventName, update)`;
   - returns a cleanup function that calls `removeEventListener(eventName, update)` with that same `update`.
3. **`return`** the state value.

**Outside the hook:**

4. **Something rings the event** whenever the value changes: either the browser itself (`popstate`, `resize`…), or your
   own function with `window.dispatchEvent(new Event(eventName))`.
5. **Any component uses it** with one line: `const value = useYourHook();`

Not every custom hook looks like this. A custom hook is *any* function whose name starts with `use` and that calls other
hooks. This recipe is for one kind: hooks that follow something outside React.

### 📌 Cheat sheet: a shared value, in one file

```tsx
import { useEffect, useState } from 'react';

let shared = 0; // 1. the value, outside React

// 2. read it, and stay up to date
export function useShared(): number {
  const [value, setValue] = useState(shared);
  useEffect(() => {
    const update = () => setValue(shared);
    window.addEventListener('my-event', update);
    return () => window.removeEventListener('my-event', update);
  }, []);
  return value;
}

// 3. change it, then ring the bell
export function changeShared(next: number): void {
  shared = next;
  window.dispatchEvent(new Event('my-event'));
}
```

### 🏋 Practice

**Easy · fix it.** In this version, clicking **+1** never changes the screen. Find the typo.

```tsx
export function useCount(): number {
  const [value, setValue] = useState(count);
  useEffect(() => {
    const update = () => setValue(count);
    window.addEventListener('countchange', update);
    return () => window.removeEventListener('countchange', update);
  }, []);
  return value;
}

export function increment(by: number): void {
  count += by;
  window.dispatchEvent(new Event('countChange'));
}
```

<details>
<summary>Answer</summary>

The bell is `'countChange'`, with a capital C, but the listener waits for `'countchange'`. Event names must match
exactly, including upper and lower case, so the listener never hears it. Make both the same text.

</details>

**Medium · add to it.** Add an exported function `reset()` to `counter.tsx` that sets the count back to 0, and make
every display show 0 at once. Then put a `<button onClick={reset}>reset</button>` in the playground and test it with
two displays.

<details>
<summary>Answer</summary>

```tsx
export function reset(): void {
  count = 0;
  window.dispatchEvent(new Event('countchange')); // without the bell, no display would notice
}
```

</details>

**Hard · debug it.** This `useCount` has two bugs.

```tsx
export function useCount(): number {
  const [value, setValue] = useState(0);
  setValue(count);
  useEffect(() => {
    window.addEventListener('countchange', () => {
      console.log('update');
      setValue(count);
    });
    return () =>
      window.removeEventListener('countchange', () => {
        console.log('update');
        setValue(count);
      });
  }, []);
  return value;
}
```

1. With it, the page goes blank with "Too many re-renders". Find and fix that bug first.
2. Then show two displays, hide the demo, show it again, and click **+1**. The console prints `update` more times
   than there are displays on the screen. Find the second bug.

<details>
<summary>Answer</summary>

1. `setValue(count)` is in the body, so every render asks for another render (Build-along 1, Stage 2). Delete it,
   and start the state with the right value instead: `useState(count)`.
2. The cleanup passes `removeEventListener` a *new* arrow function. It looks the same, but it's a different
   function, so nothing is removed, and old listeners keep running after their components are gone. Put the
   arrow function in a constant (`const update = () => { ... }`), then pass that same `update` to both
   `addEventListener` and `removeEventListener`.

</details>

---

## 📝 Homework C1: The router

**Goal:** write three exports in `src/router.tsx` that let the site change pages without the browser reloading:

- `usePath()`, a **hook** that tells any component what the current address is;
- `navigate(to)`, a **function** that goes to a new address;
- `<Link>`, a **link component** that calls `navigate` when it's clicked.

📁 **Files:** [src/router.tsx](../src/router.tsx) for the three exports, and [src/App.tsx](../src/App.tsx) for a small
test box that you delete again at the end
📚 **You'll need:** Lesson 0, Lessons 4 to 8, and 🔧 Build-alongs 1 and 2

This is how the three pieces pass a click along:

![A click goes: Link, then navigate, then the popstate event, then usePath, then React re-draws, then App shows the page](img/lessons/HW-router-flow.jpg)

**How to work.** Do the tasks in order. Each one ends with a ✅ **Check**: do exactly what it says, and only go on
when you see what it describes. Task 1 makes a small box in the corner of your site, and each later task adds
something to it:

![The test box after each task: "router test", then "/", then "/ navigate", then "/ navigate go"](img/lessons/C1-test-box.jpg)

**Already started `router.tsx`?** Keep what you have, but still go through every task in order. Compare your code
with each task's text and fix anything that's different. The ✅ Checks show you what still needs work.

### 🔎 The reload test

Several checks ask whether the page reloaded. The screen can look the same either way, so test it like this:

1. Before you click, type `window.stillHere = true` in the browser console and press Enter.
2. Do the click the check asks for.
3. Type `window.stillHere` and press Enter.

- `true` means the page did **not** reload: the value you put on `window` is still there.
- `undefined` means the page **reloaded**: a page load starts with a brand-new `window`, so the value is gone.

### Task 1 · A test box in the corner

🧰 **Uses:** a component with no props that returns JSX, like `RunOrderDemo` (Build-along 1), shown with
`<RouterTest />`.

**Write it.** Go to the very end of `App.tsx`, below the `}` that closes the `App` function. Write a new function
component named `RouterTest`. It takes no props, and it returns one `<div>` with the text `router test` inside. Give
that `<div>` this `className`:

```text
fixed bottom-2 right-2 z-50 flex gap-2 border border-line bg-surface px-2 py-1 font-mono text-xs
```

What the classes do:

- `fixed bottom-2 right-2` pins the box to the bottom-right corner of the window, even when you scroll.
- `z-50` keeps it on top of the rest of the page.
- `flex gap-2` puts the things inside it in a row, with a small gap between them.
- `border border-line bg-surface px-2 py-1` gives it a border, a background and a little space inside, so it's easy
  to read.
- `font-mono text-xs` makes the text small and code-style.

Don't `export` it: nothing outside `App.tsx` uses it.

**Show it.** Search `App.tsx` for the comment `{/* Clean Classic Editorial Footer */}` (around line 1147). Add a new
line just **above** it, with the same indentation, and write `<RouterTest />` on it.

✅ **Check:**

- A small box with the text `router test` sits in the bottom-right corner of your site.
- Scroll down the page: the box stays in the corner.

<details>
<summary>💡 Solution</summary>

At the very end of `App.tsx`, after the `}` that closes `App`:

```tsx
function RouterTest() {
  return (
    <div className="fixed bottom-2 right-2 z-50 flex gap-2 border border-line bg-surface px-2 py-1 font-mono text-xs">
      router test
    </div>
  );
}
```

And above the footer comment:

```tsx
      <RouterTest />
      {/* Clean Classic Editorial Footer */}
```

</details>

### Task 2 · `usePath()`

🧰 **Uses:** `window.location.pathname` (Lesson 4); `useState`, and `useEffect` with `[]` and a cleanup
(Build-along 1, Lesson 7); `addEventListener` and `removeEventListener` with the same function (Lesson 6); the whole
shape (Build-along 2: `useCount`, and the "Recipe"); the return type `: string` (Lesson 0, Part B).

**Write it.** In `router.tsx`:

1. On the first line, import `useEffect` and `useState` from `'react'`.
2. Write and export a function named `usePath`. It takes nothing, and its return type is `string`.
3. Its first line is a `useState`. Name the pair `path` and `setPath`. The starting value is
   `window.location.pathname`: the path in the address bar right now.
4. Next comes a `useEffect` with an empty dependency list, `[]`, so it runs once, after the first render. Inside it,
   write these three things, in this order:
   - a constant named `update`: an arrow function with no parameters that calls `setPath` with
     `window.location.pathname`;
   - a call to `window.addEventListener` with `'popstate'` and `update`, so `update` runs every time the `popstate`
     bell rings;
   - a `return` of the cleanup function: an arrow function that calls `window.removeEventListener` with
     `'popstate'` and the same `update`.
5. The last line of `usePath` returns `path`.

Don't call `setPath` anywhere else. This is Build-along 2's `useCount`, with `window.location.pathname` instead of
`count`, and `'popstate'` instead of `'countchange'`.

**Use it.** In `App.tsx`:

1. Below the line that imports from `'./data/content'` (line 36), add `import { usePath } from './router';`
2. In `RouterTest`, above the `return`, add `const path = usePath();`
3. Inside the `<div>`, replace the text `router test` with `{path}`. The curly braces put the *value* of the variable
   `path` on the screen, like `/`. Without them, you'd see the word "path".

✅ **Check:**

- On the home page, the box shows `/`.
- In the browser console, run `history.pushState(null, '', '/test')`. The address bar now says `/test`, but the box
  still shows `/`, and the page doesn't change. `pushState` rings no bell (Lesson 5).
- Now run `window.dispatchEvent(new PopStateEvent('popstate'))`. That rings the bell, and the box changes to `/test`.
  The old `App` heard the bell too, so the site switches to its 404 page.
- Press the browser's **Back** button. The box shows `/` again, and the home page is back. The browser rings
  `popstate` by itself on Back (Lesson 6).
- Click **Blog** in the site's top menu. The Blog page opens and the address becomes `/blogs`, but **the box still
  shows `/`**. That's expected for now: the old menu calls `pushState` without ringing the bell. Homework C2 replaces
  it with your `Link`.
- `npm run typecheck` shows no errors.

<details>
<summary>💡 Solution</summary>

`src/router.tsx` so far:

```tsx
import { useEffect, useState } from 'react';

export function usePath(): string {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  return path;
}
```

In `App.tsx`, the new import (below the `'./data/content'` import):

```tsx
import { usePath } from './router';
```

And `RouterTest`:

```tsx
function RouterTest() {
  const path = usePath();
  return (
    <div className="fixed bottom-2 right-2 z-50 flex gap-2 border border-line bg-surface px-2 py-1 font-mono text-xs">
      {path}
    </div>
  );
}
```

- `useState(window.location.pathname)` starts the state with the address as it is right now.
- `update` reads the address again and puts it into the state. It only runs when the `popstate` bell rings, so
  calling `setPath` there is allowed.
- The cleanup removes the same `update`, so a component that goes away leaves no listener behind.

</details>

### Task 3 · `navigate(to)`

🧰 **Uses:** `history.pushState` and `window.scrollTo(0, 0)` (Lesson 5, with "Scrolling to the top");
`dispatchEvent` with `new PopStateEvent('popstate')` (Lesson 6); the parameter type `to: string` and the return type
`: void` (Lesson 0, Part B); `onClick={() => navigate('/about')}` (Lesson 0, "Handing over a function vs calling it").

**Write it.** In `router.tsx`, below `usePath`, write and export a function named `navigate`. It has one parameter,
`to`, of type `string`: the address to go to, like `'/about'`. Its return type is `void`. Its body is three calls, in
this order:

1. Call `window.history.pushState` with three arguments: `null`, `''` and `to`. This changes the address bar to `to`
   without loading anything (Lesson 5).
2. Call `window.dispatchEvent` with `new PopStateEvent('popstate')`. This rings the bell, so every `usePath` hears
   about the new address. It's the second line you ran in the console in Task 2.
3. Call `window.scrollTo` with `0` and `0`, so the new page starts at the top (Lesson 5, "Scrolling to the top").

This is Build-along 2's `increment`: change the value, then ring the bell.

**Use it.** In `App.tsx`:

1. Change the router import to `import { navigate, usePath } from './router';`
2. In `RouterTest`'s `<div>`, after `{path}`, add this button:

   ```tsx
   <button className="underline" onClick={() => navigate('/about')}>navigate</button>
   ```

   The arrow function makes the click call `navigate` later. `onClick={navigate('/about')}` would call it straight
   away, while the box is being drawn (Lesson 0).

✅ **Check:**

- The box shows `/` and an underlined **navigate**.
- Scroll halfway down the home page. Then do the reload test: run `window.stillHere = true`, click **navigate**, and
  run `window.stillHere`. You should see all of this:
  - the address bar and the box both show `/about`;
  - the About page is showing, from its top;
  - `window.stillHere` is `true`, so nothing reloaded.
- Press **Back**: the box shows `/`, and the home page is back.
- `npm run typecheck` shows no errors.

The old `App` is still the one that picks the page: it switched to About because it heard your bell. In Homework C2,
`App` uses your `usePath` instead.

<details>
<summary>💡 Solution</summary>

Below `usePath` in `router.tsx`:

```tsx
export function navigate(to: string): void {
  window.history.pushState(null, '', to);
  // pushState doesn't announce anything, so ring the bell ourselves.
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}
```

In `App.tsx`:

```tsx
import { navigate, usePath } from './router';
```

```tsx
function RouterTest() {
  const path = usePath();
  return (
    <div className="fixed bottom-2 right-2 z-50 flex gap-2 border border-line bg-surface px-2 py-1 font-mono text-xs">
      {path}
      <button className="underline" onClick={() => navigate('/about')}>navigate</button>
    </div>
  );
}
```

</details>

### Task 4 · `<Link>`

`Link` is a component that works like a normal link, `<a href>`, except that a plain click switches pages with
`navigate`, with no reload. You'll build it in four small steps. After each step, you try the **go** link in the test
box. This is what a click on it does after each step:

| After step | A plain click on **go** | Ctrl+click on **go** |
| --- | --- | --- |
| 4.1 · A plain link | opens `/about`, but **reloads** the whole site ❌ | opens `/about` in a new tab ✓ |
| 4.2 · Switch pages without reloading | opens `/about` with no reload ✓ | switches *this* tab, no new tab ❌ |
| 4.3 · Leave the other clicks to the browser | opens `/about` with no reload ✓ | opens `/about` in a new tab ✓ |
| 4.4 · An extra `onClick` | runs the extra code, then opens `/about` with no reload ✓ | runs the extra code, then opens a new tab ✓ |

On a Mac, Ctrl+click is Cmd+click.

#### Step 4.1 · A plain link

🧰 **Uses:** `import type` (Lesson 1); an `interface` with an optional `?` field, `ReactNode`, and typed,
destructured props (Lesson 0, Part B, the `Box` example).

**Write it.** In `router.tsx`:

1. Under the first import line, add a second import, for types: `import type { ReactNode } from 'react';`. Plain
   `import` is for things your code runs, like `useState`. `import type` is for types, which only TypeScript reads
   (Lesson 1).
2. Below `navigate`, write an interface named `LinkProps` with three fields:
   - `to`: a `string`, the address the link goes to;
   - `className`: an **optional** `string`, the Tailwind classes for the link;
   - `children`: a `ReactNode`, whatever is written between `<Link>` and `</Link>`.

   Don't export it: only `Link` uses it.
3. Below the interface, write and export a function component named `Link`. Its one parameter is the props object:
   destructure `to`, `className` and `children` from it, and give it the type `LinkProps`, the same way `Box` does in
   Lesson 0.
4. `Link` returns an `<a>` element:
   - its `href` is `{to}`;
   - its `className` is `{className}`;
   - between `<a>` and `</a>` goes `{children}`.

`href={to}`, in curly braces, sets `href` to the *value* of the variable `to`, like `/about`. `href="to"`, in quotes,
would set it to the word "to". When nobody passes a `className`, it's `undefined`, and React leaves the class
attribute off the `<a>`.

**Try it.** In `App.tsx`, change the router import to `import { Link, navigate, usePath } from './router';`. In
`RouterTest`'s `<div>`, after the button, add:

```tsx
<Link to="/about" className="underline">go</Link>
```

✅ **Check.** It's still a normal link, so a reload is expected:

- The box shows `/`, **navigate**, and an underlined **go**. The underline means your `className` reached the `<a>`.
- Do the reload test with a plain click on **go**. The About page appears, but `window.stillHere` is `undefined`: the
  browser **reloaded** the whole site, as it does for any normal link. Step 4.2 fixes that.
- Go back to the home page and Ctrl+click **go**. `/about` opens in a new tab, and this tab stays on the home page.
- `npm run typecheck` shows no errors.

<details>
<summary>💡 Solution</summary>

The top of `router.tsx`:

```tsx
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
```

Below `navigate`:

```tsx
interface LinkProps {
  to: string;
  className?: string;
  children: ReactNode;
}

export function Link({ to, className, children }: LinkProps) {
  return (
    <a href={to} className={className}>
      {children}
    </a>
  );
}
```

In `App.tsx`, the import becomes `import { Link, navigate, usePath } from './router';`, and `RouterTest`'s `<div>`
holds:

```tsx
      {path}
      <button className="underline" onClick={() => navigate('/about')}>navigate</button>
      <Link to="/about" className="underline">go</Link>
```

</details>

#### Step 4.2 · Switch pages without reloading

🧰 **Uses:** the event object `e`, its type `MouseEvent<HTMLAnchorElement>`, and `e.preventDefault()` (Lesson 8,
"The example, line by line"); an arrow function in a constant (Lesson 0, Part A); `onClick={handleClick}` with no
`()` (Lesson 0, "Handing over a function vs calling it").

**Write it.** In `router.tsx`:

1. Add `MouseEvent` to the type import, so it reads `import type { MouseEvent, ReactNode } from 'react';`.
2. Inside `Link`, above its `return`, make a constant named `handleClick`: an arrow function with one parameter, `e`,
   of type `MouseEvent<HTMLAnchorElement>`. Its body is two calls, in this order:
   - call `e.preventDefault()`, so the browser doesn't load the `href` page;
   - call `navigate(to)`, which changes the address and rings the bell instead.
3. On the `<a>`, add `onClick={handleClick}`. Don't put `()` after `handleClick`: React calls it for you, on every
   click.

If you skip step 1, `npm run typecheck` says `Type 'MouseEvent' is not generic.` (Lesson 8 explains why.)

✅ **Check:**

- Do the reload test with a plain click on **go**. The box and the address bar show `/about`, the About page shows,
  and `window.stillHere` is `true`. No reload!
- Go back to the home page and Ctrl+click **go**. **No new tab opens.** This tab switches to `/about` instead. That's
  the bug step 4.3 fixes: `handleClick` runs on *every* click, Ctrl+click too, and its `preventDefault()` cancelled
  the new tab.
- `npm run typecheck` shows no errors.

<details>
<summary>💡 Solution</summary>

```tsx
import type { MouseEvent, ReactNode } from 'react';
```

```tsx
export function Link({ to, className, children }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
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

</details>

#### Step 4.3 · Leave the other clicks to the browser

🧰 **Uses:** `e.button`, `e.ctrlKey`, `e.metaKey`, `e.shiftKey` and `e.altKey` (Lesson 8); `!==`, `||`, and leaving
early with `return;` (Lesson 0, Part A).

**Write it.** In `handleClick`, add one new line **above** `e.preventDefault()`. It's an `if`. Its condition is
these five checks, joined with `||`, and its action is `return;`:

- `e.button !== 0`: a mouse button other than the left one;
- `e.ctrlKey`: Ctrl is held;
- `e.metaKey`: Cmd is held (on a Mac);
- `e.shiftKey`: Shift is held;
- `e.altKey`: Alt is held.

So if *any* of them is true, `handleClick` stops right there. `preventDefault()` never runs, and the browser does
its normal thing, like opening a new tab. It's the same line as in Lesson 8's `LoggingLink`.

✅ **Check:**

- Ctrl+click **go** on the home page. `/about` opens in a new tab again, and this tab stays on the home page.
- A plain click on **go** still opens `/about` with no reload (the reload test gives `true`).
- `npm run typecheck` shows no errors.

<details>
<summary>💡 Solution</summary>

```tsx
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
```

Read the `if` line out loud: "if it's not the left button, or Ctrl, Cmd, Shift or Alt is held, leave now".

</details>

#### Step 4.4 · An extra `onClick`, for whoever uses the link

🧰 **Uses:** an optional field and the function type `() => void` (Lesson 0, Part B); `onClick?.()` (Lesson 0,
Part A; Build-along 2, Stage 4, `IncrementButton`).

The code that *uses* a `Link` sometimes needs to run something of its own when it's clicked. In split-plan step E2,
the phone menu passes a function that closes the menu. So `Link` gets one more prop, and it's optional.

**Write it.** In `router.tsx`:

1. In `LinkProps`, add a fourth field: `onClick`, **optional**, of type `() => void` (a function that takes nothing
   and gives back nothing).
2. In `Link`'s parameter, add `onClick` to the names you destructure: `{ to, className, children, onClick }`.
3. Make `onClick?.()` the **first** line of `handleClick`, above the `if`. The `?.` calls it only if one was passed
   (Lesson 0). It goes above the `if` because the `if`'s `return;` would skip it on a Ctrl+click, and the extra code
   must run on every click.

⚠️ **Now two different things are called `onClick`.** Don't mix them up:

- **The prop `onClick`** is the function someone hands to your `Link`, as in `<Link to="/" onClick={closeMenu}>`.
  Inside `Link` it's the variable `onClick`, and you call it with `onClick?.()`.
- **The `onClick` attribute on the `<a>`** tells React what to run when the `<a>` is clicked. It stays
  `onClick={handleClick}`. If you change it to `onClick={onClick}`, `handleClick` never runs, and every click reloads
  the page again.

This is the same split as the `IncrementButton` that Build-along 2, Stage 4 adds to `counter.tsx`:

```tsx
export function IncrementButton({ by, children, onClick }: IncrementButtonProps) {
  const handleClick = () => {
    onClick?.(); // the PROP: run the extra function, if one was passed
    increment(by);
  };
  return <button onClick={handleClick}>{children}</button>; // the ATTRIBUTE: React runs handleClick
}
```

**Try it.** In `RouterTest`, give the link an `onClick` too:

```tsx
<Link to="/about" className="underline" onClick={() => console.log('extra click code ran')}>
  go
</Link>
```

✅ **Check:**

- A plain click on **go**: the console shows `extra click code ran`, and the page switches to `/about` with no reload.
- Back on the home page, Ctrl+click **go**: the console shows `extra click code ran` again, and `/about` opens in a
  new tab.
- `npm run typecheck` shows no errors.

<details>
<summary>💡 Solution</summary>

```tsx
interface LinkProps {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

export function Link({ to, className, children, onClick }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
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

And in `RouterTest`:

```tsx
      <Link to="/about" className="underline" onClick={() => console.log('extra click code ran')}>
        go
      </Link>
```

</details>

### Task 5 · Clean up

🧰 **Uses:** nothing new.

In `App.tsx`:

1. Delete the whole `RouterTest` function at the end of the file.
2. Delete the `<RouterTest />` line above the footer comment.
3. Delete the line `import { Link, navigate, usePath } from './router';`. Nothing in `App.tsx` uses them yet.
   Homework C2 adds the import back.

`router.tsx` stays as it is.

<details>
<summary>💡 Solution</summary>

After the clean-up, `App.tsx` is exactly as it was before Task 1, and this is the whole of `src/router.tsx`:

```tsx
import { useEffect, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';

export function usePath(): string {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  return path;
}

export function navigate(to: string): void {
  window.history.pushState(null, '', to);
  // pushState doesn't announce anything, so ring the bell ourselves.
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

interface LinkProps {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

export function Link({ to, className, children, onClick }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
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

</details>

### ✅ Done when

- `router.tsx` exports exactly three things: `usePath`, `navigate` and `Link`.
- Every ✅ Check above passed.
- `App.tsx` is back to how it was before Task 1: `git diff src/App.tsx` prints nothing. (If it shows a leftover empty
  line, delete that line too.)
- `npm run typecheck` shows no errors.

🔍 Then compare your `router.tsx` with the box at the end of **C1** in split-plan.md.

---

## Lesson 9: Turning an address into a page

🎯 **You need this for:** C2 · `src/App.tsx`

### 📖 The idea

`usePath()` gives you the address as one piece of text, like `'/blog/my-post'`. To pick a page, you need its two
parts: the **section** (`'blog'`) and the **id** (`'my-post'`). It takes three small tools.

**1. `.split('/')` cuts text into a list.** It cuts at every `/`, and gives back the pieces in a list:

```js
'/blog/my-post'.split('/')   // ['', 'blog', 'my-post']
'/'.split('/')               // ['', '']
```

Because the path *starts* with `/`, there's nothing before the first cut, so the first piece is an empty text `''`.

**2. `.filter(test)` keeps only some items.** It calls your test with each item, and makes a new list with only the
items where the test said yes (anything truthy):

```js
[3, 8, 1, 10].filter((n) => n > 2)                         // [3, 8, 10]
['', 'blog', 'my-post'].filter((piece) => piece !== '')    // ['blog', 'my-post']
['', 'blog', 'my-post'].filter(Boolean)                    // ['blog', 'my-post']   (the same, shorter)
```

`Boolean` is a built-in function that answers "is this truthy?" (Lesson 0). Handing it to `filter` (without `()`)
means "keep only the truthy pieces", and since `''` is falsy, the empty pieces are thrown away.

**3. List destructuring gives the parts names** (Lesson 0). The first piece goes into the first name, the second into
the second. Missing pieces become `undefined`:

| The list | `section` | `id` |
| --- | --- | --- |
| `['blog', 'my-post']` | `'blog'` | `'my-post'` |
| `['about']` | `'about'` | `undefined` |
| `[]` (the home page, `/`) | `undefined` | `undefined` |

All three in one line:

```js
const [section, id] = path.split('/').filter(Boolean);
```

![From '/blog/my-post' to section and id, step by step](img/lessons/L9-split.jpg)

**Don't store what you can work out.** The old `App.tsx` kept three pieces of state (`activePage`,
`selectedProject`, `selectedBlogPost`) *and* the address. It needed a whole function, `syncStateFromUrl`, to keep them
agreeing with each other, and every bug in that area came from them not agreeing.

The new way: the **address is the only truth**. Every time `App` draws, it *works out* the page from the address. A
worked-out value can never be out of date, because it's worked out again on every render. This is called **derived
state**. (Build-along 3, Stage 2, shows what goes wrong when you store a copy instead.)

### 🧪 Example: a shop

There are two common ways to write "pick one answer from several cases". Both give the same results.

**Way 1: a function with early `return`s** (Lesson 0). Each `return` ends the function, so the first case that
matches wins:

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

**Way 2: a `let` and an `if / else if` chain.** Start the variable with the "nothing matched" answer, then overwrite it
in the first case that matches. `else if` means "only check this when the cases above it didn't match":

```ts
const [section, id] = path.split('/').filter(Boolean);

let page = 'not found';
if (!section) page = 'the front page';
else if (section === 'shop' && !id) page = 'the list of all products';
else if (section === 'shop') page = `product ${id}`;
```

Way 2 is what `App` uses in Homework C2, because `App` is a component: it can't `return` early with a page name,
since its `return` has to give back the whole JSX at the end.

🔎 **Line by line** (the same for both ways):

- `!section`: there is no section, so the address is just `/`.
- `section === 'shop' && !id`: the section is `shop` *and* there's no id, so it's exactly `/shop`.
- `section === 'shop'`: the section is `shop`. We only get here when the case above didn't match, so there *is* an id,
  like `/shop/42`.
- Anything else (`/about`, `/shop-old`, `/x/y/z`) matches nothing, so it's "not found".

**The order matters:** the most specific checks come first. If `section === 'shop'` came before
`section === 'shop' && !id`, then `/shop` would match it and say `product undefined`.

### 🔬 Try it

In the console:

```js
'/blog/my-post'.split('/')                   // ['', 'blog', 'my-post']
'/blog/my-post'.split('/').filter(Boolean)   // ['blog', 'my-post']
'/'.split('/').filter(Boolean)               // []
const [section, id] = '/shop/shoes'.split('/').filter(Boolean);
section   // 'shop'
id        // 'shoes'
```

Paste the `describe` function too, and try your own paths, like `describe('/shop/')` (it gives
`'the list of all products'`: the empty piece after the last `/` is thrown away too).

### ⚠️ Common mistakes

- **Forgetting `filter(Boolean)`.** Then `section` is always `''` (the empty first piece), and every address looks like
  the front page.
- **Checking the general case before the specific one** (see "The order matters").
- **Keeping the old state *and* adding the new path.** Now there are two truths again. Delete the old state.

---

## 🔧 Build-along 3: Working out what to show

🎯 **After this you can:** write a component that decides what to show from a value it reads, instead of keeping a
second copy of that decision in state; build a menu from a list; and put it all on top of your router. That's exactly
what `App` will do in Homework C2.
📋 **You need:** Build-along 2 (you'll reuse `counter.tsx`), Homework C1 (Stage 4 uses your `router.tsx`), and
Lesson 9.

### Stage 1 · Pick what to show from the count

📁 Create `src/playground/Screen.tsx`:

```tsx
import { useCount } from './counter';

// Shows a different message for different counts. Nothing is stored: it's worked out on every render.
export function Screen() {
  const count = useCount();

  if (count === 0) return <p>Press +1 to start</p>;
  if (count < 10) return <p>Keep going: {10 - count} to go</p>;
  return <p>You won!</p>;
}
```

🔎 **Line by line.**

- `const count = useCount();` reads the shared count (Build-along 2). When the count changes, `Screen` renders again.
- The `if`s pick a message from the count, Lesson 9's "Way 1". Here a component *can* return early, because each
  `return` gives back a whole piece of JSX.
- `{10 - count}` works out how many are left.

🧩 In `Playground.tsx`, import `Screen` (from `./Screen`) and `IncrementButton` (from `./counter`), and show:

```tsx
<Screen />
<IncrementButton by={1}>+1</IncrementButton>
<IncrementButton by={5}>+5</IncrementButton>
```

▶ **What you see.**

- On load: `Press +1 to start`.
- Click **+1**: `Keep going: 9 to go`.
- Click **+5**: `Keep going: 4 to go`.
- Click **+5** again: `You won!`.

🔎 **What just happened.** `Screen` never stores which message it's showing. Every time the count changes, React
runs `Screen` again, and the `if`s pick the message from the count. The first `if` that matches wins, so the order
matters.

This is `App` in Homework C2: `usePath()` instead of `useCount()`, and whole pages instead of messages.

### Stage 2 · Two copies of the truth, and how they drift apart

📁 Create `src/playground/Medal.tsx`:

```tsx
import { useState } from 'react';
import { IncrementButton, useCount } from './counter';

export function medalFor(count: number): string {
  if (count >= 10) return 'gold';
  if (count >= 5) return 'silver';
  return 'none';
}

// ✓ Worked out from the count on every render.
export function MedalWorkedOut() {
  const count = useCount();
  return <p>worked out: {medalFor(count)}</p>;
}

// ✗ Keeps its own copy in state, and only updates it when its own button is clicked.
export function MedalStored() {
  const count = useCount();
  const [medal, setMedal] = useState('none');
  return (
    <div>
      <p>stored: {medal}</p>
      <IncrementButton by={1} onClick={() => setMedal(medalFor(count + 1))}>
        +1 (also updates the stored medal)
      </IncrementButton>
    </div>
  );
}
```

🔎 **Line by line.**

- `medalFor(count)` is a plain function that works out a medal from a count.
- `MedalWorkedOut` calls `medalFor(count)` on every render. It stores nothing.
- `MedalStored` keeps the medal in its own state, `medal`, and only changes it when *its own* button is clicked (with
  the button's extra `onClick`, Build-along 2, Stage 4). It works out `count + 1` because the count hasn't changed yet
  when the extra `onClick` runs: it runs *before* `increment`.

🧩 In `Playground.tsx`, import `MedalWorkedOut` and `MedalStored` (from `./Medal`), and show:

```tsx
<MedalWorkedOut />
<MedalStored />
<IncrementButton by={5}>+5</IncrementButton>
```

▶ **What you see.** Click **+1 (also updates the stored medal)** once, then **+5** twice. The count is now 11. The
screen says `worked out: gold`, but `stored: none`.

🔎 **What just happened.** The stored copy only changes when someone remembers to update it. The **+5** button doesn't
know `MedalStored` exists, so the stored medal went out of date. The worked-out medal can't go out of date, because
it's calculated again from the one real value every time.

That's why Homework C2 deletes `activePage`, `selectedProject` and `selectedBlogPost` from state. The old `App` kept
them as copies of the address and had to update them by hand (`syncStateFromUrl`, `switchPage` and friends).

### Stage 3 · A list from an array: `.map` and `key`

Menus are lists, and in React you build a list from an array with `.map`. `.map` turns every item of the array into a
piece of JSX (Lesson 2 used it to turn movies into titles), and React draws them all.

📁 Create `src/playground/LinkList.tsx`:

```tsx
const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
];

// Shows every link, and marks the one whose address is `current`.
export function LinkList({ current }: { current: string }) {
  return (
    <ul>
      {LINKS.map((link) => (
        <li key={link.to} className={`py-1 ${link.to === current ? 'font-bold underline' : ''}`}>
          {link.label} → {link.to}
        </li>
      ))}
    </ul>
  );
}
```

🔎 **Line by line.**

- `LINKS` is a list of objects (Lesson 0), written outside the component because it never changes.
- `{ current }: { current: string }` is the props, typed right there instead of with a separate interface.
- `LINKS.map((link) => ( ... ))` runs the arrow function once per item, with that item as `link`, and React shows
  every `<li>` it gives back. The `( )` after `=>` lets the JSX span several lines (Lesson 0).
- `key={link.to}` gives each `<li>` a label that's different for every item (below).
- `{link.label} → {link.to}` shows the item's two fields.

🧩 Show `<LinkList current="/about" />` in the playground (import it from `./LinkList`).

▶ **What you see.** Three lines, `Home → /`, `Blog → /blog` and `About → /about`, and only **About** is bold and
underlined. Change `current` to `"/blog"`, and Blog becomes the marked one.

🔎 **What just happened.**

- **`key`** is a label that's different for every item. React uses it to tell the items apart when the list changes.
  Use something unique that never changes, like the address. Remove `key={link.to}`, and the console prints a red
  warning: `Each child in a list should have a unique "key" prop.`
- **The `className` is a template string** (Lesson 0). It always has `py-1`, then the `${ }` part adds
  `font-bold underline` only for the current link, and nothing (`''`) for the others. Homework C2's menus use exactly
  this to mark the page you're on.

### Stage 4 · The whole shape: a mini site on top of your router

This stage puts Stages 1 and 3 together with your real router from Homework C1. It's Homework C2 in miniature: read
the address, split it, work out the page, and build a menu of `Link`s that marks the current section.

📁 Create `src/playground/MiniShop.tsx`:

```tsx
import { Link, usePath } from '../router';

const SHOP_LINKS = [
  { label: 'Front page', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Hats', to: '/shop/hats' },
  { label: 'Nowhere', to: '/nowhere' },
];

// A tiny site on top of your router: it works out what to show from the address, on every render.
export function MiniShop() {
  // 1. The one real value: the address.
  const path = usePath();

  // 2. Split it into its parts (Lesson 9).
  const [section, id] = path.split('/').filter(Boolean);

  // 3. Work out the page from the parts. Nothing is stored.
  let page = 'not found';
  if (!section) page = 'the front page';
  else if (section === 'shop' && !id) page = 'the list of all products';
  else if (section === 'shop') page = `product ${id}`;

  return (
    <div className="space-y-2 border p-3">
      {/* 4. The menu: one Link per item, and the current section is marked */}
      <nav className="flex gap-4">
        {SHOP_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={link.to === '/' + (section ?? '') ? 'font-bold underline' : ''}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <p>address: {path}</p>
      <p>section: {String(section)}, id: {String(id)}</p>
      <p>showing: {page}</p>
    </div>
  );
}
```

🔎 **Line by line.**

- `import { Link, usePath } from '../router';` gets two of your C1 exports. `../` goes up from `src/playground/` to
  `src/`, where `router.tsx` is.
- `usePath()` gives the address, and the component renders again whenever it changes (Homework C1).
- The split line and the `let page` chain are Lesson 9, exactly.
- `SHOP_LINKS.map(...)` builds one `<Link>` per item (Stage 3), with `key` and `to` both set to the item's address.
- `link.to === '/' + (section ?? '')` is the "is this the current section?" check:
  - `section ?? ''` is the section, or `''` when there is none (Lesson 0, `??`);
  - `'/' + ...` turns it back into an address: `'/shop'`, or just `'/'` on the front page;
  - comparing that with the link's `to` marks **Shop** on `/shop` *and* on `/shop/hats`, because both have the section
    `shop`.
- `String(section)` turns `undefined` into the text `undefined`, so you can see it on the screen.

🧩 In `Playground.tsx`, add `import { MiniShop } from './MiniShop';`, and show `<MiniShop />`.

▶ **What you see.** First:

```text
Front page   Shop   Hats   Nowhere
address: /playground.html
section: playground.html, id: undefined
showing: not found
```

That's right: the address is `/playground.html`, which this mini shop doesn't know. Now click the links, one at a time:

| Click | address | section, id | showing | marked in the menu |
| --- | --- | --- | --- | --- |
| **Front page** | `/` | `undefined`, `undefined` | the front page | Front page |
| **Shop** | `/shop` | `shop`, `undefined` | the list of all products | Shop |
| **Hats** | `/shop/hats` | `shop`, `hats` | product hats | **Shop** (same section) |
| **Nowhere** | `/nowhere` | `nowhere`, `undefined` | not found | Nowhere |

Then press the browser's **Back** button: it goes back to `/shop/hats`, and everything follows. None of these clicks
reloads the page (try the reload test from Homework C1 if you like).

⚠️ **Don't refresh the page while you're on one of these addresses.** A refresh asks the dev server for `/shop`, which
answers with your *site's* `index.html` (Lesson 4), not the playground. To come back, open
`http://localhost:5173/playground.html` again.

🔎 **What just happened.** Follow one click on **Hats**:

1. Your `Link` called `navigate('/shop/hats')`, which changed the address and rang the `popstate` bell.
2. `usePath`'s listener heard it, and `MiniShop` rendered again.
3. This render, `usePath()` gave `'/shop/hats'`. The split gave `section = 'shop'` and `id = 'hats'`.
4. The chain worked out `page = 'product hats'`, and the menu check marked **Shop**.

Nothing was stored anywhere except the address itself. That's the whole of Homework C2: `App` does the same, with
real pages instead of the `showing:` line.

### 📌 Cheat sheet

```tsx
function Picker() {
  const path = usePath(); // the ONE real value
  const [section, id] = path.split('/').filter(Boolean); // worked out on every render, never stored

  let page = 'notfound'; // the "nothing matched" answer
  if (!section) page = 'home';
  else if (section === 'things' && !id) page = 'list';
  // ...more cases, most specific first

  return (
    <div>
      {ITEMS.map((item) => (
        <Link key={item.to} to={item.to} className={item.to === '/' + (section ?? '') ? 'active' : ''}>
          {item.label}
        </Link>
      ))}
      {page === 'home' ? <Home /> : page === 'list' ? <List /> : <NotFound />}
    </div>
  );
}
```

### 🏋 Practice

**Easy · fix it.** With this version, the medal never says `gold`, even at 50. Fix it.

```tsx
export function medalFor(count: number): string {
  if (count >= 5) return 'silver';
  if (count >= 10) return 'gold';
  return 'none';
}
```

<details>
<summary>Answer</summary>

Every count of 10 or more is also 5 or more, so the first `if` already returns `'silver'`. The `'gold'` line is never
reached. Put the most specific check first: `>= 10` before `>= 5`.

</details>

**Medium · add to it.** Add a `'platinum'` medal at 20. Under the medal in `MedalWorkedOut`, show a line like
`next medal in 5`, or `all medals won` after 20. Work both out from the count; don't store them.

<details>
<summary>Answer</summary>

```tsx
export function medalFor(count: number): string {
  if (count >= 20) return 'platinum';
  if (count >= 10) return 'gold';
  if (count >= 5) return 'silver';
  return 'none';
}

// How many more points until the next medal, or null when there's none left.
function nextMedalIn(count: number): number | null {
  for (const goal of [5, 10, 20]) {
    if (count < goal) return goal - count;
  }
  return null;
}

export function MedalWorkedOut() {
  const count = useCount();
  const left = nextMedalIn(count);
  return (
    <div>
      <p>worked out: {medalFor(count)}</p>
      <p>{left === null ? 'all medals won' : `next medal in ${left}`}</p>
    </div>
  );
}
```

`for (const goal of [5, 10, 20]) { ... }` is a **loop**: it runs the code inside `{ }` once for each item of the list,
with that item in `goal`. The `return` inside ends the whole function at the first goal that's still ahead. If the
loop finishes without returning, every goal is reached, so the function gives back `null`.

</details>

**Hard · debug it.** For this one you need the `reset()` function from Build-along 2's medium challenge. Click **+5**
twice and the scoreboard says `You won!`. Then click **reset**: the count goes back to 0, but it still says
`You won!`. Fix it *without* adding any code that listens for resets.

```tsx
import { useState } from 'react';
import { IncrementButton, reset, useCount } from './counter';

export function Scoreboard() {
  const count = useCount();
  const [stage, setStage] = useState('start');
  const play = () => setStage(count + 5 >= 10 ? 'won' : 'playing');

  return (
    <div>
      <p>
        count {count}: {stage === 'won' ? 'You won!' : stage === 'playing' ? 'Keep going' : 'Press +5'}
      </p>
      <IncrementButton by={5} onClick={play}>+5</IncrementButton>
      <button onClick={reset}>reset</button>
    </div>
  );
}
```

<details>
<summary>Answer</summary>

`stage` is a second copy of the truth, updated only by this component's own **+5**. `reset` changes the count, but
nobody updates `stage`. Delete the `stage` state and `play`, and work the stage out from the count on every render
instead: `const stage = count >= 10 ? 'won' : count > 0 ? 'playing' : 'start';`. The **+5** button no longer needs
an `onClick`.

</details>

---

## 📝 Homework C2: App uses the router

**Goal:** `App.tsx` stops *storing* which page is open. On every render it reads the address with `usePath()` and
*works out* the page from it. Every button and link that changes the page just goes to an address, with your `<Link>`
or with `navigate`. Afterwards, every page has a real address: you can refresh it, bookmark it, share it, and Back and
Forward work.

📁 **Files:** [src/App.tsx](../src/App.tsx), and one line in
[src/components/BlogDetailView.tsx](../src/components/BlogDetailView.tsx)
📚 **You'll need:** Homework C1 finished (this homework uses your `router.tsx`), Lesson 9, and 🔧 Build-along 3,
especially **Stage 4 (MiniShop)**: this homework is MiniShop again, inside `App`.

### What changes, and why

**Today**, `App.tsx` decides which page to show with three pieces of **state**:

| State | What it holds | For example |
| --- | --- | --- |
| `activePage` | which page is open | `'blog'` |
| `selectedProject` | the open project, or `null` when none is open | the Hyperion project |
| `selectedBlogPost` | the open blog post, or `null` | the "Zero-Allocation State Machines" post |

Three helper functions change that state: `switchPage(page)`, `openProjectPage(project)` and
`openBlogPostPage(post)`. They're called from **19 places**: the menus, the cards, the buttons and the footer. Each
helper also changes the address with `pushState`. And a big effect, `syncStateFromUrl`, does the opposite: on load,
and on Back and Forward, it reads the address and sets the three states to match. So the same fact ("which page is
open") is kept in **two** places, the state and the address, and lots of code exists only to keep them agreeing
(Build-along 3, Stage 2, showed how that goes wrong).

**After C2:**

1. The **address is the only truth**. `App` reads it with `usePath()` and works out `activePage`, `selectedProject` and
   `selectedBlogPost` on every render (Lesson 9). The three `useState`s, the effect and the three helpers are deleted.
2. Every one of the 19 places just **goes to an address**, with `<Link to="...">` or `navigate('...')`. `usePath`
   hears it, `App` renders again, and works out the new page.
3. The addresses get simpler:

| Page | Old address | New address |
| --- | --- | --- |
| Home | `/` | `/` |
| Portfolio (all projects) | `/portfolio` | `/projects` |
| One project | `/portfolio?project_id=hyperion-raft-mesh` | `/projects/hyperion-raft-mesh` |
| Blog (all posts) | `/blogs` | `/blog` |
| One post | `/blogs?blog_id=zero-allocation-state-machines` | `/blog/zero-allocation-state-machines` |
| About | `/about` | `/about` |
| 404 | `/404` | any address that isn't one of the above |

**It's MiniShop again.** Each part of Build-along 3, Stage 4 has a twin in this homework:

| MiniShop (Build-along 3, Stage 4) | `App.tsx` after C2 |
| --- | --- |
| `SHOP_LINKS`, the list of menu items | `NAV_ITEMS` (Task 1) |
| `usePath()`, then `split('/').filter(Boolean)` | the same (Task 2) |
| `let page = 'not found'` and its `else if` chain | `let activePage: ActivePage = 'notfound'` and its chain, plus `selectedProject` and `selectedBlogPost` (Task 2) |
| the `showing: {page}` line | `App`'s JSX that shows a page (already there; you don't change it, see below) |
| the menu: `SHOP_LINKS.map` of `<Link>`s, marking the current section | the desktop menu and the phone menu (Task 4) |

**How `App`'s JSX picks the page.** This part of `App.tsx` is already there, and you **don't change it**. It's a chain
of `? :` (Lesson 0) that checks the three values in this order, and shows the first page that matches:

```tsx
{selectedProject ? (
  <ProjectDetailView project={selectedProject} ... />   // 1. a project is open
) : selectedBlogPost ? (
  <BlogDetailView post={selectedBlogPost} ... />        // 2. a blog post is open
) : activePage === 'notfound' ? (
  <Pagenotfound ... />                                  // 3. the 404 page
) : activePage === 'portfolio' ? (
  ...the Portfolio page...                              // 4.
) : activePage === 'blog' ? (
  ...the Blog page...                                   // 5.
) : activePage === 'about' ? (
  ...the About page...                                  // 6.
) : (
  ...the Home page...                                   // 7. anything else
)}
```

So your only job in Task 2 is to give those three values the right contents for each address. This table shows what
they must be (it's the picture below, as text):

| Address | `section` | `id` | `selectedProject` | `selectedBlogPost` | `activePage` | The chain shows |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | `undefined` | `undefined` | `undefined` | `undefined` | `'home'` | Home |
| `/projects` | `'projects'` | `undefined` | `undefined` | `undefined` | `'portfolio'` | Portfolio |
| `/projects/hyperion-raft-mesh` | `'projects'` | `'hyperion-raft-mesh'` | **the project** | `undefined` | `'notfound'` | the project (checked first) |
| `/projects/nope` | `'projects'` | `'nope'` | `undefined` (no such id) | `undefined` | `'notfound'` | 404 |
| `/blog` | `'blog'` | `undefined` | `undefined` | `undefined` | `'blog'` | Blog |
| `/blog/zero-allocation-state-machines` | `'blog'` | `'zero-…'` | `undefined` | **the post** | `'notfound'` | the post |
| `/blog/nope` | `'blog'` | `'nope'` | `undefined` | `undefined` (no such id) | `'notfound'` | 404 |
| `/about` | `'about'` | `undefined` | `undefined` | `undefined` | `'about'` | About |
| `/whatever` | `'whatever'` | `undefined` | `undefined` | `undefined` | `'notfound'` | 404 |

Look at the project row: `activePage` is `'notfound'` there, and that's fine. The chain checks `selectedProject`
*first*, so the project page wins. `'notfound'` only shows when nothing above it matched, like for `/projects/nope`.

![For each address: section, id, selectedProject, selectedBlogPost, activePage, and which page shows](img/lessons/HW-app-flow.jpg)

### Before you start

**Finding each place.** Every place to change has a 🔍 **Find** line: press **Ctrl+F** in `App.tsx` and search for
that text. The line number next to it is where it was in your file *before you started C2*. Every edit moves the lines
below it, so trust the search text, not the number.

**Reading the snippets.** Each place shows a **Before** snippet: what you'll find in your file. To keep them readable,
the snippets leave out the indentation, and long `className="..."` values are shortened to `"…"`. Keep your real
`className`s exactly as they are, unless a step says otherwise.

**If you already started:** you've done part of Tasks 1 and 2. Your `NAV_ITEMS` uses the field name `href` and the
address `/portfolio`. Task 1 asks for `to` and `/projects`, so change those. Your three `useState`s are already deleted,
so in Task 2 you can go straight to step 2. The router import at the very top of the file is fine where it is.

### Task 1 · Import the router, and the menu list

🧰 **Uses:** `import` (Lesson 1); objects and lists (Lesson 0, Part A).

**Write it.**

1. 🔍 **Find** `from './data/content';` (line 36). On a new line below it, import `Link`, `navigate` and `usePath`
   from `'./router'`.
2. 🔍 **Find** `type ActivePage =` (line 38). Below it, leave one empty line, then create a constant named
   `NAV_ITEMS`. It's a list of four objects, one per menu entry. Each object has two fields:
   - `label`: the text shown in the menu;
   - `to`: the address that entry opens.

   The four entries, in this order:

   | `label` | `to` |
   | --- | --- |
   | `'Home'` | `'/'` |
   | `'Portfolio'` | `'/projects'` |
   | `'Blog'` | `'/blog'` |
   | `'About'` | `'/about'` |

The field is called `to` because `Link`'s prop is called `to`: later you'll write `to={item.to}`.

✅ **Check:** `npm run typecheck` is clean. (Imports you haven't used yet don't cause errors.)

<details>
<summary>💡 Solution</summary>

```tsx
import { getProjects, getProject, getPosts, getPost, getAboutBlocks } from './data/content';
import { Link, navigate, usePath } from './router';
```

```tsx
type ActivePage = 'home' | 'portfolio' | 'blog' | 'about' | 'notfound';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
];
```

</details>

### Task 2 · Work out the page from the address

🧰 **Uses:** `usePath()` (Homework C1); `split`, `filter(Boolean)` and `const [section, id]`, and the `let` +
`else if` chain (Lesson 9); `&&`, `!` and `? :` (Lesson 0, Part A); `let` with a type, like `let activePage:
ActivePage` (Lesson 0, Part B); the whole shape (Build-along 3, Stage 4).

🔍 **Find** `// Page & View State` (line 50). **Before:**

```tsx
// Page & View State
const [activePage, setActivePage] = useState<ActivePage>('home');
const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
  null
);
const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(
  null
);
```

**Write it.**

1. Delete the three `useState`s under the comment (7 lines, from `const [activePage` down to the `);` that closes
   `selectedBlogPost`). Keep the comment.
2. In their place, under the comment, write these lines, in this order:
   1. `const path = usePath();`
   2. Split `path` into `section` and `id`, with the same line as MiniShop:
      `const [section, id] = path.split('/').filter(Boolean);`
   3. A constant `selectedProject`. Use `? :`: when `section === 'projects' && id` is true, it's `getProject(id)`;
      otherwise it's `undefined`.
   4. A constant `selectedBlogPost`, the same way: when `section === 'blog' && id`, it's `getPost(id)`; otherwise
      `undefined`.
   5. `let activePage: ActivePage = 'notfound';`: the "nothing matched" answer.
   6. An `if` / `else if` chain that overwrites `activePage`, most specific case first:
      - `if` there's no section (`!section`): `'home'`;
      - `else if` the section is `'projects'` and there's no id: `'portfolio'`;
      - `else if` the section is `'blog'` and there's no id: `'blog'`;
      - `else if` the section is `'about'` and there's no id: `'about'`.

      Everything else keeps `'notfound'`.

**Why each piece is the way it is:**

- `getProject(id)` (from Homework B1) already gives back `undefined` for an unknown id. So `/projects/nope` gets no
  project, and the chain falls through to the 404 page by itself.
- The old states held `null` for "nothing open"; the new values hold `undefined`. The page chain only asks "is there
  one?" (truthy or falsy, Lesson 0), so both work the same.
- These lines **must stay where the old `useState`s were**: near the top of `App`, above the line
  `if (theme === 'terminal') {` (line 215). That `if` returns early, and `usePath()` is a hook, so it must run before
  any early `return` (Lesson 7, "The rules of hooks").

✅ **Check:** `npm run typecheck` now shows errors like `Cannot find name 'setActivePage'`. **That's expected**: the old
effect and helpers still use the deleted states. Task 3 deletes them.

<details>
<summary>💡 Solution</summary>

```tsx
// Page & View State
// Worked out from the address on every render. Nothing here is stored.
const path = usePath();
const [section, id] = path.split('/').filter(Boolean);

// A project page is /projects/<id>, and a blog post is /blog/<id>.
const selectedProject = section === 'projects' && id ? getProject(id) : undefined;
const selectedBlogPost = section === 'blog' && id ? getPost(id) : undefined;

// Every other page. An address that matches nothing gets the 404 page.
let activePage: ActivePage = 'notfound';
if (!section) activePage = 'home';
else if (section === 'projects' && !id) activePage = 'portfolio';
else if (section === 'blog' && !id) activePage = 'blog';
else if (section === 'about' && !id) activePage = 'about';
```

Read the chain like MiniShop's: start with "not found", and overwrite it with the first case that matches.

</details>

### Task 3 · Delete the old way of switching pages

🧰 **Uses:** nothing new.

These are the old effect and the three helpers. Nothing calls `setActivePage` and friends any more after Task 2, so
they all go.

🔍 **Find** `// Parse URL (` (line 73). **Before** (the middle is cut out here; it's about 100 lines):

```tsx
// Parse URL (/blogs?blog_id=... or /blogs?blod_id=... or /portfolio?project_id=...) on mount & popstate
useEffect(() => {
  const syncStateFromUrl = () => {
    const path = window.location.pathname.toLowerCase();
    // ... (about 50 more lines) ...
  };

  syncStateFromUrl();
  window.addEventListener('popstate', syncStateFromUrl);
  return () => window.removeEventListener('popstate', syncStateFromUrl);
}, []);

const openBlogPostPage = (post: BlogPost) => {
  setSelectedProject(null);
  // ... (about 40 more lines) ...
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};
```

**Write it.**

1. Select from the line `// Parse URL (` down to the `}, []);` that closes that `useEffect` (line 130, right after
   `return () => window.removeEventListener('popstate', syncStateFromUrl);`).
2. Keep selecting further down, through the three functions `openBlogPostPage`, `openProjectPage` and `switchPage`,
   down to the `};` that closes `switchPage` (line 177). The next thing after it is a comment that starts with `/**`
   and `Left side of toggle switch`: that stays.
3. Delete the selection.

✅ **Check:**

- `npm run typecheck` now shows **19 errors**, all like `Cannot find name 'switchPage'`,
  `'openProjectPage'` or `'openBlogPostPage'`. They're the places that still call the deleted helpers. Task 4 fixes
  every one of them.
- The site still runs (Vite shows the page even when TypeScript complains). Type each of these addresses into the
  address bar and press Enter. Each one should show the page from the table above: `/projects`,
  `/projects/hyperion-raft-mesh`, `/blog/zero-allocation-state-machines`, `/about`, `/projects/nope` (404) and
  `/whatever` (404). **Clicking** things is still broken until Task 4.

<details>
<summary>💡 Solution</summary>

All of those lines are simply gone. Right after `const rightSideDarkClicksRef = useRef<number>(0);` and an empty line,
the next thing is now the `/**` comment about the toggle switch.

</details>

### Task 4 · Replace every page switch

🧰 **Uses:** `<Link>` and `navigate` (Homework C1); arrow functions that call `navigate` later, like
`() => navigate('/blog')` (Lesson 0, "Handing over a function vs calling it"); template strings like
`` `/blog/${post.id}` `` and `??` (Lesson 0, Part A); `.map` with `key`, and a `className` that marks the current item
(Build-along 3, Stages 3 and 4); `#hash` links (Lesson 4); `e.preventDefault()` and `e.stopPropagation()` (Lesson 8).

Every place that called `switchPage`, `openProjectPage` or `openBlogPostPage` must now go to an address instead. There
are three ways to do that, and each place says which one it uses.

**Rule 1 · It's a link → make it a `<Link>`.** When an element's only job is to open another page, it becomes a
`<Link to="...">`:

- change the opening tag's name to `Link`, and the closing tag to `</Link>`;
- remove its `type="button"`, its `href` and its `onClick`;
- add `to="..."` with the new address;
- keep its `className` and everything between the tags.

For example (not from your site):

```tsx
// Before
<button type="button" onClick={() => switchPage('blog')} className="underline">
  Read the blog
</button>

// After
<Link to="/blog" className="underline">
  Read the blog
</Link>
```

**Rule 2 · It hands over a function → call `navigate` inside it.** Some places don't draw a link; they hand a
*function* to someone else, like `onClick={...}` on a card or `onBack={...}` on a page. Those keep their arrow
function, and only what's *inside* it changes: it calls `navigate` with the new address. Never write
`onBack={navigate('/blog')}` without the arrow: that calls `navigate` immediately, while the page is still drawing
(Lesson 0, "Handing over a function vs calling it").

```tsx
// Before
onBack={() => switchPage('blog')}
// After
onBack={() => navigate('/blog')}
```

Some of these functions are handed a project or a post, like `onSelectProject={(project) => ...}`. Then use its id in
the address with a template string: `` (project) => navigate(`/projects/${project.id}`) ``.

**Rule 3 · It only scrolls on the same page → a plain `<a href="#...">`.** A link to a spot on the *same* page doesn't
need the router at all (Lesson 4, hash links).

When a place is done, its 🔍 search text no longer finds anything. Do them in any order. After each one,
`npm run typecheck` shows fewer errors.

#### 4.1 · The project card

🔍 **Find** `openProjectPage(project)` (line 277), inside `renderProjectCard`. **Before:**

```tsx
onClick={() => openProjectPage(project)}
```

**Rule 2.** The whole card is clickable. Its `onClick` goes to `/projects/` followed by the project's id.

✅ **Check:** click a project card on the home page. It opens that project, the address is
`/projects/hyperion-raft-mesh` (or another id), and the reload test (Homework C1) gives `true`.

<details>
<summary>💡 Solution</summary>

```tsx
onClick={() => navigate(`/projects/${project.id}`)}
```

</details>

#### 4.2 · A tag inside a card

🔍 **Find** `|| selectedProject` (line 302). **Before:**

```tsx
if (activePage !== 'portfolio' || selectedProject) {
  switchPage('portfolio');
}
```

Clicking a tag (like **Rust**) filters the Portfolio page by that tag. If you're not on the Portfolio page yet, it
also goes there.

**Write it.**

1. Change the condition to just `activePage !== 'portfolio'`. (The old `|| selectedProject` is no longer needed. On a
   project page, `activePage` is now `'notfound'`, see the table, so `activePage !== 'portfolio'` is already true
   there.)
2. Inside the `if`, replace `switchPage('portfolio');` with a call to `navigate` that goes to `/projects`.

✅ **Check:** on the home page, click a tag on a project card. The Portfolio page opens, filtered by that tag.

<details>
<summary>💡 Solution</summary>

```tsx
if (activePage !== 'portfolio') {
  navigate('/projects');
}
```

</details>

#### 4.3 · The blog row, and its Read Article link

There are two edits here, both inside `renderBlogRow`.

🔍 **Find** `openBlogPostPage(post)`. The first match is the row itself (line 331). **Before:**

```tsx
onClick={() => openBlogPostPage(post)}
```

**Rule 2.** The whole row is clickable. Its `onClick` goes to `/blog/` followed by the post's id.

The second match is the **Read Article** link inside the row (line 366). **Before:**

```tsx
href={`/blogs?blog_id=${encodeURIComponent(post.id)}`}
onClick={(e) => {
  e.preventDefault();
  e.stopPropagation();
  openBlogPostPage(post);
```

This one stays a plain `<a>`, not a `<Link>`, because it needs `e.stopPropagation()`: the link sits *inside* the
clickable row, and without it, one click would run both `onClick`s (Lesson 8, "A click also reaches the parents").
`Link`'s own `onClick` prop can't do that, since it isn't handed the event `e`.

**Write it.**

1. Change its `href` to the new address: `/blog/` followed by the post's id, as a template string in `{ }`. (The
   `href` is still useful: it's what you see when you hover, and what Ctrl+click opens.)
2. Keep `e.preventDefault();` and `e.stopPropagation();`.
3. Replace `openBlogPostPage(post);` with a call to `navigate` with that same address.

✅ **Check:** on the home page, click a blog row, then go back and click a **Read Article** link. Both open the post
at `/blog/<its id>`, with no reload. Hover over **Read Article**: the corner of the browser shows the new address.

<details>
<summary>💡 Solution</summary>

The row:

```tsx
onClick={() => navigate(`/blog/${post.id}`)}
```

The Read Article link:

```tsx
href={`/blog/${post.id}`}
onClick={(e) => {
  e.preventDefault();
  e.stopPropagation();
  navigate(`/blog/${post.id}`);
```

</details>

#### 4.4 · The logo

🔍 **Find** `switchPage('home')`. The first match is in the logo (line 393; the `<a>` starts on line 389). **Before:**

```tsx
<a
  href="/"
  onClick={(e) => {
    e.preventDefault();
    switchPage('home');
  }}
  className="…"
>
  Dev Ninja
</a>
```

**Rule 1**, to `/`. It's already an `<a>`: change it to `<Link to="/">`, remove its `href` line and its whole `onClick`
(4 lines, from `onClick={(e) => {` down to `}}`), keep the `className` and the text **Dev Ninja**, and close it with
`</Link>`.

✅ **Check:** on any other page, click **Dev Ninja** in the top left. The home page opens, with no reload.

<details>
<summary>💡 Solution</summary>

```tsx
<Link
  to="/"
  className="…"
>
  Dev Ninja
</Link>
```

</details>

#### 4.5 · The desktop menu

🔍 **Find** `Primary Navigation` (line 403). Just below it, the menu is built from a list written right there in the
JSX. **Before:**

```tsx
{(
  [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'portfolio', label: 'Portfolio', href: '/portfolio' },
    { id: 'blog', label: 'Blog', href: '/blogs' },
    { id: 'about', label: 'About', href: '/about' },
  ] as { id: ActivePage; label: string; href: string }[]
).map((item) => {
  const isActive = activePage === item.id;
  return (
    <a
      key={item.id}
      href={item.href}
      onClick={(e) => {
        e.preventDefault();
        switchPage(item.id);
      }}
      className={`relative py-1.5 whitespace-nowrap transition-colors ${
        isActive
          ? 'text-ink font-semibold'
          : 'text-subtle hover:text-ink'
      }`}
    >
      {item.label}
      {isActive && (
        <span
          className="…"
        />
      )}
    </a>
```

**Write it.** Build the menu from your `NAV_ITEMS` instead, the way MiniShop builds its menu:

1. Replace everything from `{(` down to `).map((item) => {` (8 lines: the list written in place, and the `as ...`
   after it) with `{NAV_ITEMS.map((item) => {`.
2. Change the `isActive` line. An item is active when its `to` equals `'/'` plus the current section, or just `'/'`
   when there's no section. Write it exactly like MiniShop: `const isActive = item.to === '/' + (section ?? '');`.
   On `/projects/hyperion-raft-mesh` the section is `'projects'`, so **Portfolio** stays underlined on a project page.
3. Change the `<a` to `<Link`, and set both `key` and `to` to `item.to`. Remove the `href` line, and the whole
   `onClick` (4 lines, from `onClick={(e) => {` down to `}}`).
4. Keep the `className` exactly as it is (it uses `isActive` already), and everything inside: `{item.label}` and the
   underline `<span>`.
5. Change the closing `</a>` to `</Link>`.

✅ **Check:** in a wide window, click **Portfolio**, **Blog**, **About** and **Home** in the top menu. Each one opens
with no reload, and the one you're on is underlined. Open a project: **Portfolio** stays underlined.

<details>
<summary>💡 Solution</summary>

```tsx
{NAV_ITEMS.map((item) => {
  const isActive = item.to === '/' + (section ?? '');
  return (
    <Link
      key={item.to}
      to={item.to}
      className={`relative py-1.5 whitespace-nowrap transition-colors ${
        isActive
          ? 'text-ink font-semibold'
          : 'text-subtle hover:text-ink'
      }`}
    >
      {item.label}
      {isActive && (
        <span
          className="…"
        />
      )}
    </Link>
```

</details>

#### 4.6 · The phone menu

🔍 **Find** `as ActivePage[]` (line 512). This is the menu that opens from the ☰ button in a narrow window.
**Before:**

```tsx
{(['home', 'portfolio', 'blog', 'about'] as ActivePage[]).map(
  (page) => (
    <button
      key={page}
      type="button"
      onClick={() => switchPage(page)}
      className={`text-left py-1.5 capitalize cursor-pointer ${
        activePage === page
          ? 'text-accent font-semibold'
          : ''
      }`}
    >
      {page}
    </button>
  )
)}
```

**Write it.** Replace that whole block (from `{(['home'` down to the `)}` before `</div>`) with a `NAV_ITEMS.map`
that gives back one `<Link>` per item:

1. `key` and `to` are `item.to`.
2. Its `onClick` closes the menu: an arrow function that calls `setMobileMenuOpen(false)`. (This is the extra
   `onClick` you built into `Link` in Homework C1, Step 4.4. The old `switchPage` used to close the menu itself.)
3. Its `className` is a template string: always `py-1.5`, plus `text-accent font-semibold` when the item is the
   current section (the same check as 4.5), and nothing otherwise. That's Build-along 3, Stage 3's `className`,
   exactly.
4. Between `<Link ...>` and `</Link>` goes `{item.label}`. (The old buttons showed the page's id, like `portfolio`,
   with a CSS class that capitalised it. The label is the proper text, so that class isn't needed.)

✅ **Check:** make the browser window narrow (less than about 768 pixels wide), open the ☰ menu, and tap **Blog**. The
Blog page opens, the menu closes, and **Blog** is highlighted the next time you open the menu.

<details>
<summary>💡 Solution</summary>

```tsx
{NAV_ITEMS.map((item) => (
  <Link
    key={item.to}
    to={item.to}
    onClick={() => setMobileMenuOpen(false)}
    className={`py-1.5 ${item.to === '/' + (section ?? '') ? 'text-accent font-semibold' : ''}`}
  >
    {item.label}
  </Link>
))}
```

</details>

#### 4.7 · The project page's props

🔍 **Find** `onBack={() => switchPage('portfolio')}` (line 547). **Before:**

```tsx
onBack={() => switchPage('portfolio')}
onSelectProject={(project) => openProjectPage(project)}
```

**Rule 2**, twice:

- `onBack` (the **Portfolio Index** button at the top of a project page) goes to `/projects`.
- `onSelectProject` (the **Previous Case Study** and **Next Case Study** buttons at the bottom) is handed the chosen
  `project`. It goes to `/projects/` followed by that project's id.

✅ **Check:** open a project, then click **Next Case Study** at the bottom: the next project opens, at its own address.
Click **Portfolio Index** at the top: the Portfolio page opens.

<details>
<summary>💡 Solution</summary>

```tsx
onBack={() => navigate('/projects')}
onSelectProject={(project) => navigate(`/projects/${project.id}`)}
```

</details>

#### 4.8 · The blog post page's props

🔍 **Find** `onBack={() => switchPage('blog')}` (line 554). **Before:**

```tsx
onBack={() => switchPage('blog')}
onSelectPost={(post) => openBlogPostPage(post)}
```

**Rule 2**, twice:

- `onBack` goes to `/blog`.
- `onSelectPost` is handed the chosen `post` (the **Previous Article** and **Next Article** buttons use it). It goes
  to `/blog/` followed by that post's id.

✅ **Check:** open a blog post, then click **Next Article**: the next post opens, and the address changes to its id.
Click **Engineering Journal** at the top: the Blog page opens.

<details>
<summary>💡 Solution</summary>

```tsx
onBack={() => navigate('/blog')}
onSelectPost={(post) => navigate(`/blog/${post.id}`)}
```

</details>

#### 4.9 · The 404 page

🔍 **Find** `onGoHome` (line 559). **Before:**

```tsx
<Pagenotfound onGoHome={() => switchPage('home')} />
```

**Rule 2**, to `/`.

✅ **Check:** open `/whatever`. On the 404 page, click **← Return to Dev Ninja Home**: the home page opens.

<details>
<summary>💡 Solution</summary>

```tsx
<Pagenotfound onGoHome={() => navigate('/')} />
```

</details>

#### 4.10 · The View Portfolio button

🔍 **Find** `View Portfolio` (line 818; the `<button` starts on line 813). **Before:**

```tsx
<button
  type="button"
  onClick={() => switchPage('portfolio')}
  className="…"
>
  View Portfolio
</button>
```

**Rule 1**, to `/projects`. Change `<button` to `<Link`, remove `type="button"` and the `onClick` line, add
`to="/projects"`, and change `</button>` to `</Link>`. Keep the `className` and the text.

✅ **Check:** on the home page, click **View Portfolio**: the Portfolio page opens.

<details>
<summary>💡 Solution</summary>

```tsx
<Link
  to="/projects"
  className="…"
>
  View Portfolio
</Link>
```

</details>

#### 4.11 · The Contact Me button

🔍 **Find** `Contact Me` (line 826; the `<button` starts on line 821). **Before:**

```tsx
<button
  type="button"
  onClick={() => switchPage('home', 'section-contact')}
  className="…"
>
  Contact Me
</button>
```

**Rule 3.** It only scrolls down to the contact box on the same page, whose `id` is `section-contact`. Change
`<button` to `<a`, remove `type="button"` and the `onClick` line, add `href="#section-contact"`, and change
`</button>` to `</a>`. Keep the `className` and the text.

✅ **Check:** on the home page, click **Contact Me**: the page scrolls down to the contact box, and the address ends
with `#section-contact`.

<details>
<summary>💡 Solution</summary>

```tsx
<a
  href="#section-contact"
  className="…"
>
  Contact Me
</a>
```

</details>

#### 4.12 · The Full Portfolio button

🔍 **Find** `Full Portfolio (` (line 887; the `<button` starts on line 882). **Before:**

```tsx
<button
  type="button"
  onClick={() => switchPage('portfolio')}
  className="…"
>
  <span>Full Portfolio ({sortedProjects.length})</span>
  <ArrowRight className="w-3.5 h-3.5" />
</button>
```

**Rule 1**, to `/projects`, the same way as 4.10.

✅ **Check:** on the home page, click **Full Portfolio (6)**: the Portfolio page opens.

<details>
<summary>💡 Solution</summary>

```tsx
<Link
  to="/projects"
  className="…"
>
  <span>Full Portfolio ({sortedProjects.length})</span>
  <ArrowRight className="w-3.5 h-3.5" />
</Link>
```

</details>

#### 4.13 · The All Articles button

🔍 **Find** `All Articles (` (line 925; the `<button` starts on line 920). **Before:**

```tsx
<button
  type="button"
  onClick={() => switchPage('blog')}
  className="…"
>
  <span>All Articles ({sortedBlogs.length})</span>
  <ArrowRight className="w-3.5 h-3.5" />
</button>
```

**Rule 1**, to `/blog`.

✅ **Check:** on the home page, click **All Articles (7)**: the Blog page opens.

<details>
<summary>💡 Solution</summary>

```tsx
<Link
  to="/blog"
  className="…"
>
  <span>All Articles ({sortedBlogs.length})</span>
  <ArrowRight className="w-3.5 h-3.5" />
</Link>
```

</details>

#### 4.14 · The footer links

🔍 **Find** `Journal (` (line 1170). It's one of three buttons in the footer, next to **Portfolio** and **/404**.
**Before:**

```tsx
<button
  type="button"
  onClick={() => switchPage('portfolio')}
  className="hover:underline cursor-pointer"
>
  Portfolio ({sortedProjects.length})
</button>
<button
  type="button"
  onClick={() => switchPage('blog')}
  className="hover:underline cursor-pointer"
>
  Journal ({sortedBlogs.length})
</button>
<a href="/resume.pdf" download className="hover:underline">
  Resume
</a>
<button
  type="button"
  onClick={() => switchPage('notfound')}
  className="…"
>
  /404
</button>
```

**Rule 1**, three times: **Portfolio** goes to `/projects`, **Journal** to `/blog`, and **/404** to `/404`. Leave the
**Resume** `<a>` in the middle as it is: it downloads a file, it's not a page.

✅ **Check:** scroll to the bottom of any page and click each of the three links: Portfolio, Blog, and the 404 page.

<details>
<summary>💡 Solution</summary>

```tsx
<Link
  to="/projects"
  className="hover:underline cursor-pointer"
>
  Portfolio ({sortedProjects.length})
</Link>
<Link
  to="/blog"
  className="hover:underline cursor-pointer"
>
  Journal ({sortedBlogs.length})
</Link>
<a href="/resume.pdf" download className="hover:underline">
  Resume
</a>
<Link
  to="/404"
  className="…"
>
  /404
</Link>
```

</details>

When all fourteen are done, `npm run typecheck` is clean, and searching `App.tsx` for `switchPage`, `openProjectPage`
or `openBlogPostPage` finds nothing.

### Task 5 · The breadcrumb text

🧰 **Uses:** nothing new.

At the top of a blog post, small grey text shows the post's address. It still shows the old one.

🔍 **Find**, in `src/components/BlogDetailView.tsx`, `blog_id=` (line 59). **Before:**

```tsx
<span className="…">
  /blogs?blog_id={post.id}
</span>
```

**Write it.** Change it to the new address: `/blog/` followed by `{post.id}`.

✅ **Check:** open a blog post. The small text above the title says `/blog/` and the post's id, the same as the address
bar.

<details>
<summary>💡 Solution</summary>

```tsx
<span className="…">
  /blog/{post.id}
</span>
```

</details>

### ✅ Done when

- `npm run typecheck` is clean.
- Every link works: the logo, the four menu links, project cards, blog rows and **Read Article**, **View Portfolio**,
  **Full Portfolio**, **All Articles**, the footer links, and **Previous** / **Next Article** on a post. Each opens the
  right page with no reload. Use the reload test from Homework C1 to be sure.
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

React state lives only as long as the page. Refresh, and every `useState` starts from its starting value again. To
remember a setting (like Light Mode) across refreshes, you have to write it somewhere that survives.

**`localStorage`** is a small notebook the browser keeps for each website. It survives refreshing, and even closing
the browser. It stores only **text**, each piece under a name, called its **key**:

| You write | It does |
| --- | --- |
| `localStorage.setItem('fontSize', 'large')` | writes the text `'large'` under the key `'fontSize'` (replacing what was there) |
| `localStorage.getItem('fontSize')` | reads it back: `'large'`, or **`null`** if nothing was ever saved under that key |
| `localStorage.removeItem('fontSize')` | rubs it out |

Three careful habits:

1. **It can throw an error.** Some private windows and some privacy settings block it, and then `getItem` and
   `setItem` throw instead of working. Wrap reads and writes in `try { ... } catch { ... }` (Lesson 0) so the site
   still works without it; the setting just won't be remembered.
2. **Check what you read.** Anyone can type anything into the notebook from the console. Only accept the values you
   expect, and fall back to a default otherwise.
3. **Read it once, at the start, and save on every change.**
   - `useState(someFunction)` (the function itself, *without* `()`) tells React: "call this once, to get the starting
     value" (Lesson 0, "Handing over a function vs calling it").
   - A `useEffect` with the value in its list, `[value]`, runs after the first render and again whenever the value
     changes (Build-along 1's table). That's where you save.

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

🔎 **Line by line.**

- `type FontSize = 'small' | 'large';` names the only two allowed values (Lesson 0, Part B).
- `readSavedFontSize` reads the notebook:
  - `getItem('fontSize')` gives the saved text, or `null`;
  - `if (saved === 'small' || saved === 'large') return saved;` accepts only the two allowed values;
  - if `getItem` throws, JavaScript jumps to `catch`, which does nothing, so the function carries on;
  - in every other case (nothing saved, some other text, or blocked storage), it reaches `return 'small';`, the default.
- `useState<FontSize>(readSavedFontSize)`: the `<FontSize>` says what the state holds, and the function (no `()`) is
  called once for the starting value.
- The `useEffect` with `[fontSize]` saves the current value after the first render, and again after every change.
- The button flips between the two sizes with a `? :` (Lesson 0).

### 🔬 Try it

```js
localStorage.setItem('hello', 'world')
// now refresh the page (F5), then:
localStorage.getItem('hello')     // 'world'  ← it survived the refresh
localStorage.getItem('nothing')   // null
localStorage.removeItem('hello')  // clean up
```

In the developer tools, the **Application** tab → **Local Storage** → your site's address shows the whole notebook:
every key and its text. You can edit or delete entries there too.

### ⚠️ Common mistakes

- `useState(readSaved())` *with* `()` works, but reads the notebook on every render instead of once (Build-along 4,
  Stage 2).
- Trusting the saved text without checking it, then ending up in a theme called `'banana'`.
- Using a different key to read and to save, like `'fontsize'` and `'fontSize'`. The read never finds anything.

---

## 🔧 Build-along 4: Watch a setting being remembered

🎯 **After this you can:** say exactly when a remembered setting is read and when it is saved, and how to keep one
value from being saved. That's the order the theme homework needs.
📋 **You need:** Build-along 1, and Lesson 10.

### Stage 1 · Read once, save on every change

📁 Create `src/playground/Settings.tsx`. It's Lesson 10's example, with `console.log` lines added so you can watch it
run:

```tsx
import { useEffect, useState } from 'react';

type FontSize = 'small' | 'large';

function readSavedFontSize(): FontSize {
  console.log('reading the notebook');
  try {
    const saved = localStorage.getItem('fontSize');
    if (saved === 'small' || saved === 'large') return saved;
  } catch {
    // Storage is blocked (some private windows): use the default.
  }
  return 'small';
}

export function Settings() {
  // No () after readSavedFontSize: React calls it once, for the starting value.
  const [fontSize, setFontSize] = useState<FontSize>(readSavedFontSize);
  console.log('render:', fontSize);

  // Runs after the first render, and again every time fontSize changes.
  useEffect(() => {
    console.log('saving', fontSize);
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

🧩 Show `<Settings />` in the playground (import it with `import { Settings } from './Settings';`).

▶ **What you see.** First load:

```text
reading the notebook
render: small
saving small
```

Click the button (it changes to `large`):

```text
render: large
saving large
```

Refresh the page (F5):

```text
reading the notebook
render: large
saving large
```

🔎 **What just happened.**

- **Reading happens once**, before the very first render, because `useState` was given the *function* to call.
- **Saving happens in the effect.** It has `[fontSize]` instead of `[]`, so it runs after the first render *and*
  again every time `fontSize` changes. A different list in `[ ]` means "run again when these change".
- **After the refresh**, the first read found `'large'`, so the page started as large. The first save then wrote back
  the same `'large'`, which is harmless.

### Stage 2 · With `()`, it reads on every render

In `Settings`, change `useState<FontSize>(readSavedFontSize)` to `useState<FontSize>(readSavedFontSize())`, *with*
`()`.

▶ **What you see.** Every click now also prints `reading the notebook`.

🔎 **What just happened.** With `()`, *you* call the function, on every render, and hand React the result. React
ignores that result after the first render, so the reading is wasted work. Without `()`, you hand React the function,
and React calls it only once. Change it back before you continue.

### Stage 3 · Don't save every value: stop the effect early

Sometimes one value must *not* be remembered, like the theme homework's terminal. An effect can stop early, just like
any function: `return;` leaves it straight away, and the lines after it don't run (Lesson 0). Returning nothing is
fine; it only means there's no cleanup.

📁 In `Settings.tsx`, add one line at the top of the effect, to pretend that `'large'` is only a preview that must never
be saved:

```tsx
useEffect(() => {
  if (fontSize === 'large') return; // stop here: 'large' is never saved
  console.log('saving', fontSize);
  try {
    localStorage.setItem('fontSize', fontSize);
  } catch {
    // Can't save: the setting just won't be remembered.
  }
}, [fontSize]);
```

▶ **What you see.** Click the button so it says `large`: the console prints **no** `saving` line, and Local Storage
still says `small`. Refresh: the page starts as `small` again, the last value that *was* saved.

Remove that line again before the practice.

### 📌 Cheat sheet

```tsx
const [setting, setSetting] = useState(readSaved); // read once: the function itself, no ()

useEffect(() => {
  try {
    localStorage.setItem('key', setting); // save after the first render and after every change
  } catch {
    // storage blocked: not remembered, but no crash
  }
}, [setting]); // [setting] = run again whenever setting changes
```

### 🏋 Practice

**Easy · fix it.** This version never remembers the size after a refresh. Find the typo.

```tsx
function readSavedFontSize(): FontSize {
  try {
    const saved = localStorage.getItem('fontsize');
    if (saved === 'small' || saved === 'large') return saved;
  } catch {
    // Storage is blocked: use the default.
  }
  return 'small';
}
// ...and in the effect: localStorage.setItem('fontSize', fontSize);
```

<details>
<summary>Answer</summary>

It reads `'fontsize'` (small s) but saves `'fontSize'` (capital S). Keys must match exactly, so the read always finds
nothing. Use the same key in both places.

</details>

**Medium · add to it.** Add a second remembered setting to `Settings`: a **tips on / off** button stored under the
key `'tips'`. `localStorage` only stores text, so save `true` and `false` as `'true'` and `'false'`, and turn them
back into a `boolean` when you read them.

<details>
<summary>Answer</summary>

```tsx
function readSavedTips(): boolean {
  try {
    return localStorage.getItem('tips') === 'true'; // anything else, including nothing saved, is false
  } catch {
    return false;
  }
}

// inside Settings:
const [tips, setTips] = useState(readSavedTips);

useEffect(() => {
  try {
    localStorage.setItem('tips', String(tips)); // true → 'true', false → 'false'
  } catch {
    // Can't save: the setting just won't be remembered.
  }
}, [tips]);

// and a button:
<button onClick={() => setTips(!tips)}>tips: {tips ? 'on' : 'off'}</button>
```

`String(tips)` turns the `boolean` into text, and `=== 'true'` turns the text back into a `boolean`.

</details>

**Hard · debug it.** With this version, choose `large`, look at **Application → Local Storage** (it says `large`),
then refresh. The page starts as `small`, and Local Storage now says `small` too: the saved choice was wiped out.
Explain the order of events, and fix it.

```tsx
export function Settings() {
  const [fontSize, setFontSize] = useState<FontSize>('small');

  useEffect(() => {
    localStorage.setItem('fontSize', fontSize);
  }, [fontSize]);

  return (
    <button onClick={() => setFontSize(fontSize === 'small' ? 'large' : 'small')}>{fontSize}</button>
  );
}
```

<details>
<summary>Answer</summary>

After the refresh, the state starts as `'small'` because nothing reads the notebook. After the first render, the
effect runs and saves that `'small'` over the `'large'` that was there. Start the state from the saved value with
`useState<FontSize>(readSavedFontSize)` (the function from Stage 1), and add the `try` / `catch` around `setItem` too.

</details>

---

## 📝 Homework: remember the theme

**Goal:** the site remembers whether the visitor chose Light or Dark, and starts with that choice the next time they
open it or refresh. The terminal is never remembered: it's a short visit, not a setting.

📁 **File:** [src/App.tsx](../src/App.tsx)
📚 **You'll need:** Lesson 10, and 🔧 Build-along 4

**How the theme works today.** Near the top of `App`:

```tsx
// 1. Strict 3-Mode Theme Architecture (Dark Mode is Default State: (    O))
const [theme, setTheme] = useState<ThemeMode>('dark');
const [phosphor, setPhosphor] = useState<PhosphorColor>('green');

// Dark Mode = class="dark" on <html>. index.css swaps every theme colour based on it.
useEffect(() => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}, [theme]);
```

- `theme` holds one of three words: `ThemeMode` is `'light' | 'dark' | 'terminal'` (it's defined in
  `portfolioData.ts`).
- It always starts as `'dark'`. That's why a refresh forgets Light Mode.
- The effect runs after every change of `theme`. `document.documentElement` is the page's `<html>` element, and
  `classList.toggle('dark', theme === 'dark')` adds the class `dark` to it when the theme is dark, and removes it
  otherwise. Your colours in `index.css` follow that class.
- The toggle in the header calls `setTheme`: its left side picks `'light'`, its right side picks `'dark'`, and three
  more clicks on the right side while already dark open the terminal (`'terminal'`).

### Task 1 · `readSavedTheme()`

🧰 **Uses:** `localStorage.getItem`, and checking what you read (Lesson 10); `try` / `catch`, `===` and `||`
(Lesson 0, Part A); the return type `: ThemeMode` (Lesson 0, Part B).

**Write it.** Above `export default function App()` (below `NAV_ITEMS`, if you've done Homework C2):

1. Write a function named `readSavedTheme`. It takes nothing, and its return type is `ThemeMode`.
2. Inside, a `try` block:
   1. read the text saved under the key `'theme'` with `localStorage.getItem`, into a constant named `saved`;
   2. if `saved` is exactly `'light'` or exactly `'dark'`, return it.
3. After the `try`, a `catch` block with nothing in it but a comment, so a blocked storage doesn't crash the site.
4. The last line, after the `catch`, returns `'dark'`: the default.

This is Lesson 10's `readSavedFontSize`, for a different setting. Notice that `'terminal'` isn't accepted, even if it
somehow got saved.

✅ **Check:** what `readSavedTheme()` gives back:

| What's saved under `'theme'` | `readSavedTheme()` returns |
| --- | --- |
| `'light'` | `'light'` |
| `'dark'` | `'dark'` |
| nothing | `'dark'` |
| `'banana'` | `'dark'` |
| (storage is blocked and throws) | `'dark'` |

You'll test this for real after Task 2, when `App` uses it.

<details>
<summary>💡 Solution</summary>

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
```

</details>

### Task 2 · Start with the saved theme

🧰 **Uses:** handing `useState` the function without `()` (Lesson 10; Build-along 4, Stage 2; Lesson 0, Part A).

🔍 **Find** `useState<ThemeMode>('dark')`.

**Write it.** Replace the starting value `'dark'` with `readSavedTheme`: the function itself, **without** `()`, so
React calls it only once, when `App` first appears.

✅ **Check:** in the browser console, run `localStorage.setItem('theme', 'light')`, then refresh the page. The site
starts in Light Mode. Then run `localStorage.setItem('theme', 'banana')` and refresh: the site is dark, with no
errors.

<details>
<summary>💡 Solution</summary>

```tsx
const [theme, setTheme] = useState<ThemeMode>(readSavedTheme);
```

</details>

### Task 3 · Save every change, except the terminal

🧰 **Uses:** `localStorage.setItem` in an effect that runs on every change (Build-along 4, Stage 1); stopping an effect
early with `return;` (Build-along 4, Stage 3).

🔍 **Find** `classList.toggle`. It's inside the effect shown above, which already runs every time `theme` changes.

**Write it.** Below the `classList.toggle` line, still inside the effect:

1. If `theme` is `'terminal'`, `return;` straight away, so the terminal is never saved.
2. Then a `try` block that saves `theme` under the key `'theme'` with `localStorage.setItem`.
3. And a `catch` block with only a comment: if saving fails, the choice just won't be remembered.

The `classList.toggle` line stays **above** the `if`, so the colours still change for every theme, the terminal
included.

✅ **Check:**

- Click the left side of the toggle (Light). In the console, `localStorage.getItem('theme')` gives `'light'`.
- Click the right side (Dark): it gives `'dark'`.
- Now click the right side three more times: the terminal opens. `localStorage.getItem('theme')` still gives
  `'dark'`, never `'terminal'`.

<details>
<summary>💡 Solution</summary>

```tsx
// Dark Mode = class="dark" on <html>. index.css swaps every theme colour based on it.
useEffect(() => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  if (theme === 'terminal') return; // the terminal is never remembered
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Can't save: the choice just won't be remembered.
  }
}, [theme]);
```

</details>

### ✅ Done when

- Choose Light Mode, then refresh: it's still light.
- Open the terminal, then refresh: you're back on the site, in Dark Mode (the terminal can only be opened from Dark).
- In the console, run `localStorage.setItem('theme', 'banana')`, then refresh: the site is dark, with no errors.
- In the developer tools, **Application** tab → **Local Storage**: there's a `theme` entry that changes when you use
  the toggle.
- `npm run typecheck` is clean.

If you're also doing the split steps, your `App.tsx` will have these extra lines compared with the F9 box in
split-plan.md. That's expected.

You'll notice a split-second dark flash on refresh when Light Mode is saved, because `index.html` starts with
`class="dark"` before React runs. Fixing that needs a tiny script in `index.html`. Tell me when you get there.
