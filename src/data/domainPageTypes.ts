import type {ContextualBackLinkConfig} from '@site/src/data/contextualBackLinks';

export type DomainCoverageArea = {
  title: string;
  description: string;
  to?: string;
};

export type DomainPrinciple = {
  title: string;
  description: string;
};

export type DomainPageKind = 'pillar' | 'topic';

export type DomainPageConfig = {
  id: string;
  path: string;
  kind: DomainPageKind;
  title: string;
  subtitle: string;
  introParagraphs: string[];
  meaningHeading?: string;
  meaningParagraphs?: string[];
  whyItMatters: string[];
  coverageAreas: DomainCoverageArea[];
  principles?: DomainPrinciple[];
  enterprisePerspective: string[];
  articleTagIds?: string[];
  articleSlugs?: string[];
  ctaText?: string;
  backLink?: ContextualBackLinkConfig;
  sectionNav: 'engineering-excellence' | 'automation' | 'ai-assurance';
  parentPath?: string;
  parentLabel?: string;
};
