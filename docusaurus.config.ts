import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import clearCacheBeforeStartPlugin from './plugins/clearCacheBeforeStart';
import rehypeWrapTables from './plugins/rehypeWrapTables.mjs';
import createFeedItems from './plugins/createFeedItems.mjs';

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

  clientModules: [require.resolve('./src/clientModules/diagramZoom.ts')],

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
            'Quality Engineering strategy, test automation, testing at scale, and AI quality perspectives for engineering leaders.',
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

  plugins: [clearCacheBeforeStartPlugin],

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
        {to: '/strategy', label: 'Strategy', position: 'left'},
        {to: '/automation', label: 'Automation', position: 'left'},
        {to: '/scale', label: 'Scale', position: 'left'},
        {to: '/ai-quality', label: 'AI Quality', position: 'left'},
        {to: '/playbooks', label: 'Playbooks', position: 'left'},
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
            {label: 'Strategy', to: '/strategy'},
            {label: 'Automation', to: '/automation'},
            {label: 'Scale', to: '/scale'},
            {label: 'AI Quality', to: '/ai-quality'},
            {label: 'Playbooks', to: '/playbooks'},
          ],
        },
        {
          title: 'Explore',
          items: [
            {label: 'Insights', to: '/insights'},
            {label: 'Advisory', to: '/advisory'},
            {label: 'About', to: '/about'},
            {label: 'Insights', to: '/insights'},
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
