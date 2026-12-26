export type BackgroundTimelineMeta = {
  yearStart: number;
  yearEnd: number | null;
  org: string;
  tier: 'engineering' | 'senior' | 'architect' | 'enterprise';
};

export type BackgroundEntry = {
  period: string;
  role: string;
  context: string;
  highlights: string[];
  timeline: BackgroundTimelineMeta;
};

export type CredentialIssuerKey =
  | 'pmi'
  | 'istqb'
  | 'aws'
  | 'jenkins'
  | 'chartered-banker'
  | 'mbs';

export const credentialIssuerOrder: CredentialIssuerKey[] = [
  'pmi',
  'istqb',
  'aws',
  'jenkins',
  'chartered-banker',
  'mbs',
];

export const credentialIssuers: Record<
  CredentialIssuerKey,
  {name: string; logo?: string}
> = {
  pmi: {name: 'Project Management Institute'},
  istqb: {name: 'ISTQB'},
  aws: {name: 'Amazon Web Services (AWS)'},
  jenkins: {name: 'Jenkins'},
  'chartered-banker': {name: 'The Chartered Banker Institute'},
  mbs: {name: 'Melbourne Business School'},
};

export type CredentialArea = 'leadership' | 'quality' | 'cloud' | 'banking';

export type CredentialTabId = 'all' | CredentialArea;

export const credentialTabs: {id: CredentialTabId; label: string}[] = [
  {id: 'all', label: 'All'},
  {id: 'leadership', label: 'Leadership'},
  {id: 'quality', label: 'Quality'},
  {id: 'cloud', label: 'Cloud'},
  {id: 'banking', label: 'Banking'},
];

export type CredentialStatus = 'current' | 'historical';

export type Credential = {
  title: string;
  issuerKey: CredentialIssuerKey;
  area: CredentialArea;
  status: CredentialStatus;
  issued?: string;
  expires?: string;
  credentialId?: string;
};

export function getCredentialsByTab(
  tab: CredentialTabId,
  status?: CredentialStatus,
): Credential[] {
  return credentials.filter((credential) => {
    if (tab !== 'all' && credential.area !== tab) {
      return false;
    }

    if (status && credential.status !== status) {
      return false;
    }

    return true;
  });
}

export const careerHighlights: string[] = [
  '14+ years in Quality Engineering and technology transformation',
  'Leads a distributed team of 50+ Quality Engineers across Australia, India, and Vietnam',
  'Supports 15+ Agile squads across customer-facing and enterprise technology platforms',
  'Owns Quality Engineering strategy, governance frameworks, delivery metrics, and executive reporting',
  'Uses automation strategy and CI/CD adoption to improve release readiness and confidence in software changes',
  'Partners with Platform Engineering and Site Reliability Engineering on platform resilience and production stability',
];

export const leadershipScale: string[] = [
  '14+ years',
  '50+ Quality Engineers',
  '15+ Agile squads',
  'Australia, India, and Vietnam',
];

export const leadershipImpact: string[] = [
  'Leads 50+ Quality Engineers across Australia, India, and Vietnam, supporting 15+ Agile squads',
  'Owns Quality Engineering strategy, governance, delivery metrics, and executive reporting',
  'Uses automation strategy and CI/CD adoption to improve release readiness',
  'Partners with Platform Engineering and Site Reliability Engineering on resilience and production stability',
  'At Accenture, led Quality Engineering and release management across transformation programs in banking, telecommunications, utilities, mining, and government',
];

