---
name: verify-before-commit
description: Checks to run before committing any change to the Uai!rrior site. Use before every commit.
---

1. `bun run format`
2. `bun run check`
3. `bun run lint`
4. `bun run build` (also fails on spam terms, unknown domains and broken links or images)
5. `bun run preview`, then look at what you changed in English and Portuguese, at about 375px and 1440px wide.
   Tab through it with the keyboard.
6. `git status`: no `.env`, backups or unused images. Then commit using Conventional Commits.
