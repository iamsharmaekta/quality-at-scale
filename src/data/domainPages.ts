import {aiAssurancePages} from '@site/src/data/pages/aiAssurance';
import {automationPages} from '@site/src/data/pages/automation';
import {engineeringExcellencePages} from '@site/src/data/pages/engineeringExcellence';
import type {DomainPageConfig} from '@site/src/data/domainPageTypes';

export type {
  DomainCoverageArea,
  DomainPageConfig,
  DomainPageKind,
  DomainPrinciple,
} from '@site/src/data/domainPageTypes';

export const engineeringExcellenceNav = [
  {label: 'Overview', href: '/engineering-excellence'},
  {
    label: 'Engineering Strategy & Leadership',
    href: '/engineering-excellence/engineering-strategy-leadership',
  },
  {
    label: 'Quality Engineering Strategy',
    href: '/engineering-excellence/quality-engineering-strategy',
  },
  {
    label: 'Engineering Operating Models',
    href: '/engineering-excellence/engineering-operating-models',
  },
  {
    label: 'Quality Governance & Risk',
    href: '/engineering-excellence/quality-governance-risk',
  },
  {
    label: 'Engineering Metrics & Performance',
    href: '/engineering-excellence/engineering-metrics-performance',
  },
  {
    label: 'Release Confidence & Assurance',
    href: '/engineering-excellence/release-confidence-assurance',
  },
];

export const automationNav = [
  {label: 'Overview', href: '/automation'},
  {label: 'Test Automation Strategy', href: '/automation/test-automation-strategy'},
  {label: 'UI Automation', href: '/automation/ui-automation'},
  {label: 'API Automation', href: '/automation/api-automation'},
  {label: 'CI/CD & Continuous Testing', href: '/automation/ci-cd-continuous-testing'},
  {label: 'Automation Frameworks', href: '/automation/automation-frameworks'},
];

export const aiAssuranceNav = [
  {label: 'Overview', href: '/ai-assurance'},
  {label: 'AI Testing Strategy', href: '/ai-assurance/ai-testing-strategy'},
  {label: 'LLM Evaluation & Evals', href: '/ai-assurance/llm-evaluation'},
  {label: 'Agentic AI Testing', href: '/ai-assurance/agentic-ai-testing'},
  {label: 'Prompt Testing', href: '/ai-assurance/prompt-testing'},
  {label: 'AI Reliability & Safety', href: '/ai-assurance/reliability-and-safety'},
];

export const sectionNavs = {
  'engineering-excellence': {label: 'Engineering Excellence', items: engineeringExcellenceNav},
  automation: {label: 'Automation', items: automationNav},
  'ai-assurance': {label: 'AI Assurance', items: aiAssuranceNav},
} as const;

export const domainPages: Record<string, DomainPageConfig> = {
  ...engineeringExcellencePages,
  ...automationPages,
  ...aiAssurancePages,
};
