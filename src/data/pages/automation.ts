import type {DomainPageConfig} from '@site/src/data/domainPageTypes';

const parent = {
  sectionNav: 'automation' as const,
  parentPath: '/automation',
  parentLabel: 'Automation',
};

export const automationPages: Record<string, DomainPageConfig> = {
  automation: {
    id: 'automation',
    path: '/automation',
    kind: 'pillar',
    title: 'Automation',
    subtitle:
      'Building scalable test automation and continuous testing capabilities for modern software delivery.',
    introParagraphs: [
      'Automation explores how organisations use automation engineering, frameworks and continuous testing practices to improve software quality, engineering productivity and delivery speed.',
      'It covers automation strategy, UI and API automation, CI/CD integration, framework architecture and scalable enterprise automation practices.',
    ],
    whyItMatters: [
      'Unowned automation creates noise. Suites grow, failures are ignored, and release managers stop trusting the result.',
      'Leaders need a clear view of scope, ownership, pipeline fit, and maintainability before they invest in frameworks or tool migrations.',
      'When automation is treated as a release-confidence capability, feedback arrives earlier, regression cost falls, and teams spend less time repeating the same checks by hand.',
    ],
    coverageAreas: [
      {
        title: 'Test Automation Strategy',
        description:
          'What to automate, which layers to use, how to prioritise investment, and how automation supports a release decision.',
        to: '/automation/test-automation-strategy',
      },
      {
        title: 'UI Automation',
        description:
          'Browser automation, Playwright, Selenium, end-to-end journeys, and the reliability of customer-facing checks.',
        to: '/automation/ui-automation',
      },
      {
        title: 'API Automation',
        description:
          'REST and integration checks, contract testing, service virtualisation, and API automation frameworks.',
        to: '/automation/api-automation',
      },
      {
        title: 'CI/CD & Continuous Testing',
        description:
          'Pipeline integration, Jenkins and GitHub Actions, automated quality gates, and continuous feedback.',
        to: '/automation/ci-cd-continuous-testing',
      },
      {
        title: 'Automation Frameworks',
        description:
          'Framework architecture, design patterns, reusable components, maintainability, and enterprise governance.',
        to: '/automation/automation-frameworks',
      },
    ],
    principles: [
      {
        title: 'Strategy before tools',
        description:
          'Playwright, Selenium, or a service framework can all serve a strategy. None of them is the strategy. Scope, ownership, and pipeline fit come first.',
      },
      {
        title: 'Prove behaviour at the layer that owns it',
        description:
          'If a rule can be checked at the API or contract layer, putting it only in a UI journey makes the suite slower and the failure harder to read.',
      },
      {
        title: 'A signal that arrives too late is not a control',
        description:
          'Automation belongs in the delivery path. Evidence that arrives after the decision window has closed is a report, not a gate.',
      },
      {
        title: 'Stability is part of coverage',
        description:
          'A flaky suite that nobody waits for does not increase release confidence, however large the test count.',
      },
      {
        title: 'The framework is a product',
        description:
          'Shared design, fixtures, and reporting need an owner. Fifteen copies of the same helper is fifteen frameworks, whatever the tool name.',
      },
      {
        title: 'Automate the evidence the release needs',
        description:
          'Coverage percentages are a weak substitute for intent. Automate the checks a go-live decision depends on, then stop.',
      },
    ],
    enterprisePerspective: [
      'Enterprise automation fails in predictable ways: duplicated frameworks, UI suites carrying service checks, pipelines nobody waits for, and no owner for flake.',
      'Leaders should fund platforms and standards that squads can use, while leaving product coverage with the teams that ship. A central factory that scripts everything recreates the old test queue.',
      'The investment test is simple. Can a release manager use the result? Can a squad maintain the suite? If either answer is no, more scripts will not help.',
    ],
    articleTagIds: ['test-automation'],
    ctaText:
      'If automation is fragmented, poorly owned, or disconnected from release decisions, Advisory is the place to start a conversation.',
    sectionNav: 'automation',
  },
  'test-automation-strategy': {
    id: 'test-automation-strategy',
    path: '/automation/test-automation-strategy',
    kind: 'topic',
    title: 'Test Automation Strategy',
    subtitle:
      'What to automate, what to leave to exploratory work, and how automation supports a release decision.',
    introParagraphs: [
      'A test automation strategy decides where automation earns its keep: which risks it should cover, which checks stay human, and how the result is used when a change is ready to move.',
      'This topic covers enterprise automation strategy, the automation pyramid, prioritisation and ROI, coverage planning, and automation governance.',
    ],
    meaningHeading: 'What is a test automation strategy?',
    meaningParagraphs: [
      'A strategy sits above tool choice. It names the layers of proof, the journeys and services that must be covered, the investment sequence, and the owner of the suite.',
      'The automation pyramid is a planning aid, not a religion. Most checks should sit where they are cheapest and most stable. UI automation should carry the journeys that only the interface can prove.',
    ],
    whyItMatters: [
      'Teams often automate what is easy to script. The suite then grows around convenience, while the journeys and failure modes that actually threaten a release stay thinly covered.',
      'Leaders need a shared view of scope, ownership, and return. Without that, automation spend rises and release confidence does not.',
      'A strategy also tells teams what not to automate. Exploratory testing, usability, and one-off investigation still need human judgement.',
    ],
    coverageAreas: [
      {
        title: 'Enterprise automation strategy',
        description:
          'How automation supports quality, speed, and release evidence across products, rather than as a collection of local scripts.',
      },
      {
        title: 'Automation pyramid and testing layers',
        description:
          'The balance of unit, service, contract, and UI checks, and which layer should own each kind of proof.',
      },
      {
        title: 'Automation prioritisation and ROI',
        description:
          'Where automation pays back through risk reduction, cycle time, and avoided regression cost, and where it does not.',
      },
      {
        title: 'Automation coverage and planning',
        description:
          'How coverage is planned against risk, release criteria, and the journeys or services a change can break.',
      },
      {
        title: 'Automation governance and effectiveness',
        description:
          'Ownership, standards, flake control, and the measures that show whether the suite is still useful.',
      },
    ],
    enterprisePerspective: [
      'An automation strategy is useful when a squad can act on it. It should name the risks, the layers, and the few checks every release is expected to carry.',
      'Enterprise programmes often skip this step and start with a tool rollout. The result is a licensed platform and the same unclear scope.',
      'Governance should protect the signal: who maintains the suite, who can ignore a failure, and who can stop a release when the evidence is missing.',
    ],
    articleSlugs: [
      'test-automation-maturity-model',
      'enterprise-playwright-automation-strategy',
    ],
    ctaText:
      'If automation scope, ownership, or investment is still unclear, Advisory is the place to start a strategy conversation.',
    ...parent,
  },
  'ui-automation': {
    id: 'ui-automation',
    path: '/automation/ui-automation',
    kind: 'topic',
    title: 'UI Automation',
    subtitle:
      'Journey checks that prove customer-facing behaviour without becoming a maintenance trap.',
    introParagraphs: [
      'UI automation drives the product the way a customer does: through screens, journeys, and visible outcomes. It proves that the assembled system still works for the people who use it.',
      'This topic covers browser automation fundamentals, Playwright, Selenium, end-to-end testing, and visual testing and UI reliability.',
    ],
    meaningHeading: 'What is UI automation?',
    meaningParagraphs: [
      'UI automation is one layer in the automation estate. It should carry the journeys that only the interface can prove, and leave rules, contracts, and data checks to faster layers where those layers can prove them.',
      'Playwright and Selenium are both capable browser automation tools. The leadership question is which tool, or which combination, produces trusted release evidence for the estate the organisation actually has.',
    ],
    whyItMatters: [
      'Customer journeys fail in ways that unit and service checks never see: broken navigation, inaccessible flows, and integration gaps that only appear on the screen.',
      'UI suites also fail quietly through brittle locators, slow runs, and ignored flakes. Leaders need journey coverage they can trust, not a large suite nobody waits for.',
      'A small, stable set of end-to-end checks often protects a release better than a wide UI regression pack that repeats lower-layer coverage.',
    ],
    coverageAreas: [
      {
        title: 'Browser automation fundamentals',
        description:
          'How UI checks drive a real browser, wait for the application, and assert outcomes a customer would recognise.',
      },
      {
        title: 'Playwright',
        description:
          'Modern browser automation with auto-waiting, tracing, and CI-friendly execution, used where the estate can adopt it cleanly.',
      },
      {
        title: 'Selenium',
        description:
          'WebDriver-based automation that remains widespread in enterprise estates, including Grid-based execution and existing suite investment.',
      },
      {
        title: 'End-to-end testing',
        description:
          'The few customer journeys that must still work before a change can reach production, kept short enough to run in delivery.',
      },
      {
        title: 'Visual testing and UI reliability',
        description:
          'Visual checks, locator strategy, flake control, and the maintenance practices that keep UI results trustworthy.',
      },
    ],
    enterprisePerspective: [
      'UI automation should prove journeys, not every business rule. A long UI suite that repeats service checks is a maintenance bill, not extra confidence.',
      'Tool migration is an enterprise change. Existing Selenium investment, skills, and Grid capacity matter as much as Playwright features.',
      'If the suite is too slow or too flaky to block a release, it is no longer part of the release decision. Reliability work comes before more scripts.',
    ],
    articleSlugs: [
      'selenium-vs-playwright',
      'playwright-enterprise-test-automation',
    ],
    ctaText:
      'If UI automation is slow, brittle, or disconnected from the journeys that matter, Advisory is the place to start a conversation.',
    ...parent,
  },
  'api-automation': {
    id: 'api-automation',
    path: '/automation/api-automation',
    kind: 'topic',
    title: 'API Automation',
    subtitle:
      'Service, contract, and integration checks that prove behaviour beyond the user interface.',
    introParagraphs: [
      'API automation checks services, contracts, and integrations directly. It proves behaviour at the layer that owns it, without waiting for a screen to assemble the whole journey.',
      'This topic covers REST API testing, API integration testing, contract testing, service virtualisation and mocking, and API automation frameworks.',
    ],
    meaningHeading: 'What is API automation?',
    meaningParagraphs: [
      'API automation sends requests to services and asserts responses, errors, contracts, and side effects. In a distributed estate, this is often where release evidence is cheapest and most precise.',
      'It includes synchronous REST APIs, asynchronous and event-driven flows, and the compatibility promises services make to each other.',
    ],
    whyItMatters: [
      'Most product behaviour now lives behind the UI. A suite that only drives screens will miss broken contracts, silent integration failures, and event flows that never render.',
      'Leaders need evidence that services still honour their promises to each other. API automation is how that evidence arrives quickly enough to use in delivery.',
      'Service-level checks also isolate failure. A red API test names the broken contract. A red UI journey often names only the last screen.',
    ],
    coverageAreas: [
      {
        title: 'REST API testing',
        description:
          'Proof that an API still does the job it claims, including status, payload, errors, and authorisation behaviour.',
      },
      {
        title: 'API integration testing',
        description:
          'The paths between services, including data flow, timeouts, and the failure modes that appear only when systems talk.',
      },
      {
        title: 'Contract testing',
        description:
          'Compatibility between consumers and providers before integration becomes a surprise in a shared environment.',
      },
      {
        title: 'Service virtualisation and mocking',
        description:
          'Stand-ins for unavailable or costly dependencies, used carefully so tests remain honest about the real integration.',
      },
      {
        title: 'API automation frameworks',
        description:
          'Shared clients, authentication, fixtures, and reporting that let many squads check services without rebuilding the same foundations.',
      },
    ],
    enterprisePerspective: [
      'Prove behaviour at the layer that owns it. If a rule can be checked at the API, putting it only in a UI journey makes the suite slower and the failure harder to read.',
      'Contract and integration evidence belongs in the release conversation. A green screen does not prove the services behind it still agree.',
      'The enterprise challenge is environment honesty. Virtualisation helps, but a suite that never meets a real provider will eventually miss the failure that matters.',
    ],
    articleSlugs: ['microservices-and-event-driven-testing'],
    ctaText:
      'If service, contract, or integration coverage is thin, Advisory is the place to start an API automation conversation.',
    ...parent,
  },
  'ci-cd-continuous-testing': {
    id: 'ci-cd-continuous-testing',
    path: '/automation/ci-cd-continuous-testing',
    kind: 'topic',
    title: 'CI/CD & Continuous Testing',
    subtitle:
      'Quality signals that arrive during delivery, inside the pipeline, rather than after it.',
    introParagraphs: [
      'Continuous testing puts quality checks inside the delivery path. Feedback arrives while the change is still moving, not after a separate test phase has started.',
      'This topic covers continuous testing principles, Jenkins and GitHub Actions, pipeline integration, automated quality gates, and continuous feedback.',
    ],
    meaningHeading: 'What is continuous testing in CI/CD?',
    meaningParagraphs: [
      'CI/CD is the mechanism that builds, checks, and promotes change. Continuous testing is the practice of running the right quality checks at each stage of that path.',
      'The leadership question is which signals run when, which ones can block, and how quickly a squad can trust the result. Jenkins, GitHub Actions, or another orchestrator can all host that design.',
    ],
    whyItMatters: [
      'A suite that runs after the decision window has closed cannot protect the release. Late evidence becomes a report, not a control.',
      'Pipelines that run every check on every change become slow and ignored. Leaders need a staged signal: fast proof early, deeper proof before the change is allowed to go further.',
      'Continuous feedback also changes engineering behaviour. Teams fix defects while the change is still in their hands.',
    ],
    coverageAreas: [
      {
        title: 'Continuous testing principles',
        description:
          'Fast feedback, staged depth, trusted environments, and checks that run as part of delivery rather than beside it.',
      },
      {
        title: 'Jenkins and GitHub Actions',
        description:
          'Common enterprise and cloud pipeline tools, chosen for fit with the estate rather than as the testing strategy itself.',
      },
      {
        title: 'Pipeline integration',
        description:
          'How unit, API, contract, and selected UI checks attach to commit, merge, and release stages.',
      },
      {
        title: 'Automated quality gates',
        description:
          'The pipeline rules that can stop a change, the evidence they require, and the exceptions that remain human decisions.',
      },
      {
        title: 'Continuous feedback and test execution',
        description:
          'How quickly a squad receives a usable result, how failures are triaged, and how the signal stays stable enough to trust.',
      },
    ],
    enterprisePerspective: [
      'A quality signal that arrives after the change has already moved is not part of the control system. Put the proof where the decision is made.',
      'A pipeline that nobody waits for is theatre. Speed, stability, and a clear blocking rule matter more than the number of jobs on the diagram.',
      'Enterprise CI/CD also needs shared environments, secrets, and reporting. Tool choice is secondary to whether squads can get a trustworthy result without a specialist on standby.',
    ],
    articleSlugs: ['continuous-testing'],
    ctaText:
      'If quality signals arrive too late, or the pipeline result is hard to trust, Advisory is the place to start a continuous-testing conversation.',
    ...parent,
  },
  'automation-frameworks': {
    id: 'automation-frameworks',
    path: '/automation/automation-frameworks',
    kind: 'topic',
    title: 'Automation Frameworks',
    subtitle:
      'Shared design, standards, and ownership that keep suites useful as products, teams, and platforms grow.',
    introParagraphs: [
      'An automation framework is the shared design that lets many squads write and run checks without rebuilding the same foundations. It covers structure, fixtures, reporting, and the standards that keep results comparable.',
      'This topic covers framework architecture, Page Object Model and design patterns, reusable components, maintainability and scalability, and enterprise framework governance.',
    ],
    meaningHeading: 'What is an automation framework?',
    meaningParagraphs: [
      'The framework is a product. Squads own the journeys and services they ship. A platform or enabling team owns the shared pieces that would otherwise be copied into every repository.',
      'Architecture includes how tests are structured, how pages or services are modelled, how data and identity are handled, and how results are published into the release conversation.',
    ],
    whyItMatters: [
      'When each squad builds its own framework, login, data setup, and reporting diverge. Upgrades stall. Release managers receive incompatible results and treat the combined signal as weak.',
      'A shared installer with no architecture recreates the same problem. Leaders need a framework that squads can use, and an ownership model that keeps it alive after the first rollout.',
      'Maintainability decides whether automation remains an asset. A framework that only its authors can change will not survive squad growth.',
    ],
    coverageAreas: [
      {
        title: 'Framework architecture',
        description:
          'The layers of the framework: drivers, fixtures, domain helpers, tests, configuration, and reporting.',
      },
      {
        title: 'Page Object Model and design patterns',
        description:
          'Patterns that keep UI and service checks readable, including page or screen objects and service clients.',
      },
      {
        title: 'Reusable automation components',
        description:
          'Shared authentication, data setup, waits, and assertions that remove duplication across squads.',
      },
      {
        title: 'Framework maintainability and scalability',
        description:
          'How the framework stays current, reviewable, and usable as the number of suites, teams, and platforms grows.',
      },
      {
        title: 'Enterprise framework governance',
        description:
          'Versioning, contribution rules, upgrade paths, and the ownership that keeps a shared framework from stalling.',
      },
    ],
    enterprisePerspective: [
      'A framework that squads cannot maintain is a liability. Start with ownership and the few shared components that remove duplication, then grow the platform.',
      'Tool adoption is not framework adoption. Fifteen copies of the same helper is fifteen frameworks, whatever the product name on the repository.',
      'Governance should make contribution easy and divergence expensive. Squads need a supported path, not a PDF of standards nobody can run.',
    ],
    articleSlugs: ['enterprise-test-automation-reference-architecture'],
    ctaText:
      'If automation frameworks are duplicated, poorly owned, or hard to upgrade, Advisory is the place to start a conversation.',
    ...parent,
  },
};
