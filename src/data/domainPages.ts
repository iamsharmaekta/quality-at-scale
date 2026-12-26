export type DomainCoverageArea = {
  title: string;
  description: string;
};

export type DomainRelatedPage = {
  title: string;
  description: string;
  to: string;
};

export type DomainPageConfig = {
  id: string;
  path: string;
  title: string;
  subtitle: string;
  whenToUse: string;
  meaningParagraphs: string[];
  coverageAreas: DomainCoverageArea[];
  relatedHeading?: string;
  relatedIntro?: string;
  relatedPages?: DomainRelatedPage[];
  ctaText: string;
};

export const domainPages: Record<string, DomainPageConfig> = {
  strategy: {
    id: 'strategy',
    path: '/strategy',
    title: 'Quality Leadership',
    subtitle:
      'Strategy, operating models, governance, and release confidence for enterprise Quality Engineering.',
    whenToUse:
      'This section will publish leadership notes on strategy, operating models, governance, and how leaders know a release is ready. Articles are forthcoming.',
    meaningParagraphs: [
      'Quality Leadership is the work of making quality a delivery capability: who owns it, how it is governed, and how leaders know a release is ready.',
      'Strategy, operating models, governance, and release confidence have to survive distributed teams and regulated delivery. Automation and AI Assurance sit under this story as capabilities that serve those outcomes.',
    ],
    coverageAreas: [
      {title: 'Quality Engineering strategy', description: 'How quality becomes a delivery capability across the lifecycle.'},
      {title: 'Operating models', description: 'Roles, decision rights, and ways of working across squads and platforms.'},
      {title: 'Governance', description: 'Standards, evidence, and accountability that leaders can inspect.'},
      {title: 'Release confidence', description: 'Risk, coverage, metrics, and go-live decisions leaders can defend.'},
      {title: 'QA to QE transformation', description: 'How organisations move from late-stage testing to embedded quality ownership.'},
      {title: 'Quality metrics and KPIs', description: 'Measures that inform executive decisions and release confidence.'},
      {title: 'Risk-based testing', description: 'Where to spend scarce testing effort when everything cannot be tested equally.'},
      {title: 'Testing maturity', description: 'A practical view of capability across teams, platforms, and the estate.'},
    ],
    relatedHeading: 'Capabilities under this leadership story',
    relatedIntro:
      'Automation and AI Assurance are part of Quality Leadership. They support release confidence once strategy, ownership, and governance are clear.',
    relatedPages: [
      {
        title: 'Automation',
        description: 'How automation and CI/CD support release confidence, ownership, and maintainable delivery.',
        to: '/automation',
      },
      {
        title: 'AI Assurance',
        description: 'Evaluation, reliability, and assurance for AI-powered applications and agents.',
        to: '/ai-quality',
      },
    ],
    ctaText:
      'If you are reshaping Quality Engineering strategy, operating models, or release governance, Advisory is the place to start a conversation.',
  },
  automation: {
    id: 'automation',
    path: '/automation',
    title: 'Automation',
    subtitle:
      'How Quality Engineering leaders use automation and CI/CD to raise release confidence, with ownership, investment, and risk made explicit.',
    whenToUse:
      'This section will publish leadership notes on automation scope, ownership, and how automated checks support release decisions. Articles are forthcoming.',
    meaningParagraphs: [
      'Automation is one capability inside Quality Engineering. It earns its place when it improves release confidence, shortens feedback, and stays owned by the teams that ship.',
      'The publication will cover the leadership decisions around automation: what to automate, who owns it, how it runs in CI/CD, and how leaders know the signal is trustworthy. Tools remain supporting detail.',
    ],
    coverageAreas: [
      {title: 'Automation ownership', description: 'Who decides scope, who maintains the suite, and how squads stay accountable for the signal.'},
      {title: 'Investment and scope', description: 'Where automation is worth the cost, and where manual or exploratory work still carries the risk.'},
      {title: 'Release evidence', description: 'How automated checks contribute to go-live decisions leaders can defend.'},
      {title: 'CI/CD integration', description: 'Automation that runs as part of delivery and informs the pipeline.'},
      {title: 'Maintainable automation systems', description: 'Design choices that keep suites useful as products, teams, and platforms grow.'},
      {title: 'Service-level confidence', description: 'API and contract checks that prove behaviour beyond the user interface.'},
      {title: 'Environments and test data', description: 'Controlling dependencies so automated results stay reliable enough to trust.'},
      {title: 'Signal reliability', description: 'Treating flaky or noisy automation as a leadership and engineering defect.'},
      {title: 'Tool choices', description: 'Playwright, Selenium, Cypress, and similar tools considered after ownership, scope, and pipeline fit are clear.'},
    ],
    relatedHeading: 'Part of Quality Leadership',
    relatedIntro:
      'Automation sits under Quality Leadership: strategy, operating models, governance, and release confidence.',
    relatedPages: [
      {
        title: 'Quality Leadership',
        description: 'Strategy, operating models, governance, and release confidence.',
        to: '/strategy',
      },
    ],
    ctaText:
      'If automation is fragmented, poorly owned, or disconnected from release decisions, Advisory is the place to start a conversation.',
  },
  'ai-quality': {
    id: 'ai-quality',
    path: '/ai-quality',
    title: 'AI Assurance',
    subtitle:
      'How to test, evaluate, and assure AI-powered applications: reliability, safety, repeatability, and business outcomes.',
    whenToUse:
      'This section will publish AI testing and evaluation methods. It is an editorial topic for the publication. Articles are forthcoming.',
    meaningParagraphs: [
      'AI Assurance covers more than checking whether a model produced expected text. It includes dataset quality, evaluation, retrieval, agent workflows, guardrails, and production observability.',
      'The publication will treat proven practices and emerging approaches separately, and will stay grounded in system behaviour rather than demo output.',
    ],
    coverageAreas: [
      {title: 'LLM testing and evaluation', description: 'Accuracy, relevance, faithfulness, and hallucination measurement.'},
      {title: 'RAG evaluation', description: 'Retrieval quality, groundedness, and failure modes in knowledge systems.'},
      {title: 'AI agent testing', description: 'Multi-step workflows, tool invocation, and outcome validation.'},
      {title: 'Safety and guardrails', description: 'Policy, robustness, and refusal behaviour under realistic use.'},
      {title: 'AI observability', description: 'Production signals that show whether an AI system is still behaving as intended.'},
      {title: 'Continuous evaluation', description: 'Regression and CI/CD integration for AI systems that change often.'},
    ],
    relatedHeading: 'Part of Quality Leadership',
    relatedIntro:
      'AI Assurance sits under Quality Leadership: strategy, operating models, governance, and release confidence.',
    relatedPages: [
      {
        title: 'Quality Leadership',
        description: 'Strategy, operating models, governance, and release confidence.',
        to: '/strategy',
      },
    ],
    ctaText:
      'If you are assuring AI-powered applications and need a quality conversation, Advisory is the place to start.',
  },
};
