import type {ReactNode} from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AboutPageLayout from '@site/src/components/AboutPageLayout';
import {backgroundEntries, careerHighlights, leadershipImpact} from '@site/src/data/aboutProfile';
import {aboutTabs, type AboutTabId} from '@site/src/data/sectionNav';
import CredentialsTab from './_credentials-tab';
import CareerTimeline from './_career-timeline';
import styles from './about.module.css';

function AboutTab(): ReactNode {
  return (
    <div className={styles.tabBox}>
      <h2 className={styles.tabBoxTitle}>About</h2>
      <p>
        I am a Quality Engineering and Technology Transformation leader with 14+ years of experience
        leading quality strategy, operating models, and delivery transformation across highly regulated
        banking organisations in Australia, the UAE, and India.
      </p>
      <p>
        Currently I lead a distributed team of 50+ Quality Engineers across Australia, India, and
        Vietnam, supporting 15+ Agile squads delivering customer platforms, contact centre
        technologies, enterprise document services, and marketing platforms.
      </p>
      <p>
        My focus is on building scalable engineering capabilities, strengthening delivery governance,
        and embedding quality throughout the software delivery lifecycle. I work closely with
        technology and business leaders, Platform Engineering, and Site Reliability Engineering
        teams to improve release confidence, platform resilience, and operational performance.
        Automation and CI/CD adoption support that release confidence.
      </p>

      <h3 className={styles.tabSectionTitle}>Leadership impact</h3>
      <ul>
        {leadershipImpact.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3 className={styles.tabSectionTitle}>How I Lead</h3>
      <p>
        Engineering excellence comes from combining strong technical practices with empowered teams,
        clear accountability, and a culture of continuous improvement.
      </p>
      <ul>
        <li>Engineering strategy, operating models, and governance</li>
        <li>Engineering metrics, delivery performance, and executive reporting</li>
        <li>Distributed team leadership, coaching, and capability development</li>
        <li>Risk management, regulatory compliance, and operational resilience</li>
        <li>Vendor management, offshore delivery, and cross-functional collaboration</li>
        <li>Automation and CI/CD adoption as one capability supporting release confidence</li>
      </ul>

      <h3 className={styles.tabSectionTitle}>Why This Exists</h3>
      <p>
        This site is where I publish Quality Engineering strategy, delivery at scale, and AI
        assurance perspectives for engineering leaders. Automation practice is one part of that
        system.
      </p>
      <p>
        Insights is how I share what I learn. Advisory is available if a conversation would help.
      </p>
    </div>
  );
}

function WorkTab(): ReactNode {
  return (
    <div className={styles.tabBox}>
      <h2 className={styles.tabBoxTitle}>Work</h2>
      <p>
        I lead Quality Engineering strategy and delivery excellence as Engineering Manager – Quality
        Engineering & Strategy at National Australia Bank, with prior work at Accenture, Knosys, EAM
        RFID Solutions, and enterprise technology teams in India.
      </p>
      <p>
        The work spans quality strategy, governance, release confidence, and distributed team
        leadership across customer-facing and enterprise platforms. Automation and CI/CD adoption
        support release readiness.
      </p>

      <h3 className={styles.tabSectionTitle}>Industries</h3>
      <ul>
        <li>Banking and financial services</li>
        <li>Telecommunications, utilities, mining, and government transformation programs</li>
        <li>Enterprise knowledge management platforms</li>
        <li>RFID and asset management platforms across web, desktop, and mobile</li>
      </ul>
      <p>Based in Melbourne, with delivery experience across Australia, the UAE, and India.</p>
    </div>
  );
}

function BackgroundTab(): ReactNode {
  return (
    <div className={styles.tabBox}>
      <h2 className={styles.tabBoxTitle}>Background</h2>
      <p className={styles.lead}>
        A condensed arc from Quality Engineering practice to enterprise Quality Engineering
        leadership in regulated banking. Automation is one capability built along that path.
      </p>

      <h3 className={styles.tabSectionTitle}>Career Highlights</h3>
      <ul>
        {careerHighlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <h3 className={styles.tabSectionTitle}>Timeline</h3>
      <CareerTimeline entries={backgroundEntries} />
    </div>
  );
}

const aboutTabContent: Record<AboutTabId, () => ReactNode> = {
  about: AboutTab,
  work: WorkTab,
  background: BackgroundTab,
  credentials: CredentialsTab,
};

export default function About(): ReactNode {
  return (
    <AboutPageLayout>
      <Tabs queryString="tab" defaultValue="about" className={styles.aboutTabs}>
        {aboutTabs.map((tab) => {
          const TabContent = aboutTabContent[tab.id];
          return (
            <TabItem key={tab.id} value={tab.id} label={tab.label}>
              <TabContent />
            </TabItem>
          );
        })}
      </Tabs>
    </AboutPageLayout>
  );
}