export const backgroundEntries: BackgroundEntry[] = [
  {
    period: 'Sep 2021 – Present',
    role: 'Engineering Manager – Quality Engineering & Strategy',
    context: 'National Australia Bank (NAB), Melbourne',
    timeline: {yearStart: 2021, yearEnd: null, org: 'NAB', tier: 'enterprise'},
    highlights: [
      'Lead Quality Engineering strategy, team capability, and delivery excellence across a complex banking technology portfolio',
      'Lead a distributed team of 50+ Quality Engineers across Australia, India, and Vietnam, supporting 15+ Agile squads',
      'Own Quality Engineering strategy, governance frameworks, delivery metrics, and executive reporting',
      'Use automation strategy and CI/CD adoption to improve delivery efficiency, release readiness, and confidence in software changes',
      'Partner with senior technology and business leaders to align engineering practices with customer outcomes, business priorities, and risk requirements',
      'Collaborate with Platform Engineering and Site Reliability Engineering teams to strengthen platform resilience, production stability, and operational performance',
      'Build high-performing engineering teams through coaching, succession planning, capability development, and leadership mentoring',
      'Lead vendor partnerships and distributed delivery models across locations',
    ],
  },
  {
    period: 'Mar 2018 – Sep 2021',
    role: 'Associate Manager – Quality Engineering & Automation',
    context: 'Accenture Australia, Melbourne',
    timeline: {yearStart: 2018, yearEnd: 2021, org: 'Accenture', tier: 'architect'},
    highlights: [
      'Led Quality Engineering and release management across large-scale transformation programs',
      'Managed distributed teams delivering projects across banking, telecommunications, utilities, mining, and government sectors',
      'Built team capability through coaching, mentoring, and performance development',
      'Developed test strategies, risk assessments, and release readiness plans for enterprise programs',
      'Supported cloud migration and technology modernisation initiatives',
      'Delivered automation solutions using Selenium, Cucumber, REST Assured, Jenkins, and CI/CD pipelines',
    ],
  },
  {
    period: 'Sep 2017 – Mar 2018',
    role: 'Senior Analyst – Quality Engineering & Automation',
    context: 'Knosys, Greater Melbourne Area',
    timeline: {yearStart: 2017, yearEnd: 2018, org: 'Knosys', tier: 'senior'},
    highlights: [
      'Developed automation solutions for enterprise knowledge management platforms',
      'Improved regression efficiency through automation frameworks',
      'Supported release quality through close collaboration with delivery teams',
    ],
  },
  {
    period: 'Sep 2016 – Jun 2017',
    role: 'Software Engineer – Quality Engineering',
    context: 'EAM RFID Solutions, Dubai, UAE',
    timeline: {yearStart: 2016, yearEnd: 2017, org: 'EAM', tier: 'senior'},
    highlights: [
      'Led quality assurance for enterprise RFID and asset management platforms across web, desktop, and mobile',
      'Implemented Selenium, Cucumber, Git, and Jenkins-based automation frameworks',
      'Partnered with customers and product teams to deliver high-quality enterprise solutions',
      'Delivered functional, integration, and system testing while ensuring hardware-software reliability',
    ],
  },
  {
    period: 'Sep 2014 – Mar 2016',
    role: 'Software Engineer – Quality Engineering',
    context: 'Markit, Gurugram, India',
    timeline: {yearStart: 2014, yearEnd: 2016, org: 'Markit', tier: 'engineering'},
    highlights: [
      'Delivered quality assurance across enterprise financial services and software platforms',
      'Developed expertise in functional testing, automation, Agile delivery, and release management',
    ],
  },
  {
    period: 'Jun 2013 – Aug 2014',
    role: 'Software Engineer – Quality Engineering',
    context: 'GlobalLogic, Noida, India',
    timeline: {yearStart: 2013, yearEnd: 2014, org: 'GlobalLogic', tier: 'engineering'},
    highlights: [
      'Delivered quality assurance across enterprise financial services and software platforms',
      'Developed expertise in functional testing, automation, Agile delivery, and release management',
    ],
  },
  {
    period: 'Aug 2012 – Jun 2013',
    role: 'Engineer – Quality Engineering',
    context: 'Jade Global, Noida, India',
    timeline: {yearStart: 2012, yearEnd: 2013, org: 'Jade Global', tier: 'engineering'},
    highlights: [
      'Delivered quality assurance across enterprise financial services and software platforms',
      'Developed expertise in functional testing, automation, Agile delivery, and release management',
    ],
  },
  {
    period: 'Jun 2012 – Aug 2012',
    role: 'Engineering Trainee',
    context: 'Enabledoc, Noida, India',
    timeline: {yearStart: 2012, yearEnd: 2012, org: 'Enabledoc', tier: 'engineering'},
    highlights: [],
  },
];

export const credentials: Credential[] = [
  {
    title: 'Project Management Professional (PMP®)',
    issuerKey: 'pmi',
    area: 'leadership',
    status: 'current',
  },
  {
    title: 'ISTQB Foundation, Advanced & Agile',
    issuerKey: 'istqb',
    area: 'quality',
    status: 'current',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuerKey: 'aws',
    area: 'cloud',
    status: 'current',
  },
  {
    title: 'Certified Jenkins Engineer',
    issuerKey: 'jenkins',
    area: 'quality',
    status: 'current',
    issued: '2022',
  },
  {
    title: 'Professional Banking Fundamentals',
    issuerKey: 'chartered-banker',
    area: 'banking',
    status: 'current',
    issued: 'Mar 2023',
  },
  {
    title: 'Women in Leadership',
    issuerKey: 'mbs',
    area: 'leadership',
    status: 'current',
  },
];

export const linkedInProfileUrl = 'https://www.linkedin.com/in/iamsharmaekta/';

export const profilePhotoUrl = '/img/ekta-sharma-profile.jpg';

export const profileName = 'Ekta Sharma';

export const profileHeroBio =
  'I help enterprises build Quality Engineering practices, operating models, and release confidence that hold up across complex delivery environments.';

export const profileCardBio =
  'Engineering Manager – Quality Engineering & Strategy. Quality Engineering leadership for strategy, governance, and release confidence in regulated banking.';
