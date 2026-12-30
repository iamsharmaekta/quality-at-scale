# quality-at-scale

This is the project for the personal site and Quality Engineering publication at [ektasharma.dev](https://ektasharma.dev).

Follow the steps below in order to preview the site, build it, or publish it. Copy each command, paste it into Terminal, then press **Enter**.

| What you want to do | Command |
| --- | --- |
| Install the project (first time, or after pulling new code) | `npm install` |
| Preview the site on this computer | `npm start` |
| Create the production version of the site | `npm run build` |
| Preview the production version | `npm run serve` |
| Publish the site to [ektasharma.dev](https://ektasharma.dev) | `npm run deploy` |

**Source code** lives on the `main` branch. **The live website** is published from the `gh-pages` branch (GitHub Pages).

---

## Before you start (one-time setup)

Do this once on the computer you will use. After that, you can skip to [Everyday steps](#everyday-steps).

### 1. Install Node.js

Node.js is the program that runs this site on your computer. This project needs **Node.js 20 or newer**. npm is included with Node.js.

1. Open [https://nodejs.org](https://nodejs.org).
2. Download the **LTS** version (the button that says it is recommended for most users).
3. Open the downloaded file and follow the installer. Keep the default options.
4. When it finishes, **close Terminal completely** and open it again so it can find Node.js.

To confirm it worked, paste this and press Enter:

```bash
node -v
```

You should see a version number such as `v20.19.0` or `v22.14.0`. The number after `v` must be **20 or higher**.

Then paste this:

```bash
npm -v
```

You should see a version number such as `10.8.2`.

If either command says `command not found`, install Node.js, then quit and reopen Terminal.

### 2. Install Git

Git is the program that downloads this project and later publishes the live site.

On a Mac, paste this:

```bash
git --version
```

If you see a version number, Git is already installed. If a window asks you to install developer tools, click **Install**, wait until it finishes, then try `git --version` again.

On Windows, install Git from [https://git-scm.com/download/win](https://git-scm.com/download/win), then open a new Terminal and run `git --version`.

### 3. Open Terminal in this project folder

**Terminal** is the window where you type the commands in this guide.

**On a Mac**

1. Press **Command + Space**, type `Terminal`, and press **Enter**.
2. Type `cd ` (the letters c and d, then a space).
3. Drag the `quality-at-scale` folder from Finder into the Terminal window. The folder path will appear after `cd `.
4. Press **Enter**.

**If you are using Cursor**

1. Open this project in Cursor.
2. Open the Terminal panel: **Terminal → New Terminal**.
3. Confirm you are in the project folder by pasting:

```bash
pwd
```

The path should end with `quality-at-scale`.

**On Windows**

1. Open the `quality-at-scale` folder in File Explorer.
2. Click the address bar, type `cmd`, and press **Enter**.
3. Confirm you are in the project folder by pasting `cd` and pressing **Enter**. The path should end with `quality-at-scale`.

You will run every command in this guide from this folder.

### 4. Confirm GitHub access (needed to publish)

Local preview works on this computer by itself. Publishing needs GitHub sign-in as **Ekta Sharma**, using the SSH shortcut named `github.com-ekta`.

To check, paste:

```bash
ssh -T git@github.com-ekta
```

If GitHub asks `Are you sure you want to continue connecting`, type `yes` and press Enter.

A successful check looks similar to:

```text
Hi iamsharmaekta! You've successfully authenticated, but GitHub does not provide shell access.
```

If you see `Permission denied`, `Could not resolve hostname`, or `Host key verification failed`, stop and ask the person who set up this computer. Publishing needs that access to work.

To see how this folder is connected to GitHub, paste:

```bash
git remote -v
```

The address may include `github.com` or `github.com-ekta`. Publishing uses the `github.com-ekta` check above.

---

## Everyday steps

Use these after the one-time setup is done. Always start Terminal **inside** the `quality-at-scale` folder.

### Step 1 — Install the project files

Run this the first time you use the project, and again whenever you download newer code:

```bash
npm install
```

Wait until the command finishes and you see the Terminal prompt again (`%` on a Mac, or a new line ready for typing). The first install can take a few minutes. A `node_modules` folder will appear in the project; that is expected.

You only need to run `npm install` again if:

- this is a new computer
- someone sent you updated project files
- a command fails with a message about a missing package

### Step 2 — Preview the site on this computer

```bash
npm start
```

Leave this Terminal window open. After a short wait you should see a message that the site is running, usually at:

**[http://localhost:3003](http://localhost:3003)**

Open that address in Chrome, Safari, or Edge. This preview stays on your computer. The live site at [ektasharma.dev](https://ektasharma.dev) stays as it is until you publish.

While the preview is running:

- Keep the Terminal window open.
- If you edit a page and save the file, the browser preview usually updates by itself.
- Draft articles **do** appear in this local preview, so you can review them before they go live.

**To stop the preview:** click the Terminal window and press **Control + C**. Wait until the prompt returns. Then you can close the window.

### Step 3 — Build the production site (optional check)

A **build** creates the finished version of the site, the same kind of files that go live. Use this when you want to confirm the site is ready before publishing.

Stop the preview first (**Control + C**), then run:

```bash
npm run build
```

Wait until it finishes. A successful build ends with a message that the production build contains no draft pages, and a `build` folder appears in the project.

To look at that finished version in the browser:

```bash
npm run serve
```

Then open **[http://localhost:3003](http://localhost:3003)** again. Stop it with **Control + C** when you are done.

Draft articles are **left out** of this production build. If a draft appears in the finished files, the build stops and shows an error. That is a safety check.

### Step 4 — Publish the site to ektasharma.dev

Publishing updates the live website. Do this only when you are happy with the local preview.

1. Stop any preview that is still running (**Control + C**).
2. Confirm GitHub access still works (`ssh -T git@github.com-ekta`).
3. Run:

```bash
npm run deploy
```

This command:

1. Builds the production site
2. Leaves out every draft article
3. Uploads the finished site to GitHub as **Ekta Sharma**
4. Makes it available at [ektasharma.dev](https://ektasharma.dev)

Wait until Terminal says the deploy finished and the prompt returns. Then wait **2 to 5 minutes**, open [https://ektasharma.dev](https://ektasharma.dev), and refresh the page. If you still see the old site, refresh again or try a private/incognito window.

The custom domain name is stored in `static/CNAME`. Leave that file as it is.

---

## Draft articles

Insights files can include this line near the top:

```text
draft: true
```

What that means:

- **Local preview (`npm start`):** the draft **is visible**, so you can read and edit it.
- **Build and publish (`npm run build` and `npm run deploy`):** the draft stays **hidden**. The live site at [ektasharma.dev](https://ektasharma.dev) shows only finished articles.

To publish an article later, open the file, delete the `draft: true` line, save, preview locally, then deploy.

To keep an article off the live site, leave `draft: true` in the file.

---

## Where to edit content

| Path | What it is |
| --- | --- |
| `src/pages/` | Home, About, Advisory, Engineering Excellence (`/engineering-excellence` and its topic overviews), Automation (`/automation` and its overview pages), AI Assurance (`/ai-assurance` and its overview pages) |
| `docs/insights/` | Insights articles, shown at `/insights` on the site |
| `static/CNAME` | Custom domain name (`ektasharma.dev`) |
| `static/img/` | Images used on the site |

After you save an edit, use `npm start` to preview it. Use `npm run deploy` only when you want the live site to change.

---

## Optional check for developers

This command checks the site’s TypeScript code. Everyday preview and publish can skip it:

```bash
npm run typecheck
```

If it finishes with no error messages, the check passed.

---

## If something goes wrong

Read the **last few lines** in Terminal. They usually name the problem.

| What you see | What to do |
| --- | --- |
| `command not found: node` or `command not found: npm` | Install Node.js 20 or newer, then **quit and reopen Terminal**. |
| `command not found: git` | Install Git, then reopen Terminal. |
| `npm install` fails | Confirm you are inside the `quality-at-scale` folder (`pwd` on a Mac, `cd` on Windows), then run `npm install` again. You need an internet connection. |
| The browser cannot open `http://localhost:3003` | Confirm `npm start` is still running in Terminal. If it stopped, run `npm start` again. |
| `Something is already running on port 3003` | An earlier preview is still open. Find that Terminal window and press **Control + C**, then start again. |
| `Permission denied (publickey)` during deploy | GitHub access needs to be set up on this computer. Run `ssh -T git@github.com-ekta` and ask for help if it fails. |
| `Could not resolve hostname github.com-ekta` | The GitHub SSH shortcut is missing on this computer. Ask the person who set up this computer to add it, then try publishing again. |
| The build stops and mentions draft pages | A draft article leaked into the production files. Keep `draft: true` on unfinished articles and run `npm run build` again. |
| Deploy finished, but the live site looks unchanged | Wait a few minutes, then refresh [https://ektasharma.dev](https://ektasharma.dev) or open it in a private window. |
| You typed a command in the wrong folder | On a Mac, run `pwd`. On Windows, run `cd`. The path must end with `quality-at-scale`. Use `cd` to move into that folder, then try again. |

If you are stuck, copy the full Terminal message and send it to the person who maintains this project. Include which command you ran.

---

## Quick reminder

1. Open Terminal in the `quality-at-scale` folder.
2. `npm install` if this is the first time, or if the project files changed.
3. `npm start` to preview at [http://localhost:3003](http://localhost:3003).
4. **Control + C** to stop the preview.
5. `npm run deploy` to publish to [ektasharma.dev](https://ektasharma.dev).
6. Wait a few minutes, then refresh the live site.
