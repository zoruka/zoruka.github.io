import { JobsList } from './jobs-list';
import { ExternalLink } from './external-link';
import styles from './about.module.scss';

export const About = () => (
  <>
    <section aria-labelledby="experience-title">
      <div className={styles.sectionHeading}>
        <h1 id="experience-title">Experience</h1>
        <span>2017 — PRESENT</span>
      </div>
      <JobsList />
    </section>
    <div className={styles.background}>
      <section className={styles.education} aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <p className={styles.degree}>BSc in Computer Engineering</p>
        <p className={styles.school}>
          <ExternalLink href="https://inatel.br">Inatel</ExternalLink> ·
          2017–2021
        </p>
      </section>
      <section className={styles.interests} aria-labelledby="interests-title">
        <h2 id="interests-title">Beyond the code</h2>
        <p>
          I started programming at 13. I still enjoy exploring software
          architecture, building personal projects, and solving unfamiliar
          problems.
        </p>
      </section>
    </div>
  </>
);
