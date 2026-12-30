import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

const capabilities = [
  {
    letter: 'S',
    name: 'Strategy',
    keywords: 'Operating models, Quality Governance, transformation',
    color: 'g',
  },
  {
    letter: 'E',
    name: 'Engineering',
    keywords: 'Delivery capability, CI/CD, release confidence',
    color: 'a',
  },
  {
    letter: 'A',
    name: 'Assurance',
    keywords: 'Scale, reliability, evidence for go-live',
    color: 'i',
  },
  {
    letter: 'F',
    name: 'Future',
    keywords: 'AI assurance, evaluation, emerging practice',
    color: 'n',
  },
] as const;

export default function HomepageIdentity(): ReactNode {
  return (
    <section className="gain-home-system">
      <div className="container">
        <div className="gain-home-system__box">
          <div className="gain-home-system__header">
            <div className="gain-home-system__intro">
              <h2>Editorial identity</h2>
              <p className="gain-home-system__title">Quality at Scale</p>
              <p className="gain-home-system__subtitle">
                Engineering Quality. Building Confidence at Scale. Strategy, assurance, and
                delivery capability for enterprise quality in the AI era.
              </p>
            </div>
            <Link to="/insights" className="gain-home-system__view-all">
              Read insights →
            </Link>
          </div>
          <div className="gain-home-system__grid">
            {capabilities.map((item) => (
              <div
                key={item.letter}
                className={clsx('gain-home-system__item', `gain-home-system__item--${item.color}`)}>
                <span className="gain-home-system__letter">{item.letter}</span>
                <h3>{item.name}</h3>
                <p className="gain-home-system__keywords">{item.keywords}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
