export type TagGroupId = 'domain' | 'type';

export interface TagNavItem {
  id: string;
  label: string;
  to: string;
}

export interface TagGroup {
  id: TagGroupId;
  heading: string;
  tags: TagNavItem[];
}

export const TYPE_TAG_IDS = ['pov', 'arch', 'exp'] as const;
export type TypeTagId = (typeof TYPE_TAG_IDS)[number];

export const TYPE_TAG_LABELS: Record<TypeTagId, string> = {
  pov: 'POV',
  arch: 'ARC',
  exp: 'EXP',
};

export const PILLAR_TAG_IDS = [
  'qe-strategy',
  'operating-models',
  'quality-governance',
  'release-confidence',
  'test-automation',
  'ai-quality',
] as const;

export type PillarTagId = (typeof PILLAR_TAG_IDS)[number];

function tagTo(id: string): string {
  return `/insights/tags/${id}`;
}

export const INSIGHT_TAG_GROUPS: TagGroup[] = [
  {
    id: 'domain',
    heading: 'Pillar',
    tags: [
      {id: 'all', label: 'All', to: '/insights'},
      {id: 'qe-strategy', label: 'QE Strategy', to: tagTo('qe-strategy')},
      {id: 'operating-models', label: 'Operating Models', to: tagTo('operating-models')},
      {id: 'quality-governance', label: 'Quality Governance', to: tagTo('quality-governance')},
      {id: 'release-confidence', label: 'Release Confidence', to: tagTo('release-confidence')},
      {id: 'test-automation', label: 'Automation', to: tagTo('test-automation')},
      {id: 'ai-quality', label: 'AI Assurance', to: tagTo('ai-quality')},
    ],
  },
  {
    id: 'type',
    heading: 'Type',
    tags: [
      {id: 'pov', label: 'POV', to: tagTo('pov')},
      {id: 'arch', label: 'ARC', to: tagTo('arch')},
      {id: 'exp', label: 'EXP', to: tagTo('exp')},
    ],
  },
];

export function findTypeTag(tagIds: string[]): TypeTagId | undefined {
  return TYPE_TAG_IDS.find((id) => tagIds.includes(id));
}

export function tagIdFromPermalink(permalink: string): string {
  return permalink.split('/').filter(Boolean).pop() ?? '';
}
