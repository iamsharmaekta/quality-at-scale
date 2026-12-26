export type DomainCoverageArea = {
  title: string;
  description: string;
};

export type DomainPageConfig = {
  id: string;
  path: string;
  title: string;
  subtitle: string;
  whenToUse: string;
  meaningParagraphs: string[];
  coverageAreas: DomainCoverageArea[];
  ctaText: string;
};

export const domainPages: Record<string, DomainPageConfig> = {
  strategy: {
    id: 'strategy',
    path: '/strategy',
    title: 'Quality Engineering Strategy',
    subtitle:
      'How enterprises move from traditional QA to Quality Engineering: operating models, governance, metrics, and release confidence.',
    whenToUse:
      'This section will publish strategy notes, operating-model guidance, and leadership playbooks. Articles are forthcoming.',
    meaningParagraphs: [
      'Quality Engineering Strategy is the work of making quality a delivery capability: who owns it, how it is governed, and how leaders know a release is ready.',
      'The focus is enterprise transformation, not a catalogue of test cases. Strategy, operating models, and measurement have to survive distributed teams and regulated delivery.',
    ],
    coverageAreas: [
      {title: 'Enterprise Quality Engineering', description: 'Quality as an engineering system across the delivery lifecycle.'},
      {title: 'QA to QE transformation', description: 'How organisations move from late-stage testing to embedded quality ownership.'},
      {title: 'Testing operating models', description: 'Roles, decision rights, and ways of working across squads and platforms.'},
      {title: 'Quality governance', description: 'Standards, evidence, and accountability that leaders can inspect.'},
      {title: 'Enterprise testing strategy', description: 'Risk, coverage, and release criteria for complex portfolios.'},
      {title: 'Quality metrics and KPIs', description: 'Measures that inform executive decisions and release confidence.'},
      {title: 'Risk-based testing', description: 'Where to spend scarce testing effort when everything cannot be tested equally.'},
      {title: 'Testing maturity models', description: 'A practical view of capability, not a certification score.'},
    ],
    ctaText:
      'If you are reshaping Quality Engineering strategy or operating models, Advisory is the place to start a conversation.',
  },
  automation: {
    id: 'automation',
    path: '/automation',
    title: 'Test Automation',
    subtitle:
      'Automation architecture, CI/CD integration, and the engineering practices that make automated testing reliable at enterprise scale.',
    whenToUse:
      'This section will publish automation architecture notes, tool comparisons, and implementation guides. Articles are forthcoming.',
    meaningParagraphs: [
      'Test automation is an engineering system: architecture, data, environments, pipelines, and ownership. Tools matter, and so do the trade-offs around them.',
      'The publication will cover practical automation design for teams that have to run it in CI/CD, not only in a local demo.',
    ],
    coverageAreas: [
      {title: 'Automation architecture', description: 'How frameworks, services, and pipelines fit together.'},
      {title: 'Playwright, Selenium, and Cypress', description: 'Enterprise considerations and trade-offs, not tool evangelism.'},
      {title: 'API and contract testing', description: 'Service-level confidence beyond the user interface.'},
      {title: 'BDD and Cucumber', description: 'Where shared language helps, and where it becomes ceremony.'},
      {title: 'CI/CD integration', description: 'Automation that runs as part of delivery, not beside it.'},
      {title: 'Test data and service virtualisation', description: 'Controlling dependencies so tests stay deterministic.'},
      {title: 'Automation frameworks', description: 'Design choices that keep suites maintainable as systems grow.'},
      {title: 'Flaky test management', description: 'Treating instability as an engineering defect.'},
    ],
    ctaText:
      'If automation is fragmented or disconnected from CI/CD, Advisory is the place to start a conversation.',
  },
  scale: {
    id: 'scale',
    path: '/scale',
    title: 'Testing at Scale',
    subtitle:
      'Enterprise regression, multi-squad delivery, distributed teams, and the quality practices that keep release confidence intact as systems grow.',
    whenToUse:
      'This section will publish guidance on testing across squads, platforms, and distributed teams. Articles are forthcoming.',
    meaningParagraphs: [
      'Testing at Scale is the problem of keeping quality coherent when many teams, services, and locations ship into one enterprise estate.',
      'The work includes regression strategy, release readiness, microservices, and the operating rhythm that stops quality becoming a bottleneck at the end.',
    ],
    coverageAreas: [
      {title: 'Enterprise regression testing', description: 'What must still be proven when the estate is too large for exhaustive retesting.'},
      {title: 'Multiple Agile squads', description: 'Quality ownership and integration across independently delivering teams.'},
      {title: 'Distributed testing teams', description: 'Standards and collaboration across locations and vendors.'},
      {title: 'Performance and resilience', description: 'Non-functional confidence for systems that have to stay up.'},
      {title: 'Microservices and event-driven testing', description: 'Contracts, integration, and failure modes beyond the UI.'},
      {title: 'Release readiness', description: 'Evidence, risk, and go-live decisions leaders can defend.'},
      {title: 'Continuous testing', description: 'Quality signals that arrive during delivery, not after it.'},
    ],
    ctaText:
      'If quality is fragmenting across squads or locations, Advisory is the place to start a conversation.',
  },
  'ai-quality': {
    id: 'ai-quality',
    path: '/ai-quality',
    title: 'AI Quality Engineering',
    subtitle:
      'How to test, evaluate, and assure AI-powered applications: reliability, safety, repeatability, and business outcomes.',
    whenToUse:
      'This section will publish AI testing and evaluation methods. It is an editorial topic for the publication. Articles are forthcoming.',
    meaningParagraphs: [
      'AI Quality Engineering covers more than checking whether a model produced expected text. It includes dataset quality, evaluation, retrieval, agent workflows, guardrails, and production observability.',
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
    ctaText:
      'If you are assuring AI-powered applications and need a quality conversation, Advisory is the place to start.',
  },
  playbooks: {
    id: 'playbooks',
    path: '/playbooks',
    title: 'Playbooks & Frameworks',
    subtitle:
      'Reusable Quality Engineering methodologies: operating models, reference architectures, maturity models, and release readiness.',
    whenToUse:
      'Downloadable playbooks and reference frameworks will be published here. The first set is forthcoming.',
    meaningParagraphs: [
      'Playbooks are the reusable artefacts behind the publication: operating models, reference architectures, and decision frameworks that teams can adapt.',
      'They will be written for enterprise use, with trade-offs and constraints made explicit.',
    ],
    coverageAreas: [
      {title: 'Enterprise Test Automation Reference Architecture', description: 'A target shape for automation that has to run in CI/CD.'},
      {title: 'Quality Engineering Operating Model', description: 'Roles, governance, and ways of working for enterprise QE.'},
      {title: 'Enterprise Testing Strategy', description: 'A structured approach to risk, coverage, and release evidence.'},
      {title: 'Test Automation Maturity Model', description: 'A practical view of automation capability over time.'},
      {title: 'Banking Release Readiness Framework', description: 'Evidence and decision criteria for regulated releases.'},
      {title: 'AI Evaluation Reference Architecture', description: 'How evaluation, guardrails, and observability fit together.'},
      {title: 'Quality Engineering KPI Framework', description: 'Measures that support leadership decisions.'},
    ],
    ctaText:
      'If you want to discuss a Quality Engineering playbook or operating model, Advisory is the place to start.',
  },
};
