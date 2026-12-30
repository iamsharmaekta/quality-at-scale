import fs from 'node:fs';
import path from 'node:path';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import rehypeWrapTables from './plugins/rehypeWrapTables.mjs';
import createFeedItems from './plugins/createFeedItems.mjs';

const INSIGHTS_DIR = path.join(process.cwd(), 'docs/insights');
const INSIGHT_FILENAME = /^(\d{4})-(\d{2})-(\d{2})-(.+)\.mdx?$/;
const DRAFT_FLAG = /^draft:\s*(true|True|TRUE)\s*$/m;
const UNLISTED_FLAG = /^unlisted:\s*(true|True|TRUE)\s*$/m;

function insightSlugFromPath(filePath: string): string | undefined {
  const normalized = filePath.replace(/\\/g, '/');
  if (!normalized.includes('/docs/insights/')) {
    return undefined;
  }

  const filename = normalized.split('/').pop() ?? '';
  const dated = filename.match(INSIGHT_FILENAME);
  if (dated) {
    return dated[4];
  }

  return filename.replace(/\.mdx?$/, '') || undefined;
}

function datedInsightRedirects(): Array<{from: string; to: string}> {
  if (!fs.existsSync(INSIGHTS_DIR)) {
    return [];
  }

  return fs.readdirSync(INSIGHTS_DIR).flatMap((filename) => {
    const dated = filename.match(INSIGHT_FILENAME);
    if (!dated) {
      return [];
    }

    const raw = fs.readFileSync(path.join(INSIGHTS_DIR, filename), 'utf8');
    if (DRAFT_FLAG.test(raw) || UNLISTED_FLAG.test(raw)) {
      return [];
    }

    const [, year, month, day, slug] = dated;
    return [
      {
        from: `/insights/${year}/${month}/${day}/${slug}`,
        to: `/insights/${slug}`,
      },
    ];
  });
}

const config: Config = {
  title: 'Ekta Sharma',
  tagline: 'Engineering Quality. Building Confidence at Scale.',
  favicon: 'img/favicon.svg',

  url: 'https://ektasharma.dev',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'iamsharmaekta',
  projectName: 'quality-at-scale',
  deploymentBranch: 'gh-pages',

  clientModules: [
    require.resolve('./src/clientModules/diagramZoom.ts'),
    require.resolve('./src/clientModules/datedInsightRedirect.ts'),
  ],

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs/library',
          routeBasePath: 'library',
          sidebarPath: false,
        },
        blog: {
          path: 'docs/insights',
          showReadingTime: true,
          blogTitle: 'Insights',
          blogDescription:
            'Engineering Excellence, automation, and AI Assurance perspectives for engineering leaders.',
          blogSidebarCount: 0,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            createFeedItems,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'ignore',
          routeBasePath: 'insights',
          postsPerPage: 10,
          sortPosts: 'descending',
          rehypePlugins: [rehypeWrapTables],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    './plugins/clearCacheBeforeStart.mjs',
    './plugins/assertNoDraftsInBuild.mjs',
    './plugins/insightCatalog.mjs',
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: datedInsightRedirects(),
      },
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        indexDocs: true,
        indexBlog: true,
        docsRouteBasePath: ['library'],
        docsPluginIdForPreferredVersion: 'default',
        blogRouteBasePath: ['insights'],
        blogDir: ['docs/insights'],
      },
    ],
  ],
  markdown: {
    mermaid: true,
    parseFrontMatter: async (params) => {
      const result = await params.defaultParseFrontMatter(params);
      if (result.frontMatter.slug) {
        return result;
      }

      const slug = insightSlugFromPath(params.filePath);
      if (slug) {
        result.frontMatter.slug = `/${slug}`;
      }

      return result;
    },
  },

  themeConfig: {
    image: 'img/ekta-sharma-profile.jpg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      style: 'dark',
      hideOnScroll: false,
      logo: {
        alt: 'Ekta Sharma',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: '/engineering-excellence',
          label: 'Engineering Excellence',
          position: 'left',
          activeBasePath: '/engineering-excellence',
        },
        {to: '/automation', label: 'Automation', position: 'left', activeBasePath: '/automation'},
        {to: '/ai-assurance', label: 'AI Assurance', position: 'left', activeBasePath: '/ai-assurance'},
        {to: '/insights', label: 'Insights', position: 'left'},
        {to: '/advisory', label: 'Advisory', position: 'left'},
        {to: '/about', label: 'About', position: 'left'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Quality at Scale',
          items: [
            {label: 'Engineering Excellence', to: '/engineering-excellence'},
            {
              label: 'Engineering Strategy & Leadership',
              to: '/engineering-excellence/engineering-strategy-leadership',
            },
            {label: 'Automation', to: '/automation'},
            {label: 'AI Assurance', to: '/ai-assurance'},
            {
              label: 'Release Confidence & Assurance',
              to: '/engineering-excellence/release-confidence-assurance',
            },
          ],
        },
        {
          title: 'Explore',
          items: [
            {label: 'Insights', to: '/insights'},
            {label: 'Advisory', to: '/advisory'},
            {label: 'About', to: '/about'},
          ],
        },
        {
          title: 'Connect',
          items: [
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/iamsharmaekta/',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/iamsharmaekta/quality-at-scale',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Ekta Sharma.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    mermaid: {
      theme: {light: 'default', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
