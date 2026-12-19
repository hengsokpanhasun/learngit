# learngit

Practice repo for `git add` and `git commit`. Open `index.html` in a browser to play with the demo.

## The three areas
```
working directory --git add--> staging area --git commit--> history
```

## What `git add` does
It copies the current state of a file into the **staging area**, which is the draft of your next commit. Nothing is saved to history yet.

## Why `git add .` (add all) instead of each file?
- A real change usually touches several files (HTML + JS + CSS). They belong together, so you stage them together.
- Faster, and you can't forget a file, which would leave the commit broken (HTML points to a JS file that isn't committed).
- Use `git add <file>` or `git add -p` only when you have **unrelated** changes mixed together and want to split them.
- Check before committing: `git status` and `git diff --staged`.

## What `git commit` does
It saves everything in the staging area as one permanent snapshot with a message.

## Why one commit for all instead of one commit per file?
- A commit should be **one logical change** ("add login form"), not one file.
- Per-file commits leave history in states where the project doesn't work, so `git revert`, `git bisect` and code review get painful.
- It's easier to undo one feature with one commit.
- Rule of thumb: one purpose = one commit. Unrelated work = separate commits. A file count has no bearing on it.

## Commands
```
git status
git add .
git commit -m "describe the change"
git log --oneline
```
