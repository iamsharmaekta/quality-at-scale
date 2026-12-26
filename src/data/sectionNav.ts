export const aboutSubtitle =
  'Quality Engineering and Testing Transformation Leader: strategy, automation, and release confidence across complex enterprise environments.';

export const advisorySubtitle =
  'Advisory for technology leaders who need Quality Engineering practices that hold up in regulated delivery, distributed teams, and production.';

export const aboutTabs = [
  {id: 'about', label: 'About'},
  {id: 'work', label: 'Work'},
  {id: 'background', label: 'Background'},
  {id: 'credentials', label: 'Credentials'},
] as const;

export type AboutTabId = (typeof aboutTabs)[number]['id'];

export const advisoryTabs = [
  {id: 'services', label: 'Services'},
  {id: 'approach', label: 'Approach'},
  {id: 'case-studies', label: 'Case Studies'},
  {id: 'engagement', label: 'Engagement'},
  {id: 'contact', label: 'Contact'},
] as const;

export type AdvisoryTabId = (typeof advisoryTabs)[number]['id'];
