import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import SectionPageLayout from '@site/src/components/SectionPageLayout';
import {sectionNavs, type DomainPageConfig} from '@site/src/data/domainPages';
import {postsForDomain, useInsightPosts} from '@site/src/hooks/useInsightPosts';
import styles from './domain-page.module.css';

type DomainPageProps = {
  config: DomainPageConfig;
};

function CoverageCards({
  areas,
  linked,
}: {
  areas: DomainPageConfig['coverageAreas'];
  linked: boolean;
}): ReactNode {
  if (linked) {
    return (
      <div className={styles.exploreGrid}>
        {areas.map((area) =>
          area.to ? (
            <Link key={area.title} to={area.to} className={styles.exploreTile}>
              <h3 className={styles.exploreTileTitle}>{area.title}</h3>
              <p className={styles.exploreTileDesc}>{area.description}</p>
              <span className={styles.exploreTileLink}>Open overview →</span>
            </Link>
          ) : (
            <div key={area.title} className={styles.coverageItem}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </div>
          ),
        )}
      </div>
    );
  }

  return (
    <div className={styles.exploreGrid}>
      {areas.map((area) => (
        <div key={area.title} className={styles.conceptTile}>
          <h3 className={styles.exploreTileTitle}>{area.title}</h3>
          <p className={styles.exploreTileDesc}>{area.description}</p>
        </div>
      ))}
    </div>
  );
}

export default function DomainPage({config}: DomainPageProps): ReactNode {
  const posts = useInsightPosts();
  const articles = postsForDomain(posts, {
    articleTagIds: config.articleTagIds,
    articleSlugs: config.articleSlugs,
  });
  const sectionNav = sectionNavs[config.sectionNav];
  const isPillar = config.kind === 'pillar';
  const breadcrumbs = isPillar
    ? [{label: config.title}]
    : [
        {label: config.parentLabel ?? sectionNav.label, href: config.parentPath},
        {label: config.title},
      ];

  return (
    <SectionPageLayout
      title={config.title}
      subtitle={config.subtitle}
      description={config.subtitle}
      sectionLabel={sectionNav.label}
      navItems={[...sectionNav.items]}
      activeHref={config.path}
      breadcrumbs={breadcrumbs}
    >
      <div className={styles.intro}>
        {config.introParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {!isPillar && config.meaningParagraphs && config.meaningParagraphs.length > 0 ? (
        <div className={styles.tabBox}>
          <h2 className={styles.tabBoxTitle}>{config.meaningHeading ?? 'What is it?'}</h2>
          {config.meaningParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}

      <div className={styles.tabBox}>
        <h2 className={styles.tabBoxTitle}>{isPillar ? 'Why it matters' : 'Why does it matter?'}</h2>
        {config.whyItMatters.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className={styles.tabBox}>
        <h2 className={styles.tabBoxTitle}>
          {isPillar ? 'Explore the discipline' : 'Key concepts & areas'}
        </h2>
        <CoverageCards areas={config.coverageAreas} linked={isPillar} />
      </div>

      {isPillar && config.principles && config.principles.length > 0 ? (
        <div className={styles.tabBox}>
          <h2 className={styles.tabBoxTitle}>Key principles</h2>
          <div className={styles.coverageList}>
            {config.principles.map((principle) => (
              <div key={principle.title} className={styles.coverageItem}>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className={styles.tabBox}>
        <h2 className={styles.tabBoxTitle}>
          {isPillar ? 'Enterprise perspective' : 'Enterprise considerations'}
        </h2>
        {config.enterprisePerspective.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {articles.length > 0 ? (
        <div className={styles.tabBox}>
          <h2 className={styles.tabBoxTitle}>Related insights</h2>
          <ul className={styles.articleList}>
            {articles.map((article) => (
              <li key={article.permalink} className={styles.articleItem}>
                <Link to={article.permalink} className={styles.articleLink}>
                  {article.title}
                </Link>
                {article.description ? (
                  <p className={styles.articleDesc}>{article.description}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {config.ctaText ? (
        <div className={styles.ctaBox}>
          <p>{config.ctaText}</p>
          <Link to="/advisory" className={styles.ctaLink}>
            Explore advisory →
          </Link>
        </div>
      ) : null}
    </SectionPageLayout>
  );
}
