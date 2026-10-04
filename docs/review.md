# Review: Dev Ninja React

## Short version

The design is polished, and the hidden terminal mode is a strong idea. But this is still the Google AI Studio template. All of the content belongs to a made-up person, several features only pretend to work, and the way the code is organised gets in the way of both features you're planning. The good news is that one refactor unlocks both of them.

What I did: I read every source file, then copied the project to a scratch folder to install, type-check, and build it. I also clicked through the built site in a headless browser. I didn't change any of your files.

## Part 1. Fix before publishing

First: the whole identity is fictional. It belongs to "Alex Vance" from San Francisco. It has invented employers, a testimonial quoting a named "VP of Engineering", a US patent number, "Verified Production" metrics, GitHub links to a "devninja" account, and the email alex at devninja dot dev. There are 35 references in total. Published under your name, it claims work you didn't do. The references are in portfolioData.ts, in InteractiveModals.tsx at lines 21 to 41, in the hero and contact sections of App.tsx, and in the terminal's whoami command in TerminalMode.tsx at line 984.

Second: the contact form is fake. It shows "Dispatch Confirmed" but sends nothing. I checked, and no network request is made. Visitors will think they reached you. Either wire it to something real or replace it with a plain email link. The code is in App.tsx, lines 267 to 275.

Third: npm install fails on a fresh checkout. The esbuild version 0.25 dev dependency conflicts with what Vite 8 requires. It isn't used, so delete it. These packages are also unused: Google genai, express, dotenv, tsx, motion, the express types, and autoprefixer. With those removed, the type-check and the build both pass. The esbuild entry is on line 30 of package.json.

Fourth: the project isn't in git. It shows as untracked in the Blogs repo. Also, the Terminal folder next to it, which holds your Blog number 1 post, is deleted in your working copy. If that wasn't on purpose, running git restore on the Terminal folder brings it back.

## Part 2. Bugs I confirmed in the browser

The terminal share key is broken. In terminal mode, pressing S copies a link in the form devninja dot dev slash blog slash the post id. But the real routes use slash blogs with a blog id query parameter. I opened the copied link and got the 404 page. This is in TerminalMode.tsx at line 370.

The ASCII box borders don't line up. The Google Fonts version of JetBrains Mono leaves out the box-drawing characters, so the border lines and block characters render in a fallback font with a different width. Google does have those characters, so adding a second font link that requests them with the "text" parameter fixes it. Self-hosting the full font also works. The font link is on line 14 of index.html.

Scrolling with the mouse wheel in reading mode logs a console error: "Unable to preventDefault inside passive event listener". React attaches wheel handlers as passive, so this needs a native event listener with passive set to false. This is in TerminalMode.tsx at line 1184.

Blog tags in the terminal show "Systems, Architecture, Architecture", with Architecture repeated. That's because the topic is split into words and then padded with hard-coded tags. This is in TerminalMode.tsx, lines 172 to 178.

The cat command matches by substring and checks blogs first. Once real titles contain numbers, "cat 2" can open the wrong post. And a project whose name appears inside a blog title can't be reached. This is in TerminalMode.tsx, lines 837 to 846.

Project cards and the "related" cards are clickable article and div elements, so keyboard users can't reach them. There are six of these, for example App.tsx line 284, BlogDetailView.tsx line 350, and ProjectDetailView.tsx line 309.

The 404 sketch tries to load droid images that don't exist. The server sends back the main HTML page instead, so the game always uses the drawn fallback sprites. This is in pagenotfoundSketch.js at line 326.

The 404 page blocks the down arrow and the S key for the whole window, even before the game starts. This is in skatch.jsx at line 338.

Reading mode only works with a keyboard, using J and K, so it's unusable on a phone.

## Part 3. Performance and code structure

The home page downloads 4.6 megabytes. Five photos of about 1 megabyte each are shown as small cards around 380 pixels wide. Converting them to WebP at twice the display size would bring each one to about 100 kilobytes.

App.tsx is 1,541 lines long. All four pages, the header, and the footer are in one file. The About grid appears twice, word for word: once at lines 876 to 964, and again at lines 1220 to 1308.

Theming is hand-written everywhere. There are 174 checks of the form "if light mode, this class, otherwise that class", and 213 hard-coded hex colours. Tailwind version 4's dark variant, plus colour variables defined in the theme, would remove the isLight prop entirely. Also, the theme isn't saved, so a page refresh resets it.

There's dead code and leftover template material. The BlogReaderModal component and the scrollContainerRef are unused. The Logo image is unused, so the site has no favicon. The README and metadata.json are AI Studio boilerplate, and the package is still named "react-example". The clean script uses "rm dash r f", which fails in the Windows command prompt.

The "syntax highlighting" only colours comment lines, and that code is copied into two files.

The "live preview" sandboxes are decorative animations labelled with fake domains. For real projects, use a screenshot, a GIF or video, or a link to the actual demo.

The page's meta description gives away the hidden terminal easter egg. That's on line 7 of index.html.

