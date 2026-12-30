import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {INSIGHT_TAG_GROUPS} from '@site/src/data/insightTags';
import {useInsightTagPermalinks} from '@site/src/hooks/useInsightPosts';

function isActive(pathname: string, to: string): boolean {
  return pathname === to || pathname === `${to}/`;
}

export default function InsightsTagsNav(): ReactNode {
  const {pathname} = useLocation();
  const tagPermalinks = useInsightTagPermalinks();
  const typeGroup = INSIGHT_TAG_GROUPS.find((group) => group.id === 'type');
  const typeTags = (typeGroup?.tags ?? []).filter((tag) => tagPermalinks.has(tag.to));

  return (
    <div className="gain-insights-tags-nav">
      <div className="gain-insights-tags-row gain-insights-tags-row--domain">
        <span className="gain-insights-tags-row__label">Insights</span>
        <nav className="gain-insights-tags" aria-label="Insights feed">
          <Link
            to="/insights"
            className={clsx('gain-insights-tags__link', {
              'gain-insights-tags__link--active': isActive(pathname, '/insights'),
            })}>
            All
          </Link>
        </nav>
      </div>
      {typeTags.length > 0 ? (
        <div className="gain-insights-tags-row gain-insights-tags-row--topic">
          <span className="gain-insights-tags-row__label">Type</span>
          <nav className="gain-insights-tags" aria-label="Filter insights by type">
            {typeTags.map((tag) => (
              <Link
                key={tag.id}
                to={tag.to}
                className={clsx('gain-insights-tags__link', {
                  'gain-insights-tags__link--active': isActive(pathname, tag.to),
                })}>
                {tag.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
