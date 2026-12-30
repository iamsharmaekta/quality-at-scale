import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

const pillars = [
  {
    icon: '▣',
    title: 'Engineering Excellence',
    description:
      'Engineering strategy, leadership, operating models, governance, metrics, and release confidence for reliable enterprise delivery.',
    to: '/engineering-excellence',
    color: 'blue',
  },
  {
    icon: '⚙',
    title: 'Automation',
    description:
      'Test automation strategy, UI and API automation, CI/CD, continuous testing, and scalable automation frameworks.',
    to: '/automation',
    color: 'purple',
  },
  {
    icon: '◇',
    title: 'AI Assurance',
    description:
      'AI testing strategy, LLM evaluation, agentic AI testing, prompt testing, reliability, and safety.',
    to: '/ai-assurance',
    color: 'orange',
  },
] as const;

export default function HomepagePillars(): ReactNode {
  return (
    <section className="gain-home-pillars">
      <div className="container">
        <div className="gain-home-pillars__header">
          <div className="gain-home-pillars__intro">
            <h2>Core Domains</h2>
            <p>
              Three knowledge pillars: Engineering Excellence, Automation, and AI Assurance.
            </p>
          </div>
        </div>
        <div className="gain-home-pillars__grid">
          {pillars.map((pillar) => (
            <Link
              key={pillar.title}
              to={pillar.to}
              className={clsx('gain-home-pillar', `gain-home-pillar--${pillar.color}`)}>
              <div className="gain-home-pillar__icon">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <span className="gain-home-pillar__link">Explore →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
