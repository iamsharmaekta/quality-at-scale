import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {findTypeTag, TYPE_TAG_LABELS} from '@site/src/data/insightTags';
import {useInsightPosts} from '@site/src/hooks/useInsightPosts';

function formatInsightDate(date: string): string {
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return parsed.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function HomepageBottom(): ReactNode {
  const posts = useInsightPosts()
    .filter((post) => !post.draft)
    .slice(0, 4);

  return (
    <section className="gain-home-bottom">
      <div className="container">
        <section className="gain-latest-insights">
          <div className="gain-latest-insights__header">
            <div className="gain-latest-insights__intro">
              <h2>Latest Insights</h2>
              <p>
                Quality Engineering strategy, Quality Governance, release confidence, and AI
                assurance notes for engineering leaders.
              </p>
            </div>
            <Link to="/insights" className="gain-latest-insights__view-all">
              View all insights →
            </Link>
          </div>
          <div className="gain-latest-insights__grid">
            {posts.length > 0 ? (
              posts.map((post) => {
                const typeTag = findTypeTag(post.tags);

                return (
                  <Link key={post.permalink} to={post.permalink} className="gain-latest-insights__card">
                    {typeTag ? (
                      <span className={`gain-latest-insights__tag gain-latest-insights__tag--${typeTag}`}>
                        {TYPE_TAG_LABELS[typeTag]}
                      </span>
                    ) : null}
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <footer>{formatInsightDate(post.date)}</footer>
                  </Link>
                );
              })
            ) : (
              <div className="gain-latest-insights__card">
                <h3>Insights are forthcoming</h3>
                <p>
                  The article library is ready. The first Quality Engineering articles will appear
                  here as they are published.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
