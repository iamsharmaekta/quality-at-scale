import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import SectionPageLayout from '@site/src/components/SectionPageLayout';
import {type DomainPageConfig} from '@site/src/data/domainPages';
import styles from './domain-page.module.css';

type DomainPageProps = {
  config: DomainPageConfig;
};

export default function DomainPage({config}: DomainPageProps): ReactNode {
  return (
    <SectionPageLayout
      title={config.title}
      subtitle={config.subtitle}
      sectionLabel="Domains"
      hideNav
    >
      <div className={styles.tabBox}>
        <h2 className={styles.tabBoxTitle}>What this section covers</h2>
        {config.meaningParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className={styles.tabBox}>
        <h2 className={styles.tabBoxTitle}>Topics</h2>
        <p className={styles.lead}>{config.whenToUse}</p>
        <div className={styles.coverageList}>
          {config.coverageAreas.map((area) => (
            <div key={area.title} className={styles.coverageItem}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </div>
          ))}
        </div>
      </div>

      {config.relatedPages && config.relatedPages.length > 0 ? (
        <div className={styles.tabBox}>
          <h2 className={styles.tabBoxTitle}>{config.relatedHeading ?? 'Related pages'}</h2>
          {config.relatedIntro ? <p className={styles.exploreIntro}>{config.relatedIntro}</p> : null}
          <div className={styles.exploreGrid}>
            {config.relatedPages.map((page) => (
              <Link key={page.to} to={page.to} className={styles.exploreTile}>
                <h3 className={styles.exploreTileTitle}>{page.title}</h3>
                <p className={styles.exploreTileDesc}>{page.description}</p>
                <span className={styles.exploreTileLink}>Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <div className={styles.ctaBox}>
        <p>{config.ctaText}</p>
        <Link to="/advisory" className={styles.ctaLink}>
          Explore advisory →
        </Link>
      </div>
    </SectionPageLayout>
  );
}