What's good: the terminal mode already does most of what your curl idea needs. The URL stays in sync with what's on screen. There's no horizontal scrolling on a phone-sized screen; I measured zero pixels of overflow. The type-check passes. And the 404 runner game is fun.

## Part 4. Your idea: a terminal version of the site, for curl and telnet

Curl and telnet are two separate problems.

Curl speaks HTTP, so your web server sees the request and can choose to send back text instead of HTML.

Telnet doesn't speak HTTP. Running telnet against your site opens a raw connection on port 23, and your web server never sees it. Supporting telnet means running a second small server.

Neither works on a static host like GitHub Pages. You'd need one small Node process that does three things: sends the built site to browsers, sends text to curl, and listens for telnet connections. That needs a VPS or a container that allows raw TCP connections. Port 23 is often blocked, so you might use a different port, such as 2323, and tell people to include it.

### Detecting curl

Check the User-Agent header against an allowlist of tools: curl, Wget, HTTPie, and xh. Don't treat "not a browser" as the signal, because PowerShell's web request command puts the word "Mozilla" in its User-Agent.

Add a "format equals text" query option, so you can test the text version from a browser.

Send a "Vary: User-Agent" header, so a cache never serves the ASCII version to a browser.

Keep the text output at 80 columns or fewer. Over HTTP you can't know how wide the person's terminal is.

Offer a "no colour" option for people who pipe the output into a file.

Switch to path-based routes, like slash blog slash the post name. In the zsh shell, a curl command with a question mark in the address fails with "no matches found", because the question mark is a wildcard character. Path routes also fix the terminal share bug from Part 2.

### Telnet details

Strip the negotiation bytes. Telnet clients send them when they connect, and they start with the byte value 255.

Switch to character mode for J and K scrolling. By default, telnet only sends a line when Enter is pressed. Sending the "will echo" and "will suppress go-ahead" options changes that, and then your server echoes the typed characters itself.

End every line with a carriage return followed by a line feed.

Keep it read-only, because telnet isn't encrypted.

Later, consider SSH, the way terminal dot shop works. It's encrypted, and it tells you the real size of the person's terminal.

### The refactor that enables all of this

Right now, the text layout code and the command handling both live inside the React component, and they write straight into React state. The layout code includes the word wrapping, the line padding, and the reading box. The command handling is the executeCommand function.

Move them into a module that doesn't depend on React. Split it into two parts. A render part takes content and a width, and returns lines of text. A commands part takes the typed input and the session state, and returns the lines to print and the new state.

Then the browser terminal, the curl handler, and the telnet server become thin wrappers around the same code. The help, ls, and cat commands behave the same in all three.

There's one blocker. portfolioData.ts imports JPG image files, so plain Node can't load it. The content has to become plain data, which leads into Part 5.

Here is how the pieces fit together. Markdown files in a content folder get built into one JSON file. Three things read that JSON file: the React site, the curl text responder, and the telnet server. All three share the same render and commands modules.

## Part 5. Your idea: publishing blogs and projects, standalone

My recommendation: Markdown files in the repo are your upload system. Here's why.

Your real posts already are Markdown. The Terminal post and the LiveServer post have headings, lists, and several code blocks. The current data model can't hold that. It stores each post as a plain list of paragraphs, allows only one code snippet per post, and finds headings by checking whether a paragraph starts with the word "CHAPTER".

The curl and telnet versions can read the same files.

There's no database and no admin login to secure. Publishing means adding a folder and pushing to git.

When you later connect a free service, such as Decap CMS or Tina CMS, it edits these same files, so there's nothing to migrate.

### Folder layout

Make a content folder with two subfolders: blog and projects. Each post or project gets its own folder containing an index dot md file, plus any images it uses, like a cover image or screenshots.

At the top of each blog post's file, a small header block called frontmatter holds the details: title, date, updated date, topic, tags, a short excerpt, the cover image, and a draft flag. Each project's header holds the title, category, tags, the repo link, the demo link, the updated date, and the cover image.

### How it would work

A pre-build script reads the content folder and checks the required fields, failing the build if one is missing. It skips drafts, sorts everything by date, and writes one JSON file.

The site and the Node server both read that JSON file.

In the browser, the Markdown is rendered with a real code highlighter, for example Shiki, run at build time.

In the terminal, the same Markdown is turned into coloured text.

The same pipeline can also generate an RSS feed and a sitemap. And the Node server can add a per-post title and preview tags, so shared links show proper previews.

## Suggested order

Step 1. Remove the unused packages and commit the project to git.

Step 2. Replace the persona with your real details, fix or remove the contact form, and put your real resume PDF in the public folder.

Step 3. Build the Markdown pipeline and move your real posts and projects into it.

Step 4. Switch to path-based routes, like slash blog slash the post name, and fix the terminal share link.

Step 5. Move the terminal's text layout and commands out of React, and fix the font and mouse wheel bugs.

Step 6. Add the Node server: the static site plus curl text responses.

Step 7. Add the telnet server.

Step 8. Refactor the theming. This can happen any time, but it's easiest before you add more pages.
