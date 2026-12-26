import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageIdentity from '@site/src/components/HomepageIdentity';
import HomepagePillars from '@site/src/components/HomepagePillars';
import HomepageBottom from '@site/src/components/HomepageBottom';
import {
  leadershipScale,
  linkedInProfileUrl,
  profileCardBio,
  profileHeroBio,
  profileName,
  profilePhotoUrl,
} from '@site/src/data/aboutProfile';

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Quality Engineering leader for strategy, operating models, release confidence, and AI assurance. Building in public at ektasharma.dev.">
      <header className="gain-hero">
        <div className="container">
          <div className="gain-hero__grid">
            <div className="gain-hero__main">
              <h1 className="gain-hero__title">
                Quality Engineering leader for strategy, operating models, and release confidence.
              </h1>
              <p className="gain-hero__subtitle">
                {profileHeroBio} Quality at Scale is the publication for Quality Engineering
                strategy, delivery at scale, and AI assurance.
              </p>
              <ul className="gain-hero__scale" aria-label="Leadership scale">
                {leadershipScale.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="gain-hero__buttons">
                <Link className="gain-btn-primary" to="/about">
                  About me
                </Link>
                <Link className="gain-btn-outline" to="/advisory">
                  Advisory
                </Link>
              </div>
              <p className="gain-hero__footnote">
                <Link to="/insights">Explore Insights →</Link>
              </p>
            </div>
            <aside className="gain-hero__profile" aria-label="About Ekta Sharma">
              <img
                className="gain-hero__photo"
                src={profilePhotoUrl}
                alt={profileName}
                width={160}
                height={160}
                loading="eager"
              />
              <p className="gain-hero__profile-name">{profileName}</p>
              <p className="gain-hero__profile-bio">{profileCardBio}</p>
              <div className="gain-hero__profile-links">
                <Link className="gain-hero__profile-link" to="/about">
                  About me →
                </Link>
                <a
                  className="gain-hero__profile-link"
                  href={linkedInProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer">
                  LinkedIn
                </a>
              </div>
            </aside>
          </div>
        </div>
      </header>
      <main>
        <HomepageIdentity />
        <HomepagePillars />
        <HomepageBottom />
      </main>
    </Layout>
  );
}
