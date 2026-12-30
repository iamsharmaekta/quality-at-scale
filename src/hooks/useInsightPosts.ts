import {usePluginData} from '@docusaurus/useGlobalData';

export type InsightPost = {
  title: string;
  description: string;
  permalink: string;
  date: string;
  tags: string[];
  draft: boolean;
};

type InsightCatalog = {
  posts: InsightPost[];
  tagPermalinks: string[];
};

function useInsightCatalog(): InsightCatalog {
  return usePluginData('insight-catalog') as InsightCatalog;
}

export function useInsightPosts(): InsightPost[] {
  return useInsightCatalog().posts ?? [];
}

export function useInsightTagPermalinks(): Set<string> {
  return new Set(useInsightCatalog().tagPermalinks ?? []);
}

export function postsForTagIds(posts: InsightPost[], tagIds: string[]): InsightPost[] {
  const wanted = new Set(tagIds);
  return posts.filter((post) => post.tags.some((tag) => wanted.has(tag)));
}

function slugFromPermalink(permalink: string): string {
  return permalink.split('/').filter(Boolean).pop() ?? '';
}

export function postsForDomain(
  posts: InsightPost[],
  options: {articleTagIds?: string[]; articleSlugs?: string[]},
): InsightPost[] {
  // The insight catalog already omits drafts from production builds.
  // Local preview includes drafts, so Related Insights can be reviewed before publish.
  const matched = new Map<string, InsightPost>();

  if (options.articleSlugs?.length) {
    const slugs = new Set(options.articleSlugs);
    for (const post of posts) {
      if (slugs.has(slugFromPermalink(post.permalink))) {
        matched.set(post.permalink, post);
      }
    }
  }

  if (options.articleTagIds?.length) {
    for (const post of postsForTagIds(posts, options.articleTagIds)) {
      matched.set(post.permalink, post);
    }
  }

  return [...matched.values()].sort(
    (left, right) => right.date.localeCompare(left.date) || left.title.localeCompare(right.title),
  );
}
