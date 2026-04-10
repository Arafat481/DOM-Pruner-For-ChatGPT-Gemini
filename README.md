# ⚡ GPT DOM Pruner

> Fixes ChatGPT lag in long conversations. No hacks, no heavy scripts.

![Extension Menu](menu.png)

_Before vs after pasting large text blocks._
![Performance Demo](demo.gif)

---

The problem

If you’ve used ChatGPT & Gemini for long sessions at same chat, you’ve seen it:

- typing starts lagging
- pasting big text freezes the UI
- scrolling feels heavy

This happens because the page keeps growing, and the browser tries to render everything at once.

---

What this does (and why it’s different)

Most extensions try to "fix" this by:

- deleting old messages
- running MutationObservers
- constantly modifying the DOM

That works… until it breaks something or slows things down even more.

This extension takes a different approach.

Instead of touching the DOM, it lets the browser handle it.

---

The idea

We use:

- `content-visibility: auto`
- `contain-intrinsic-size`

This tells the browser:

> “Don’t render stuff that’s off-screen. Just skip it.”

No loops. No observers. No DOM surgery.

---

Result

- noticeable drop in input lag
- smoother scrolling in long chats
- faster paste response

On my setup:

- ~2.5s → ~0.40s paste delay

Your results will depend on your machine, but the difference is obvious once chats get large.

---

Why this is better

- no constant JavaScript running
- nothing gets deleted
- UI stays intact
- extremely lightweight

It’s basically using the browser properly instead of fighting it.

---

Features

- Toggle on/off anytime
- No background scripts
- No tracking
- No weird side effects

---

About the code

The core file (`content.min.js`) is minified.

Not because it’s “unbreakable” — it’s not — but to stop low-effort copy-paste forks.

Everything else is fully readable, including permissions and structure.

---

License

GPLv3
