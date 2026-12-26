import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

const pillars = [
  {
    icon: '▣',
    title: 'Quality Engineering Strategy',
    description: 'Operating models, governance, and transformation from QA to Quality Engineering.',
    to: '/strategy',
    color: 'blue',
  },
  {
    icon: '⚙',
    title: 'Test Automation',
    description: 'Automation architecture, CI/CD integration, and maintainable engineering practice.',
    to: '/automation',
    color: 'purple',
  },
  {
    icon: '◎',
    title: 'Testing at Scale',
    description: 'Multi-squad delivery, distributed teams, and release readiness across the estate.',
    to: '/scale',
    color: 'green',
  },
  {
    icon: '◇',
    title: 'AI Quality Engineering',
    description: 'Evaluation, reliability, and assurance for AI-powered applications and agents.',
    to: '/ai-quality',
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
              Where this publication focuses: strategy, automation, testing at scale, and AI quality.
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
