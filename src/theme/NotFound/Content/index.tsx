import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from '../styles.module.css';

type Props = {
  className?: string;
};

export default function NotFoundContent({className}: Props): ReactNode {
  return (
    <main className={clsx(styles.notFound, className)}>
      <div className={styles.content}>
        <p className={styles.code}>404</p>
        <Heading as="h1" className={styles.title}>
          This page could not be found.
        </Heading>
        <p className={styles.lead}>
          The link may be out of date, or the page may have moved. Start from Home, Insights, or
          About.
        </p>
        <div className={styles.actions}>
          <Link className="gain-btn-primary" to="/">
            Take me home
          </Link>
          <Link className="gain-btn-outline" to="/insights">
            Read Insights instead
          </Link>
        </div>
      </div>
    </main>
  );
}
