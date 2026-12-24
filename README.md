# Git Steroid

**Write the commit message your future self will thank you for.**

> Proof: conventional-commit and branch-name builders plus a .gitignore generator, with the exact command ready to copy.
> **Try it: open `index.html`, pick a type, copy the finished message.**

## Problem
Build conventional commits and branch names, generate .gitignore, keep commands at hand. Developers often paste sensitive input into online tools or juggle cheat sheets.

## Result
A conventional-commit builder with validation, branch-name slugifier, multi-template .gitignore generator (deduplicated) and a command cheat sheet.

Everything runs locally in one autonomous `index.html` file — no network, no account, no tracking. Your input stays in your browser (local storage only) and can be exported/imported as JSON.

## Try
1. Open `index.html` in any modern browser (double-click works).
2. Click **Load sample** to see it work instantly.
3. Edit the fields — results update live. Export JSON to keep or share your setup.

Run the logic tests with Node:

```bash
node tests/test.js
```
