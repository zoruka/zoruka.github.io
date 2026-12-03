import { jobs } from '@/config/portfolio';
import { ExternalLink } from './external-link';
import styles from './jobs-list.module.scss';

export const JobsList = () => (
  <div className={styles.list}>
    {jobs.map((job) => (
      <article className={styles.job} key={job.company}>
        <p className={styles.dates}>{job.dates}</p>
        <div className={styles.details}>
          <div className={styles.heading}>
            <h3>
              <ExternalLink href={job.url} className={styles.company}>
                {job.company}
              </ExternalLink>
            </h3>
            <p className={styles.role}>{job.role}</p>
          </div>
          <p className={styles.location}>{job.location}</p>
          <p className={styles.description}>
            {job.description.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
        </div>
      </article>
    ))}
  </div>
);
