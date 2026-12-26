export type AdvisoryService = {
  icon: string;
  title: string;
  description: string;
};

export type CaseStudyDomain = 'banking' | 'transformation' | 'automation' | 'distributed';

export type AdvisoryCaseStudy = {
  title: string;
  outcome: string;
  domain: CaseStudyDomain;
};

export type AdvisoryEngagementModel = {
  title: string;
  description: string;
};

export const servicesLead =
  'I advise technology and Quality Engineering leaders when quality strategy, automation, and release confidence must hold up across regulated delivery, distributed teams, and production.';

export const servicesWhenToEngage =
  'Engage when QA is still treated as a late-stage activity, automation is fragmented, or release confidence depends on heroics rather than an operating model.';

export const servicesProofOutcomes: string[] = [
  'Leads a distributed team of 50+ Quality Engineers across Australia, India, and Vietnam',
  'Supports 15+ Agile squads across customer-facing and enterprise technology platforms',
  '14+ years in Quality Engineering, automation, and technology transformation',
];

export const advisoryServices: AdvisoryService[] = [
  {
    icon: '▣',
    title: 'Quality Engineering strategy and operating models',
    description:
      'When quality is still organised as a downstream QA function, I help set the strategy, governance, and operating model so quality is owned across the delivery lifecycle.',
  },
  {
    icon: '⚙',
    title: 'Automation strategy and CI/CD adoption',
    description:
      'I help leadership move from isolated automation effort to CI/CD-aligned practices that improve release readiness and confidence in software changes.',
  },
  {
    icon: '◎',
    title: 'Release confidence, metrics, and executive reporting',
    description:
      'I work with leaders on delivery metrics, governance frameworks, and executive reporting so release decisions are based on evidence rather than optimism.',
  },
  {
    icon: '⬡',
    title: 'Distributed Quality Engineering leadership',
    description:
      'I advise on multi-region team leadership, vendor partnerships, and offshore delivery so engineering standards stay consistent across locations.',
  },
];

export const approachIntro =
  'I start with the delivery problem, the risk, and the operating constraints before recommending tools or frameworks. Quality Engineering has to survive production, audit, and distributed execution. Every engagement balances speed with governance, especially in banking and other regulated environments.';

export const approachPrinciples: string[] = [
  'Treat quality as an engineering capability, not a final inspection step',
  'Build operating models that squads can run, not slide-ware that sits above delivery',
  'Use automation and CI/CD to increase release confidence',
  'Make delivery metrics and executive reporting part of the quality system',
  'Lead distributed teams through clear standards, coaching, and accountability',
  'Keep risk, compliance, and operational resilience in the conversation from the start',
];

export const caseStudiesIntro =
  'Representative scope from Quality Engineering leadership across banking and enterprise delivery.';

export const advisoryCaseStudies: AdvisoryCaseStudy[] = [
  {
    title: 'Distributed Quality Engineering leadership',
    outcome:
      'Leads a team of 50+ Quality Engineers across Australia, India, and Vietnam, supporting 15+ Agile squads',
    domain: 'distributed',
  },
  {
    title: 'Banking Quality Engineering strategy',
    outcome:
      'Owns Quality Engineering strategy, governance frameworks, delivery metrics, and executive reporting for a complex banking technology portfolio',
    domain: 'banking',
  },
  {
    title: 'Automation and CI/CD adoption',
    outcome:
      'Drives automation strategy and CI/CD adoption to improve delivery efficiency, release readiness, and confidence in software changes',
    domain: 'automation',
  },
  {
    title: 'Enterprise transformation programs',
    outcome:
      'Led Quality Engineering, automation, and release management across large-scale transformation programs in banking, telecommunications, utilities, mining, and government',
    domain: 'transformation',
  },
];

export const caseStudyDomainLabels: Record<CaseStudyDomain, string> = {
  banking: 'Banking',
  transformation: 'Transformation',
  automation: 'Automation',
  distributed: 'Distributed delivery',
};

export const advisoryEngagementModels: AdvisoryEngagementModel[] = [
  {
    title: 'Quality strategy reviews',
    description:
      'Structured assessment of Quality Engineering strategy, operating model, and release governance, with practical recommendations',
  },
  {
    title: 'Automation and CI/CD workshops',
    description:
      'Align engineering, Quality Engineering, and delivery leaders on automation scope, ownership, and pipeline integration',
  },
  {
    title: 'Fractional Quality Engineering leadership',
    description:
      'Embedded leadership support for teams building quality strategy, capability, and release confidence',
  },
  {
    title: 'Capability uplift',
    description:
      'Coaching for Quality Engineering leaders and practitioners on governance, automation, and distributed delivery',
  },
];

export const advisoryCtaText =
  'I advise on Quality Engineering strategy, automation, and release confidence. Tell me your context and we can decide if a short conversation is useful.';

export const contactIntro =
  'Interested in advisory work, speaking, or a Quality Engineering conversation? Reach out with your context.';

export const contactLocation =
  'Based in Melbourne, Australia. Delivery experience across Australia, the UAE, and India.';

export const advisoryEmail = 'iamsharmaekta@outlook.com';

export const advisoryLinkedInUrl = 'https://www.linkedin.com/in/iamsharmaekta/';
