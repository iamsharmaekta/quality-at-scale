---
name: checkin-to-main
description: Check in local work to the main branch of quality-at-scale by reviewing changes, committing, and pushing to origin/main. Use when the user asks to check in, checkin, commit, or push to main, or to save source changes on main without publishing the live site.
---

# Check in to main

Use this skill only when the user explicitly asks to check in, commit, or push. Checking in updates source on `main`. It does not publish [ektasharma.dev](https://ektasharma.dev).

## What check-in means here

- Source of truth: `main`
- Remote: `origin` (`git@github.com:iamsharmaekta/quality-at-scale.git`)
- Live site: `gh-pages`, updated only by `npm run deploy`
- Draft Insights may be committed on `main`. They stay hidden on the live site until `draft: true` is removed and the site is deployed.

## Workflow

Copy this checklist and follow it in order:

```
Check-in progress:
- [ ] Confirm the user asked to check in
- [ ] Inspect status, diff, and recent commits
- [ ] Stay on main, or get onto main safely
- [ ] Stage only the intended source files
- [ ] Commit with a message that matches this repo
- [ ] Push to origin/main
- [ ] Verify the branch is clean and up to date
```

### 1. Inspect the repo

Run these in parallel:

```bash
git status
git diff
git diff --staged
git log -8 --oneline
git branch -vv
```

If there is nothing to commit and `main` is already up to date with `origin/main`, stop and say so. Do not create an empty commit.

### 2. Get onto main

This repo checks in on `main`.

- If already on `main`, continue.
- If on another branch, switch to `main` only when that is safe and the user asked to check in to main. Do not discard uncommitted work.
- If `main` has diverged from `origin/main`, pull with rebase only when the working tree is clean or the rebase can proceed without losing work. Never force-push.

### 3. Decide what to commit

Include source the user wants saved: `src/`, `docs/`, `static/`, `plugins/`, config, README, lockfile, and this skill.

Leave out:

- secrets, `.env`, credentials
- `node_modules/`, `build/`, `.docusaurus/`
- unrelated local files the user did not ask to save

If a file looks unrelated or sensitive, ask before staging it.

### 4. Commit

Follow the user's git safety rules:

- Never update git config
- Never skip hooks
- Never amend unless the user asked and amend conditions are already met
- Pass the message with a HEREDOC

Match recent `main` messages: short, specific, and focused on why. Sentence case is fine.

```bash
git add <paths>
git commit -m "$(cat <<'EOF'
Keep About and Work paragraphs in a single reading column.

EOF
)"
```

If a hook fails, fix the issue and create a new commit. Do not amend a failed commit.

### 5. Push to origin/main

Push only after a successful commit, and only because the user asked to check in to main:

```bash
git push origin HEAD:main
```

If the current branch is already `main` and tracks `origin/main`, `git push` is enough.

Do not force-push. If the push is rejected, stop and report the error. Do not rewrite remote history.

If GitHub authentication fails, check:

```bash
ssh -T git@github.com
git remote -v
```

Publishing uses the `github.com-ekta` SSH shortcut. Source check-in uses the existing `origin` remote.

### 6. Verify

```bash
git status
git log -1 --oneline
```

Report the commit hash, message, and whether `main` is up to date with `origin/main`.

## Do not do these as part of check-in

- `npm run deploy` or any update to `gh-pages`
- `git push --force`
- committing when the user did not ask
- publishing draft Insights to the live site

If the user asks to publish the live site, that is a separate deploy, not this check-in.
