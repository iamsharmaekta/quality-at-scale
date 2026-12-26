import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const CONTENT_DIRS = ['docs/insights', 'docs/library'];
const TEXT_EXTENSIONS = new Set(['.html', '.xml', '.json', '.js', '.txt', '.css']);
const DRAFT_FLAG = /^draft:\s*(true|True|TRUE)\s*$/m;
const DRAFT_BADGE = 'aria-label="Draft article"';
const DRAFT_BODY_MARKER = 'The article is still a draft. Keep it here until it is ready to publish.';

function walkFiles(dir, files = []) {
  if (!fs.existsSync(dir)) {
    return files;
  }

  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, files);
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

function parseFrontMatter(raw) {
  if (!raw.startsWith('---')) {
    return {};
  }

  const end = raw.indexOf('\n---', 3);
  if (end === -1) {
    return {};
  }

  const block = raw.slice(3, end);
  const title = block.match(/^title:\s*(.+)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  const slug = block.match(/^slug:\s*(.+)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  return {
    title,
    slug,
    draft: DRAFT_FLAG.test(block),
  };
}

function slugFromMarkdownPath(relativePath) {
  const parsed = path.parse(relativePath);
  const base = parsed.name === 'index' ? path.basename(parsed.dir) : parsed.name;
  return base.replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

function normalizeSlug(slug) {
  return slug.replace(/^\/+|\/+$/g, '');
}

function collectDrafts(siteDir) {
  const drafts = [];

  for (const contentDir of CONTENT_DIRS) {
    const absoluteDir = path.join(siteDir, contentDir);
    for (const filePath of walkFiles(absoluteDir)) {
      if (!/\.mdx?$/.test(filePath)) {
        continue;
      }

      const raw = fs.readFileSync(filePath, 'utf8');
      const frontMatter = parseFrontMatter(raw);
      if (!frontMatter.draft) {
        continue;
      }

      const relativePath = path.relative(absoluteDir, filePath);
      const slug = normalizeSlug(frontMatter.slug || slugFromMarkdownPath(relativePath));
      const routeBase = contentDir.endsWith('insights') ? '/insights' : '/library';
      drafts.push({
        filePath,
        title: frontMatter.title,
        slug,
        permalink: `${routeBase}/${slug}`,
        htmlFile: path.join(routeBase.slice(1), `${slug}.html`),
      });
    }
  }

  return drafts;
}

function collectBuildText(outDir) {
  return walkFiles(outDir)
    .filter((filePath) => TEXT_EXTENSIONS.has(path.extname(filePath)))
    .map((filePath) => ({
      filePath,
      relativePath: path.relative(outDir, filePath),
      contents: fs.readFileSync(filePath, 'utf8'),
    }));
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function draftUrlPattern(draft) {
  const slug = escapeRegExp(draft.slug);
  if (draft.permalink.startsWith('/insights/')) {
    return new RegExp(`/insights/(?:\\d{4}/\\d{2}/\\d{2}/)?${slug}(?:/|$|["'#?\\s<])`);
  }

  return new RegExp(`${escapeRegExp(draft.permalink)}(?:/|$|["'#?\\s<])`);
}

function draftPathPattern(draft) {
  const slug = escapeRegExp(draft.slug);
  if (draft.permalink.startsWith('/insights/')) {
    return new RegExp(`(?:^|/)insights/(?:\\d{4}/\\d{2}/\\d{2}/)?${slug}(?:\\.html|/|$)`);
  }

  return new RegExp(`(?:^|/)${escapeRegExp(draft.htmlFile)}$`);
}

export function findDraftLeaks(siteDir, outDir) {
  const drafts = collectDrafts(siteDir);
  const buildFiles = collectBuildText(outDir);
  const leaks = [];

  for (const draft of drafts) {
    const urlPattern = draftUrlPattern(draft);
    const pathPattern = draftPathPattern(draft);

    for (const file of buildFiles) {
      if (pathPattern.test(file.relativePath) || urlPattern.test(file.contents)) {
        leaks.push(`${draft.permalink} appears in ${file.relativePath}`);
      }
    }
  }

  for (const file of buildFiles) {
    if (file.contents.includes(DRAFT_BADGE)) {
      leaks.push(`Draft badge markup appears in ${file.relativePath}`);
    }
    if (file.contents.includes(DRAFT_BODY_MARKER)) {
      leaks.push(`Draft article body appears in ${file.relativePath}`);
    }
  }

  return [...new Set(leaks)];
}

export function assertNoDraftsInBuild({siteDir, outDir}) {
  const leaks = findDraftLeaks(siteDir, outDir);
  if (leaks.length > 0) {
    throw new Error(
      `Draft pages must never be published to the live site.\n- ${leaks.join('\n- ')}`,
    );
  }
}

/** @returns {import('@docusaurus/types').Plugin} */
export default function assertNoDraftsInBuildPlugin(context) {
  return {
    name: 'assert-no-drafts-in-build',
    async postBuild({outDir}) {
      assertNoDraftsInBuild({siteDir: context.siteDir, outDir});
      console.log('[drafts] Production build contains no draft pages.');
    },
  };
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  const siteDir = process.cwd();
  const outDir = path.join(siteDir, 'build');
  try {
    assertNoDraftsInBuild({siteDir, outDir});
    console.log('[drafts] Production build contains no draft pages.');
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
