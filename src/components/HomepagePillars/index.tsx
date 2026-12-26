import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

const pillars = [
  {
    icon: '▣',
    title: 'Quality Leadership',
    description: 'Strategy, operating models, governance, and release confidence.',
    to: '/strategy',
    color: 'blue',
  },
  {
    icon: '◎',
    title: 'Testing at Scale',
    description: 'Multi-squad delivery, distributed teams, and release readiness across the estate.',
    to: '/insights',
    color: 'green',
  },
  {
    icon: '⚙',
    title: 'Automation',
    description: 'Ownership, CI/CD, and release evidence from automated checks.',
    to: '/insights',
    color: 'purple',
  },
  {
    icon: '◇',
    title: 'AI Assurance',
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
              Where this publication focuses: Quality Leadership, testing at scale, automation, and AI
              assurance.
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
