import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import {
  credentialIssuers,
  credentialTabs,
  credentials,
  getCredentialsByTab,
  linkedInProfileUrl,
  type Credential,
  type CredentialArea,
  type CredentialIssuerKey,
  type CredentialTabId,
} from '@site/src/data/aboutProfile';
import styles from './credentials.module.css';

const areaLabels: Record<CredentialArea, string> = {
  leadership: 'Leadership',
  quality: 'Quality',
  cloud: 'Cloud',
  banking: 'Banking',
};

function CredentialSummary({tab}: {tab: CredentialTabId}): ReactNode {
  const items = getCredentialsByTab(tab);
  const currentCount = items.filter((item) => item.status === 'current').length;
  const issuerCount = new Set(items.map((item) => item.issuerKey)).size;

  return (
    <div className={styles.summary}>
      <div className={styles.summaryStat}>
        <span className={styles.summaryValue}>{items.length}</span>
        <span className={styles.summaryLabel}>Credentials</span>
      </div>
      <div className={styles.summaryStat}>
        <span className={styles.summaryValue}>{currentCount}</span>
        <span className={styles.summaryLabel}>Current</span>
      </div>
      <div className={styles.summaryStat}>
        <span className={styles.summaryValue}>{issuerCount}</span>
        <span className={styles.summaryLabel}>Issuers</span>
      </div>
    </div>
  );
}

function CredentialRow({credential}: {credential: Credential}): ReactNode {
  const metaParts = [
    areaLabels[credential.area],
    credential.issued,
  ].filter(Boolean);

  return (
    <li className={clsx(styles.credentialRow, styles.credentialRowCurrent)}>
      <div className={styles.credentialRowMain}>
        <div className={styles.credentialTitleRow}>
          <p className={styles.credentialTitle}>{credential.title}</p>
        </div>
        {metaParts.length > 0 ? (
          <p className={styles.credentialMeta}>{metaParts.join(' · ')}</p>
        ) : null}
      </div>
    </li>
  );
}

function CredentialCards({tab}: {tab: CredentialTabId}): ReactNode {
  const items = getCredentialsByTab(tab);
  const byIssuer = new Map<CredentialIssuerKey, Credential[]>();

  for (const credential of items) {
    const existing = byIssuer.get(credential.issuerKey);
    if (existing) {
      existing.push(credential);
    } else {
      byIssuer.set(credential.issuerKey, [credential]);
    }
  }

  if (byIssuer.size === 0) {
    return <p className={styles.empty}>No credentials in this category.</p>;
  }

  return (
    <div className={styles.grid}>
      {[...byIssuer.entries()].map(([issuerKey, issuerCredentials]) => {
        const issuer = credentialIssuers[issuerKey];
        return (
          <article key={issuerKey} className={styles.issuerCard}>
            <header className={styles.issuerHeader}>
              <div className={styles.issuerBrand}>
                <div>
                  <h3 className={styles.issuerName}>{issuer.name}</h3>
                  <p className={styles.issuerCount}>
                    {issuerCredentials.length} credential
                    {issuerCredentials.length === 1 ? '' : 's'}
                  </p>
                </div>
              </div>
            </header>
            <ul className={styles.credentialList}>
              {issuerCredentials.map((credential) => (
                <CredentialRow key={credential.title} credential={credential} />
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}

export default function CredentialsTab(): ReactNode {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Credentials</h2>
        <p className={styles.lead}>
          Professional credentials across project leadership, software testing, cloud foundations,
          automation, and banking. Education: Bachelor of Engineering, Computer Software
          Engineering, Apeejay College of Engineering (2008–2012).
        </p>
      </div>

      <Tabs queryString="area" defaultValue="all" className={styles.filterTabs}>
        {credentialTabs.map((tab) => (
          <TabItem key={tab.id} value={tab.id} label={tab.label}>
            <CredentialSummary tab={tab.id} />
            <CredentialCards tab={tab.id} />
          </TabItem>
        ))}
      </Tabs>

      <p className={styles.footnote}>
        Full verification available on <Link to={linkedInProfileUrl}>LinkedIn</Link>.
      </p>
    </div>
  );
}
