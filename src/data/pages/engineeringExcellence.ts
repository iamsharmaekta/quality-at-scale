import type {DomainPageConfig} from '@site/src/data/domainPageTypes';

const parent = {
  sectionNav: 'engineering-excellence' as const,
  parentPath: '/engineering-excellence',
  parentLabel: 'Engineering Excellence',
};

export const engineeringExcellencePages: Record<string, DomainPageConfig> = {
  'engineering-excellence': {
    id: 'engineering-excellence',
    path: '/engineering-excellence',
    kind: 'pillar',
    title: 'Engineering Excellence',
    subtitle:
      'Engineering strategy, leadership and quality practices for reliable enterprise technology delivery.',
    introParagraphs: [
      'Engineering Excellence explores how organisations establish engineering capabilities, operating models and governance practices that consistently deliver reliable, high-quality software.',
      'It brings together engineering leadership, Quality Engineering strategy, organisational operating models, governance, performance measurement and release confidence across complex enterprise environments.',
    ],
    whyItMatters: [
      'Engineering leaders are asked to ship faster while the estate, the regulation, and the delivery model all grow more complex. Late inspection cannot carry that load.',
      'Without a clear strategy, a workable operating model, inspectable governance, and a defendable release decision, quality becomes a negotiation at the end of the cycle.',
      'The business benefit is confidence at speed: teams know what good looks like, leaders can see residual risk, and customers receive software that behaves as intended.',
    ],
    coverageAreas: [
      {
        title: 'Engineering Strategy & Leadership',
        description:
          'Vision, technology leadership, strategic alignment, capability maturity, and the leadership principles that keep engineering decisions coherent.',
        to: '/engineering-excellence/engineering-strategy-leadership',
      },
      {
        title: 'Quality Engineering Strategy',
        description:
          'The shift from late-stage assurance to Quality Engineering, including shift-left, shift-right, risk-based testing, and enterprise ownership.',
        to: '/engineering-excellence/quality-engineering-strategy',
      },
      {
        title: 'Engineering Operating Models',
        description:
          'How Quality Engineering sits with product, platform, and distributed teams, including roles, ownership, and Centres of Excellence.',
        to: '/engineering-excellence/engineering-operating-models',
      },
      {
        title: 'Quality Governance & Risk',
        description:
          'Governance frameworks, risk and assurance, regulatory controls, standards, and enterprise quality oversight.',
        to: '/engineering-excellence/quality-governance-risk',
      },
      {
        title: 'Engineering Metrics & Performance',
        description:
          'DORA metrics, quality KPIs, defect leakage, test effectiveness, and the executive reporting leaders can actually use.',
        to: '/engineering-excellence/engineering-metrics-performance',
      },
      {
        title: 'Release Confidence & Assurance',
        description:
          'Release readiness, quality gates, production readiness, residual risk, and go or no-go decisions leaders can defend.',
        to: '/engineering-excellence/release-confidence-assurance',
      },
    ],
    principles: [
      {
        title: 'Quality is an engineering capability',
        description:
          'Reliable delivery comes from how software is designed, built, and operated. Inspection at the end of the cycle cannot create quality that the system never owned.',
      },
      {
        title: 'Strategy must be inspectable in delivery',
        description:
          'A useful engineering strategy tells a squad what to do on a normal week. If teams cannot act on it, it is a slide, not a capability.',
      },
      {
        title: 'Ownership is named',
        description:
          'Every quality outcome needs a person or team who can explain the evidence, accept residual risk, and stop a change that is not ready.',
      },
      {
        title: 'Evidence before opinion',
        description:
          'Release, investment, and operating-model decisions should rest on coverage, defects, flow, and production signals that leaders can inspect.',
      },
      {
        title: 'Governance that changes a decision',
        description:
          'A control earns its place when it changes what teams do or what leaders can see. Ceremony that does not improve a decision does not belong in the system.',
      },
      {
        title: 'Scale without losing accountability',
        description:
          'Distributed squads, vendors, and platforms can share standards. They cannot share an unnamed owner for quality.',
      },
    ],
    enterprisePerspective: [
      'In a large estate, Engineering Excellence is an operating system: strategy, roles, controls, metrics, and release decisions that survive a change of team or vendor.',
      'The common failure is fragmentation. Each squad invents its own definition of done. Central teams become a bottleneck. Dashboards report activity while production quality stays opaque.',
      'Leaders should start with the decisions they need to make, then design the capability, ownership, and evidence those decisions require. Tools and titles can follow.',
    ],
    articleTagIds: ['qe-strategy', 'operating-models', 'quality-governance', 'release-confidence'],
    ctaText:
      'If you are reshaping engineering strategy, operating models, governance, metrics, or release confidence, Advisory is the place to start a conversation.',
    sectionNav: 'engineering-excellence',
  },
  'engineering-strategy-leadership': {
    id: 'engineering-strategy-leadership',
    path: '/engineering-excellence/engineering-strategy-leadership',
    kind: 'topic',
    title: 'Engineering Strategy & Leadership',
    subtitle:
      'Vision, technology leadership, and the capabilities that keep engineering aligned with business outcomes.',
    introParagraphs: [
      'Engineering strategy sets the direction for how an organisation will design, deliver, and assure software. Leadership is how that direction stays coherent when priorities, platforms, and teams change.',
      'This topic covers engineering vision, technology leadership, strategic alignment, organisational maturity, and the principles that make leadership inspectable in delivery.',
    ],
    meaningHeading: 'What is engineering strategy and leadership?',
    meaningParagraphs: [
      'Engineering strategy is the set of choices that decide where capability will be built, which risks will be reduced, and how quality, speed, and resilience will be balanced. Leadership is the practice of making those choices visible, owned, and durable.',
      'It is broader than a roadmap. Roadmaps list work. Strategy explains why that work matters, which trade-offs are accepted, and how engineering capability will grow with the business.',
    ],
    whyItMatters: [
      'Without a strategy, teams inherit tools, ceremonies, and coverage habits that no longer match the estate. Leaders then manage activity instead of outcomes.',
      'Technology leadership matters because delivery pressure otherwise rewards local optimisation. Squads ship features. The organisation accumulates fragility, duplicated platforms, and quality debt.',
      'A clear strategy gives executives a way to fund capability, not only projects, and gives teams a shared standard for what good engineering looks like.',
    ],
    coverageAreas: [
      {
        title: 'Engineering vision and strategy',
        description:
          'The direction for architecture, delivery, quality, and capability investment over a planning horizon the organisation can actually execute.',
      },
      {
        title: 'Technology leadership',
        description:
          'How engineering leaders set standards, make trade-offs, and keep technical decisions connected to customer and business outcomes.',
      },
      {
        title: 'Strategic alignment with business objectives',
        description:
          'The link between product goals, regulatory obligations, operational resilience, and the engineering work that funds them.',
      },
      {
        title: 'Engineering capabilities and organisational maturity',
        description:
          'An honest view of current capability, the gaps that constrain delivery, and the sequence in which those gaps should close.',
      },
      {
        title: 'Engineering leadership principles',
        description:
          'The few rules leaders will actually enforce: ownership, evidence, simplicity, and a preference for systems over heroics.',
      },
    ],
    enterprisePerspective: [
      'Enterprise strategy fails when it is written once and never translated into operating choices. Squads need decision rights, standards, and a way to escalate trade-offs.',
      'Maturity models help only when they change investment. A score with no owner and no next action is a survey, not leadership.',
      'The practical test is whether a new leader, a vendor, or a distributed squad can explain the same strategy and act on it without a workshop.',
    ],
    articleSlugs: ['enterprise-testing-strategy'],
    ctaText:
      'If engineering vision, capability, or leadership choices are still unclear across the estate, Advisory is the place to start a conversation.',
    ...parent,
  },
  'quality-engineering-strategy': {
    id: 'quality-engineering-strategy',
    path: '/engineering-excellence/quality-engineering-strategy',
    kind: 'topic',
    title: 'Quality Engineering Strategy',
    subtitle:
      'How quality becomes a delivery capability, from early design through production, with clear ownership and risk focus.',
    introParagraphs: [
      'Quality Engineering strategy decides how quality is designed into delivery, rather than inspected after the work is done. It names the risks, the practices, and the owners of the evidence.',
      'This topic covers the evolution from Quality Assurance to Quality Engineering, shift-left and shift-right testing, risk-based testing, accountability, and enterprise Quality Engineering strategy.',
    ],
    meaningHeading: 'What is Quality Engineering strategy?',
    meaningParagraphs: [
      'Quality Assurance traditionally concentrated on testing near the end of delivery. Quality Engineering treats quality as a property of the whole system: requirements, design, automation, environments, release, and production learning.',
      'A Quality Engineering strategy explains where testing effort should go, which checks belong early, which signals belong in production, and who is accountable when the remaining risk is accepted.',
    ],
    whyItMatters: [
      'Late testing finds defects after the cost of change has already risen. It also trains the organisation to treat quality as someone else’s job.',
      'Leaders need a shared view of risk, coverage, and ownership. Without that, testing volume grows while the defects that actually threaten customers stay thinly covered.',
      'A strategy makes Quality Engineering a delivery capability. Teams know what to prove, when to prove it, and how that proof enters a release decision.',
    ],
    coverageAreas: [
      {
        title: 'From Quality Assurance to Quality Engineering',
        description:
          'The move from a downstream test function to embedded engineering practices that prevent, detect, and learn from failure across the lifecycle.',
      },
      {
        title: 'Shift-left and shift-right testing',
        description:
          'Early checks on intent, design, and contracts, plus production observation that shows whether the released system still behaves as intended.',
      },
      {
        title: 'Risk-based testing',
        description:
          'Where scarce testing effort should go when everything cannot be tested equally, and how residual risk is made visible.',
      },
      {
        title: 'Quality ownership and accountability',
        description:
          'Who owns product quality in a squad, who enables the practice, and who can stop a change that lacks evidence.',
      },
      {
        title: 'Enterprise Quality Engineering strategy',
        description:
          'How strategy stays consistent across products, platforms, vendors, and regulated delivery without becoming a single central bottleneck.',
      },
    ],
    enterprisePerspective: [
      'Enterprise Quality Engineering strategy has to survive scale. A practice that works in one squad fails when fifteen squads, several vendors, and a regulator all need the same standard of evidence.',
      'Transformation is a change in ownership. Tools, titles, and a new test management system cannot lead it.',
      'The useful artefact is a strategy a squad can apply: the risks that matter, the layers of proof, and the few checks every release is expected to carry.',
    ],
    articleSlugs: ['enterprise-testing-strategy'],
    ctaText:
      'If Quality Engineering strategy or quality ownership is still unclear across squads, Advisory is the place to start a conversation.',
    ...parent,
  },
  'engineering-operating-models': {
    id: 'engineering-operating-models',
    path: '/engineering-excellence/engineering-operating-models',
    kind: 'topic',
    title: 'Engineering Operating Models',
    subtitle:
      'Roles, decision rights, and ways of working that let quality run across squads, platforms, and locations.',
    introParagraphs: [
      'The operating model is how engineering strategy actually runs. It defines who decides, who delivers, who enables, and how quality work moves across squads, platforms, and locations.',
      'This topic covers centralised and federated models, Quality Engineering Centres of Excellence, distributed teams, roles and ownership, and agile cross-functional delivery.',
    ],
    meaningHeading: 'What is an engineering operating model?',
    meaningParagraphs: [
      'An operating model is the organisational design of delivery: team shape, decision rights, shared platforms, and the interfaces between product squads, enabling teams, and leadership.',
      'For Quality Engineering, the model answers a practical question. Does quality sit only in a central team, only in squads, or in a federated system where squads own product quality and a centre of excellence owns standards, platforms, and coaching?',
    ],
    whyItMatters: [
      'Distributed delivery fails quietly when ownership is assumed. Squads wait for a central team. Central teams become a bottleneck. Vendors follow a different standard.',
      'A workable operating model lets quality run on a normal delivery week, without a meeting to rediscover who is accountable.',
      'Leaders need a model that scales. Adding people to a broken ownership design increases activity and does not increase confidence.',
    ],
    coverageAreas: [
      {
        title: 'Centralised vs federated operating models',
        description:
          'When a central quality team still helps, when it becomes a queue, and how federated ownership keeps standards without removing squad accountability.',
      },
      {
        title: 'Quality Engineering Centre of Excellence',
        description:
          'The enabling role of a CoE: platforms, patterns, coaching, and community, with product coverage remaining in the teams that ship.',
      },
      {
        title: 'Distributed engineering teams',
        description:
          'How quality practices, environments, and evidence stay consistent across locations, time zones, and vendor partners.',
      },
      {
        title: 'Roles, responsibilities and ownership',
        description:
          'Named accountability for strategy, enablement, squad coverage, release evidence, and production quality.',
      },
      {
        title: 'Agile and cross-functional delivery models',
        description:
          'How Quality Engineering sits inside squads with product, engineering, and operations, rather than as a second delivery path.',
      },
    ],
    enterprisePerspective: [
      'Most large organisations need a federated model. Squads own the quality of what they ship. A platform or CoE owns the shared pieces that would otherwise be copied into every team.',
      'The common challenge is the half-model: titles change, but work still queues behind a central test team, or squads are declared owners without skills, time, or standards.',
      'An operating model is useful when a squad can follow it on a normal week, and when a leader can see where ownership actually sits.',
    ],
    articleSlugs: [
      'quality-engineering-operating-model',
      'distributed-testing-teams',
      'multiple-agile-squads',
    ],
    ctaText:
      'If operating models, roles, or quality ownership are still unclear across squads, Advisory is the place to start a conversation.',
    ...parent,
  },
  'quality-governance-risk': {
    id: 'quality-governance-risk',
    path: '/engineering-excellence/quality-governance-risk',
    kind: 'topic',
    title: 'Quality Governance & Risk',
    subtitle:
      'Standards, controls, accountability, and assurance that keep quality inspectable in regulated enterprise delivery.',
    introParagraphs: [
      'Quality governance establishes the standards, controls, accountability, and evidence required to manage quality across technology delivery. Risk management decides which uncertainties are tested, accepted, or escalated.',
      'This topic covers governance frameworks, risk and assurance, regulatory and compliance considerations, quality controls, and enterprise oversight.',
    ],
    meaningHeading: 'What are quality governance and risk?',
    meaningParagraphs: [
      'Governance is the system of standards, decision rights, and records that show quality is managed rather than hoped for. Risk is the possibility that a change, a control gap, or a production failure will harm customers, operations, or the organisation.',
      'Assurance is the evidence that those risks were understood and treated. In regulated delivery, that evidence is part of how the organisation shows control.',
    ],
    whyItMatters: [
      'Informal habits do not survive audit, scale, or a change of team. Leaders need to know what was required, what was proven, what was accepted, and who decided.',
      'Large estates cannot retest everything. Risk-based governance directs effort to the failures that would actually matter.',
      'Good governance protects delivery as well as compliance. It gives teams a clear standard and gives leaders a defendable view of residual risk.',
    ],
    coverageAreas: [
      {
        title: 'Quality governance frameworks',
        description:
          'The policies, standards, forums, and records that keep quality decisions consistent across products and platforms.',
      },
      {
        title: 'Risk management and assurance',
        description:
          'How risks are identified, ranked, treated, and evidenced, including the residual risk that remains after testing.',
      },
      {
        title: 'Regulatory and compliance considerations',
        description:
          'The records and controls regulated organisations need to show what was tested, what was accepted, and who made the decision.',
      },
      {
        title: 'Quality controls and standards',
        description:
          'Definition of done, review rules, environment standards, and the few controls that change behaviour rather than only paperwork.',
      },
      {
        title: 'Enterprise quality oversight',
        description:
          'How leadership inspects quality across the estate without turning every squad into a reporting function.',
      },
    ],
    enterprisePerspective: [
      'Governance earns its place when it changes what leaders can see and what teams can do. A control that nobody can explain is bureaucracy.',
      'The implementation challenge is proportionality. Too little control leaves risk invisible. Too much control slows delivery and trains teams to satisfy a checklist.',
      'Oversight should focus on the decisions that matter: exceptions, high-risk releases, recurring production failure, and whether standards are actually in use.',
    ],
    ctaText:
      'If quality standards, controls, or residual risk are hard to inspect, Advisory is the place to start a conversation.',
    ...parent,
  },
  'engineering-metrics-performance': {
    id: 'engineering-metrics-performance',
    path: '/engineering-excellence/engineering-metrics-performance',
    kind: 'topic',
    title: 'Engineering Metrics & Performance',
    subtitle:
      'Measures that show delivery performance, quality effectiveness, and production outcomes leaders can act on.',
    introParagraphs: [
      'Engineering metrics make delivery and quality inspectable. They should help leaders see flow, stability, test effectiveness, and production quality, rather than decorate a status report.',
      'This topic covers performance measurement, DORA metrics, quality KPIs, defect leakage, and executive reporting.',
    ],
    meaningHeading: 'What are engineering metrics and performance measures?',
    meaningParagraphs: [
      'Performance measurement asks how quickly and reliably the organisation can deliver change. Quality measurement asks whether that change is fit for use, and whether defects escape into production.',
      'DORA metrics describe delivery performance: deployment frequency, lead time, change failure rate, and recovery time. Quality KPIs add coverage, defect trends, leakage, and the usefulness of the test signal itself.',
    ],
    whyItMatters: [
      'Without measures, improvement programmes become stories. Leaders cannot tell whether delivery is getting safer, only whether teams look busy.',
      'The wrong metrics create theatre. Test-case counts and pass rates can rise while customers still receive escaped defects.',
      'Useful metrics connect engineering work to business outcomes: faster learning, fewer failed changes, and a release decision based on evidence.',
    ],
    coverageAreas: [
      {
        title: 'Engineering performance measurement',
        description:
          'A small set of measures that show flow, stability, and the constraints that actually slow delivery.',
      },
      {
        title: 'DORA metrics',
        description:
          'Deployment frequency, lead time, change failure rate, and time to restore, used as a system view rather than a squad league table.',
      },
      {
        title: 'Quality KPIs and test effectiveness',
        description:
          'Whether testing finds the defects that matter, whether automation signal is trusted, and whether coverage matches risk.',
      },
      {
        title: 'Defect leakage and production quality',
        description:
          'Escaped defects, incident trends, and the production evidence that shows whether pre-release quality held.',
      },
      {
        title: 'Executive reporting and dashboards',
        description:
          'Reporting that supports a decision: residual risk, trend, and ownership, rather than a wall of activity charts.',
      },
    ],
    enterprisePerspective: [
      'Enterprise dashboards fail when every team reports a different definition of the same metric. Standardise the few measures that leadership will actually use.',
      'DORA metrics are useful at system level. Using them to rank squads usually produces gaming, not improvement.',
      'A metric belongs in executive reporting when someone can explain the trend, the owner, and the action. If it cannot change a decision, it does not need a tile.',
    ],
    articleSlugs: ['quality-engineering-kpi-framework'],
    ctaText:
      'If engineering metrics or quality reporting are hard to trust, Advisory is the place to start a conversation.',
    ...parent,
  },
  'release-confidence-assurance': {
    id: 'release-confidence-assurance',
    path: '/engineering-excellence/release-confidence-assurance',
    kind: 'topic',
    title: 'Release Confidence & Assurance',
    subtitle:
      'The evidence, gates, and decisions that show whether a change is ready for production.',
    introParagraphs: [
      'Release confidence is the ability to decide, with evidence, whether a change is ready to go live. Assurance is the record of what was proven, what was accepted, and who made the decision.',
      'This topic covers release readiness, quality gates, production readiness, release risk assessment, and go or no-go decision frameworks.',
    ],
    meaningHeading: 'What are release confidence and assurance?',
    meaningParagraphs: [
      'Release readiness is more than a green pipeline. It is a view of scope, risk, test evidence, operational preparedness, and the residual risk that will enter production with the change.',
      'A quality gate is a decision point with a rule. Production readiness includes support, monitoring, rollback, and the operational conditions the change needs in order to be safe.',
    ],
    whyItMatters: [
      'Leaders still have to decide, even when the estate is too large to retest in full. The question is whether remaining risk is visible, owned, and acceptable.',
      'Weak release practice produces two failures: changes that should have stopped, and changes that wait because nobody can assemble the evidence.',
      'Clear gates and decision rights protect customers and keep delivery moving. Confidence is a property of the evidence, not of the meeting.',
    ],
    coverageAreas: [
      {
        title: 'Release readiness',
        description:
          'The evidence pack that shows scope, coverage, known defects, exceptions, and operational preparedness before go-live.',
      },
      {
        title: 'Quality gates and release criteria',
        description:
          'The few rules that can stop a change, the evidence those rules require, and who owns an exception.',
      },
      {
        title: 'Production readiness',
        description:
          'Monitoring, support, rollback, data, and operational conditions that decide whether a release can be lived with after deploy.',
      },
      {
        title: 'Release risk assessment',
        description:
          'How change risk is judged from impact, complexity, coverage, and production history, rather than from calendar pressure alone.',
      },
      {
        title: 'Go or no-go decision frameworks',
        description:
          'A decision process leaders can defend: who attends, what evidence is required, and how residual risk is recorded.',
      },
    ],
    enterprisePerspective: [
      'A release is ready when the remaining risk is visible, owned, and acceptable for the customers and the regulator who will live with it.',
      'Enterprise release forums fail when they become status theatre. The useful conversation is about exceptions, uncovered risk, and whether the organisation can operate the change.',
      'Gates should be few and real. A gate that never stops anything is a ceremony. A gate with no owner is a delay.',
    ],
    articleSlugs: [
      'release-readiness',
      'banking-release-readiness-framework',
      'enterprise-regression-testing',
      'performance-and-resilience',
    ],
    ctaText:
      'If go-live decisions or release evidence are hard to inspect, Advisory is the place to start a conversation.',
    ...parent,
  },
};
