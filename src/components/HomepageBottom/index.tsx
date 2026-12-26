import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';

export default function HomepageBottom(): ReactNode {
  return (
    <section className="gain-home-bottom">
      <div className="container">
        <section className="gain-latest-insights">
          <div className="gain-latest-insights__header">
            <div className="gain-latest-insights__intro">
              <h2>Latest Insights</h2>
              <p>
                Quality Engineering strategy, automation, testing at scale, and AI quality notes for
                engineering leaders.
              </p>
            </div>
            <Link to="/insights" className="gain-latest-insights__view-all">
              View all insights →
            </Link>
          </div>
          <div className="gain-latest-insights__grid">
            <div className="gain-latest-insights__card">
              <h3>Insights are forthcoming</h3>
              <p>
                The article library is ready. The first Quality Engineering articles will appear here
                as they are published.
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
