import fs from 'node:fs';
import path from 'node:path';

const INSIGHTS_DIR = 'docs/insights';
const DRAFT_FLAG = /^draft:\s*(true|True|TRUE)\s*$/m;
const UNLISTED_FLAG = /^unlisted:\s*(true|True|TRUE)\s*$/m;

function parseScalar(block, key) {
  const match = block.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  if (!match) {
    return undefined;
  }

  return match[1].trim().replace(/^['"]|['"]$/g, '');
}

function parseTags(block) {
  const lines = block.split('\n');
  const tags = [];
  let inTags = false;

  for (const line of lines) {
    if (/^tags:\s*$/.test(line)) {
      inTags = true;
      continue;
    }

    if (inTags) {
      const item = line.match(/^\s+-\s+(.+)$/);
      if (item) {
        tags.push(item[1].trim().replace(/^['"]|['"]$/g, ''));
        continue;
      }
      break;
    }
  }

  return tags;
}

function parseFrontMatter(raw) {
  if (!raw.startsWith('---')) {
    return {tags: []};
  }

  const end = raw.indexOf('\n---', 3);
  if (end === -1) {
    return {tags: []};
  }

  const block = raw.slice(3, end);
  return {
    title: parseScalar(block, 'title'),
    description: parseScalar(block, 'description'),
    slug: parseScalar(block, 'slug'),
    date: parseScalar(block, 'date'),
    tags: parseTags(block),
    draft: DRAFT_FLAG.test(block),
    unlisted: UNLISTED_FLAG.test(block),
  };
}

function dateFromFilename(filename) {
  const match = filename.match(/^(\d{4}-\d{2}-\d{2})-/);
  return match?.[1];
}

function slugFromFilename(filename) {
  return filename.replace(/\.mdx?$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

function permalinkFor(slug) {
  return `/insights/${slug.replace(/^\/+|\/+$/g, '')}`;
}

function collectInsights(siteDir, includeDrafts) {
  const insightsDir = path.join(siteDir, INSIGHTS_DIR);
  if (!fs.existsSync(insightsDir)) {
    return {posts: [], tagPermalinks: []};
  }

  const posts = [];

  for (const entry of fs.readdirSync(insightsDir, {withFileTypes: true})) {
    if (!entry.isFile() || !/\.mdx?$/.test(entry.name) || entry.name === 'authors.yml') {
      continue;
    }

    const raw = fs.readFileSync(path.join(insightsDir, entry.name), 'utf8');
    const frontMatter = parseFrontMatter(raw);
    if (frontMatter.unlisted) {
      continue;
    }
    if (frontMatter.draft && !includeDrafts) {
      continue;
    }

    const date = (frontMatter.date ?? dateFromFilename(entry.name) ?? '').slice(0, 10);
    const slug = frontMatter.slug ?? slugFromFilename(entry.name);
    if (!date || !frontMatter.title) {
      continue;
    }

    posts.push({
      title: frontMatter.title,
      description: frontMatter.description ?? '',
      permalink: permalinkFor(slug),
      date,
      tags: frontMatter.tags,
      draft: Boolean(frontMatter.draft),
    });
  }

  posts.sort((left, right) => right.date.localeCompare(left.date) || left.title.localeCompare(right.title));

  const tagPermalinks = [...new Set(posts.flatMap((post) => post.tags))].map(
    (tag) => `/insights/tags/${tag}`,
  );

  return {posts, tagPermalinks};
}

function isProductionBuild() {
  return process.argv.includes('build') || process.argv.includes('deploy');
}

/** @returns {import('@docusaurus/types').Plugin} */
export default function insightCatalogPlugin(context) {
  return {
    name: 'insight-catalog',
    async loadContent() {
      return collectInsights(context.siteDir, !isProductionBuild());
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData(content);
    },
  };
}
