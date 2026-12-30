import type {DomainPageConfig} from '@site/src/data/domainPageTypes';

const parent = {
  sectionNav: 'ai-assurance' as const,
  parentPath: '/ai-assurance',
  parentLabel: 'AI Assurance',
};

export const aiAssurancePages: Record<string, DomainPageConfig> = {
  'ai-assurance': {
    id: 'ai-assurance',
    path: '/ai-assurance',
    kind: 'pillar',
    title: 'AI Assurance',
    subtitle:
      'Building trust in AI-powered systems through testing, evaluation, reliability and responsible AI practices.',
    introParagraphs: [
      'AI Assurance explores how organisations validate, evaluate and govern AI-powered systems to ensure they are accurate, reliable, safe and fit for business use.',
      'Traditional software testing alone cannot establish the quality of AI systems. New approaches are required to evaluate model behaviour, prompt reliability, autonomous agents, AI risks and ongoing production performance.',
    ],
    whyItMatters: [
      'AI systems change with data, prompts, tools, and model versions. A single successful demo does not prove the system will behave safely next week.',
      'Engineering leaders need a way to evaluate quality, reliability, and safety before AI features reach customers, and a way to keep watching after release.',
      'The business benefit is trust that can be inspected: evaluation evidence, known failure modes, guardrails, and production signals that show the system is still fit for use.',
    ],
    coverageAreas: [
      {
        title: 'AI Testing Strategy',
        description:
          'How AI features fit the assurance lifecycle, risk model, testing approach, and governance of a release decision.',
        to: '/ai-assurance/ai-testing-strategy',
      },
      {
        title: 'LLM Evaluation & Evals',
        description:
          'Datasets, accuracy, groundedness, hallucination detection, RAG evaluation, and automated evals.',
        to: '/ai-assurance/llm-evaluation',
      },
      {
        title: 'Agentic AI Testing',
        description:
          'Agent workflows, tool calling, MCP, multi-agent systems, autonomous actions, and failure handling.',
        to: '/ai-assurance/agentic-ai-testing',
      },
      {
        title: 'Prompt Testing',
        description:
          'Prompt reliability, regression, injection and adversarial testing, versioning, and evaluation.',
        to: '/ai-assurance/prompt-testing',
      },
      {
        title: 'AI Reliability & Safety',
        description:
          'Robustness, bias and fairness, security, explainability, guardrails, responsible AI, and production monitoring.',
        to: '/ai-assurance/reliability-and-safety',
      },
    ],
    principles: [
      {
        title: 'Fluency is not assurance',
        description:
          'A well-written answer can still be wrong, ungrounded, or unsafe. Measure the job the system is meant to do.',
      },
      {
        title: 'Evaluate the system, not only the model',
        description:
          'Prompts, retrieval, tools, guardrails, and workflow all shape behaviour. Model benchmarks alone do not prove the product.',
      },
      {
        title: 'Evidence must be rerunnable',
        description:
          'When the model, prompt, or corpus changes, evaluation should be repeatable. A one-off review is an opinion.',
      },
      {
        title: 'Actions need a higher bar than text',
        description:
          'Agents that call tools or change records must be tested for permissions, outcomes, stop conditions, and audit.',
      },
      {
        title: 'Safety continues after release',
        description:
          'AI behaviour can drift without a conventional code change. Production monitoring and rollback belong in the assurance model.',
      },
      {
        title: 'Keep AI inside the release decision',
        description:
          'A separate AI quality track that never meets the go-live conversation will not protect customers.',
      },
    ],
    enterprisePerspective: [
      'AI Assurance belongs in the same release conversation as any other high-risk capability. Evaluation evidence should be inspectable, repeatable, and owned.',
      'Enterprise adoption often races ahead of evaluation design. Teams connect a model, tune a prompt, and treat a demo as proof. The missing pieces are datasets, scoring, residual risk, and production watch.',
      'Governance should name who evaluates, who accepts risk, and who can stop a feature. Responsible AI is an operating practice, not a policy page.',
    ],
    articleTagIds: ['ai-quality'],
    ctaText:
      'If you are assuring AI-powered applications and need a quality conversation, Advisory is the place to start.',
    sectionNav: 'ai-assurance',
  },
  'ai-testing-strategy': {
    id: 'ai-testing-strategy',
    path: '/ai-assurance/ai-testing-strategy',
    kind: 'topic',
    title: 'AI Testing Strategy',
    subtitle:
      'How AI features are proven before release and watched after it, inside the wider Quality Engineering system.',
    introParagraphs: [
      'An AI testing strategy decides how AI features are proven before release and watched after it. It names the risks, the evidence, and the owner of the decision.',
      'This topic covers the AI quality strategy and assurance lifecycle, AI risk assessment, traditional versus AI testing, methodologies, and governance frameworks.',
    ],
    meaningHeading: 'What is an AI testing strategy?',
    meaningParagraphs: [
      'An AI testing strategy belongs inside the wider Quality Engineering strategy. AI does not get a separate quality system. It gets the same demand for inspectable evidence, applied to behaviour that can change with data, prompts, and models.',
      'It covers the assurance lifecycle: intended use, risk assessment, evaluation design, release evidence, and production monitoring.',
    ],
    whyItMatters: [
      'Teams often treat a successful demo as proof. The system then reaches customers without a clear view of failure modes, residual risk, or who can stop the release.',
      'Leaders need AI features to enter the same release conversation as any other high-risk capability. Strategy is what makes that conversation possible.',
      'Traditional software testing still matters for the surrounding application. It does not, by itself, show that model behaviour is accurate, grounded, or safe.',
    ],
    coverageAreas: [
      {
        title: 'AI quality strategy and assurance lifecycle',
        description:
          'How AI quality is planned from intended use through evaluation, release, and production learning.',
      },
      {
        title: 'AI risk assessment',
        description:
          'The harms, failure modes, and misuse cases that decide how much evaluation and control a feature needs.',
      },
      {
        title: 'Traditional software testing vs AI testing',
        description:
          'Where conventional checks still apply, and where probabilistic, open-ended behaviour needs evaluation rather than a single expected output.',
      },
      {
        title: 'AI testing approaches and methodologies',
        description:
          'Scenario design, evals, red teaming, human review, and the mix of methods a given AI feature actually requires.',
      },
      {
        title: 'AI governance and assurance frameworks',
        description:
          'Standards, decision rights, records, and oversight that keep AI quality inspectable across teams.',
      },
    ],
    enterprisePerspective: [
      'An AI testing strategy should tell a squad what good looks like before the first prompt is tuned. Fluency in a demo is not a coverage plan.',
      'Keep AI inside the release decision. A separate AI quality track that never meets the go-live conversation will not protect customers.',
      'Enterprise governance should scale with risk. A low-stakes drafting assistant and an agent that can move money do not need the same evidence pack.',
    ],
    ctaText:
      'If AI features are reaching delivery without a clear test strategy, Advisory is the place to start a conversation.',
    ...parent,
  },
  'llm-evaluation': {
    id: 'llm-evaluation',
    path: '/ai-assurance/llm-evaluation',
    kind: 'topic',
    title: 'LLM Evaluation & Evals',
    subtitle:
      'Repeatable measurement of accuracy, relevance, groundedness, and failure modes in language-model systems.',
    introParagraphs: [
      'LLM evaluation measures whether a language-model system does the job it claims: accurate enough, relevant to the task, faithful to the source, and honest about what it does not know.',
      'This topic covers evaluation datasets and scenarios, accuracy and groundedness, hallucination detection, RAG evaluation, and evaluation metrics and automated evals.',
    ],
    meaningHeading: 'What are LLM evaluation and evals?',
    meaningParagraphs: [
      'Evaluation is the measurement of language-model behaviour against the task. Evals are the repeatable checks that make that measurement inspectable. They turn a one-off review of sample answers into evidence a release decision can use.',
      'For retrieval-augmented systems, evaluation also asks whether the answer is grounded in the retrieved sources, not only whether it sounds plausible.',
    ],
    whyItMatters: [
      'Language models can sound right and still be wrong. A handful of impressive answers does not show how the system behaves across the cases customers will actually bring.',
      'Leaders need evaluation that can be rerun when the model, prompt, or retrieval corpus changes. Without that, every release is a fresh opinion.',
      'Automated evals do not replace human judgement. They make the judgement sampleable, comparable, and tied to known failure modes.',
    ],
    coverageAreas: [
      {
        title: 'Understanding LLM evaluation',
        description:
          'What evaluation is trying to prove, and why open-ended language output cannot be judged like a fixed expected string.',
      },
      {
        title: 'Evaluation datasets and test scenarios',
        description:
          'The cases, edge conditions, and task examples that represent real use, including the failures the business cannot accept.',
      },
      {
        title: 'Accuracy, relevance and groundedness',
        description:
          'Whether answers are correct, on task, and supported by the sources or context they claim to use.',
      },
      {
        title: 'Hallucination detection',
        description:
          'How often the system invents facts, citations, or confidence it cannot support, and how those failures are scored.',
      },
      {
        title: 'RAG evaluation',
        description:
          'Retrieval quality, citation faithfulness, and whether the generated answer stays inside the retrieved evidence.',
      },
      {
        title: 'Evaluation metrics and automated evals',
        description:
          'Scoring methods, model-graded checks, and the records that let an eval be rerun after a change.',
      },
    ],
    enterprisePerspective: [
      'An eval is useful when it can be rerun and explained. A score with no cases, no owner, and no link to the release decision is a dashboard, not assurance.',
      'Measure the job, not the prose. Customers live with wrong answers, not with how fluent those answers sounded.',
      'Enterprise evaluation needs versioned datasets, a known scoring method, and a rule for when a drop in score stops a release. Ad hoc prompt review will not scale.',
    ],
    articleSlugs: ['ai-evaluation-reference-architecture'],
    ctaText:
      'If language-model quality is still judged by demo output, Advisory is the place to start an evaluation conversation.',
    ...parent,
  },
  'agentic-ai-testing': {
    id: 'agentic-ai-testing',
    path: '/ai-assurance/agentic-ai-testing',
    kind: 'topic',
    title: 'Agentic AI Testing',
    subtitle:
      'Testing systems that plan, call tools, and take actions across more than one step.',
    introParagraphs: [
      'Agentic AI testing checks systems that plan, call tools, and take actions across more than one step. The unit of proof is the outcome of the workflow, not a single model reply.',
      'This topic covers AI agents, workflows and orchestration, tool calling and MCP, multi-agent systems, autonomous decisions, and reliability and failure handling.',
    ],
    meaningHeading: 'What is agentic AI testing?',
    meaningParagraphs: [
      'An AI agent is a system that can pursue a goal through a sequence of decisions and actions, often by calling tools, APIs, or other agents. Testing asks whether that sequence stays inside permission, produces the intended outcome, and stops when it should.',
      'MCP and similar tool protocols make integration easier. They do not remove the need to test which tools an agent may call, with which data, and what happens when a call fails.',
    ],
    whyItMatters: [
      'An agent that can act can also act wrongly: calling the wrong system, looping, leaking data, or completing a task in a way the business did not authorise.',
      'Leaders need evidence for the whole path. A well-written intermediate message does not prove the workflow finished safely.',
      'As agents take on operational work, failure handling and audit become release criteria, not afterthoughts.',
    ],
    coverageAreas: [
      {
        title: 'Understanding AI agents',
        description:
          'How agents differ from single-turn assistants, and why goals, memory, and actions change the test problem.',
      },
      {
        title: 'Agent workflows and orchestration',
        description:
          'The planned sequence of steps, hand-offs, and state that must still reach the intended outcome under realistic use.',
      },
      {
        title: 'Tool calling and MCP',
        description:
          'Whether the agent selects a permitted tool, passes the right inputs, and handles tool errors without unsafe retries.',
      },
      {
        title: 'Multi-agent systems',
        description:
          'Coordination, conflicting goals, and the failure modes that appear when more than one agent shares a workflow.',
      },
      {
        title: 'Testing autonomous decisions and actions',
        description:
          'The decisions an agent may take alone, the actions that need confirmation, and the records of what it actually did.',
      },
      {
        title: 'Agent reliability and failure handling',
        description:
          'Stop conditions, escalation, recovery from incomplete context, and behaviour when a tool or downstream system fails.',
      },
    ],
    enterprisePerspective: [
      'Test the action, not the narration. An agent is ready when its workflow, permissions, and stop conditions have been proven under realistic use.',
      'If nobody can reconstruct what the agent did, the organisation cannot assure it. Action logs belong in the release evidence.',
      'Enterprise agent testing needs least-privilege tool access, environment controls, and a path to halt the system. A successful happy-path demo is the start of the work.',
    ],
    ctaText:
      'If agents can act in production without workflow and permission evidence, Advisory is the place to start a conversation.',
    ...parent,
  },
  'prompt-testing': {
    id: 'prompt-testing',
    path: '/ai-assurance/prompt-testing',
    kind: 'topic',
    title: 'Prompt Testing',
    subtitle:
      'How prompt changes, injection, and instruction conflict affect system behaviour.',
    introParagraphs: [
      'Prompt testing checks how instructions shape system behaviour. A prompt is part of the product: change it, and the system can change with it.',
      'This topic covers prompt engineering versus prompt testing, reliability and consistency, regression testing, injection and adversarial testing, and prompt versioning.',
    ],
    meaningHeading: 'What is prompt testing?',
    meaningParagraphs: [
      'Prompt engineering is the craft of writing instructions that steer a model. Prompt testing is the evidence that those instructions still produce the intended behaviour across cases, edits, and attacks.',
      'That includes ordinary prompt edits, conflicting instructions, and injection attempts that try to override the intended task through user or retrieved content.',
    ],
    whyItMatters: [
      'Prompt changes often ship like copy edits. They can still alter refusals, tool use, tone, and whether the system stays inside its allowed job.',
      'Leaders need prompt changes treated as product changes: reviewed, tested, and reversible. Informal prompt tuning is an ungoverned release.',
      'Consistency matters in enterprise use. The same task should not succeed in a demo and fail, or leak policy, when a customer phrases it differently.',
    ],
    coverageAreas: [
      {
        title: 'Prompt engineering vs prompt testing',
        description:
          'The difference between designing instructions and proving that those instructions remain reliable after change.',
      },
      {
        title: 'Prompt reliability and consistency',
        description:
          'Whether the system holds its task, format, and boundaries across paraphrases, messy input, and repeated runs.',
      },
      {
        title: 'Prompt regression testing',
        description:
          'The known behaviours, refusals, and formats that must survive a prompt update.',
      },
      {
        title: 'Prompt injection and adversarial testing',
        description:
          'Attempts to override the intended task through user input, retrieved documents, or other untrusted content.',
      },
      {
        title: 'Prompt versioning and evaluation',
        description:
          'How prompt versions are recorded, compared, scored, and withdrawn if behaviour shifts.',
      },
    ],
    enterprisePerspective: [
      'A prompt change is a release. If it can alter customer-facing behaviour, it needs the same evidence and ownership as any other change.',
      'Test the instructions the system actually runs, including the ones that arrive from users and retrieved documents.',
      'Enterprise prompt control needs version history, a regression set, and a rollback path. Shared documents and untracked edits are not a control system.',
    ],
    ctaText:
      'If prompt changes are shipping without regression or injection checks, Advisory is the place to start a conversation.',
    ...parent,
  },
  'reliability-and-safety': {
    id: 'reliability-and-safety',
    path: '/ai-assurance/reliability-and-safety',
    kind: 'topic',
    title: 'AI Reliability & Safety',
    subtitle:
      'Whether an AI system keeps doing the intended job, and whether it contains behaviour that would cause harm.',
    introParagraphs: [
      'AI reliability and safety cover whether the system keeps doing the intended job under realistic use, and whether it refuses or contains behaviour that would harm customers, data, or the organisation.',
      'This topic covers robustness, bias and fairness, AI security and safety, explainability, guardrails and responsible AI, and production monitoring.',
    ],
    meaningHeading: 'What are AI reliability and safety?',
    meaningParagraphs: [
      'Reliability is consistent, robust behaviour under the conditions the system will actually meet. Safety is the set of controls that keep harmful, unfair, or unauthorised behaviour from reaching customers or operations.',
      'That includes guardrails, refusal quality, security against abuse, transparency about limits, and the production signals that show whether behaviour has drifted after release.',
    ],
    whyItMatters: [
      'AI systems do not stay still. Data, traffic, prompts, and model versions move. A system that was acceptable at launch can become unsafe or unreliable without a code change that anyone noticed.',
      'Leaders need controls that operate before release and signals that continue after it. Safety that exists only in a pre-production review will not hold in production.',
      'Trust also depends on fairness and explainability where decisions affect people. A system that cannot show why it acted will struggle in regulated or high-stakes use.',
    ],
    coverageAreas: [
      {
        title: 'AI reliability and robustness',
        description:
          'Behaviour under messy input, unexpected sequences, load, and the conditions customers actually create.',
      },
      {
        title: 'Bias and fairness',
        description:
          'Whether outcomes differ unfairly across groups, and how those differences are measured and treated.',
      },
      {
        title: 'AI security and safety',
        description:
          'Abuse, data leakage, unsafe tool use, and the controls that contain harm when the system is attacked or misused.',
      },
      {
        title: 'Explainability and transparency',
        description:
          'What the organisation can show about sources, limits, and the reasons behind an output or action.',
      },
      {
        title: 'Guardrails and responsible AI',
        description:
          'Policy controls, refusal behaviour, human oversight, and the operating practices that keep the system inside its allowed job.',
      },
      {
        title: 'AI production monitoring',
        description:
          'The signals that show whether quality, safety, drift, and incidents remain acceptable after release.',
      },
    ],
    enterprisePerspective: [
      'Safety is a production property. Pre-release checks matter, and so do the signals that show the system is still behaving as intended next week.',
      'A guardrail that nobody monitors is a hope. Reliability and safety need owners, thresholds, and a path to stop the system when those thresholds fail.',
      'Enterprise responsible AI is operational: incident response, rollback of a model or prompt, and a record of residual risk. Policy without those paths will not survive the first serious failure.',
    ],
    ctaText:
      'If AI reliability or safety depends on launch-day confidence alone, Advisory is the place to start a conversation.',
    ...parent,
  },
};
