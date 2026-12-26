import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';

function isActive(pathname: string, to: string): boolean {
  return pathname === to || pathname === `${to}/`;
}

export default function InsightsTagsNav(): ReactNode {
  const {pathname} = useLocation();

  return (
    <div className="gain-insights-tags-nav">
      <div className="gain-insights-tags-row gain-insights-tags-row--domain">
        <span className="gain-insights-tags-row__label">Pillar</span>
        <nav className="gain-insights-tags" aria-label="Filter insights by pillar">
          <Link
            to="/insights"
            className={clsx('gain-insights-tags__link', {
              'gain-insights-tags__link--active': isActive(pathname, '/insights'),
            })}>
            All
          </Link>
        </nav>
      </div>
    </div>
  );
}
