import { projects, additionalProjects } from '@/config/portfolio';
import { ExternalArrow, ExternalLink } from './external-link';
import { AnimatedBorder } from './animated-border';
import styles from './projects-list.module.scss';

const OpenSource = () => (
  <span className={styles.badge}>
    OPEN SOURCE
    <AnimatedBorder />
  </span>
);

export const ProjectsList = () => (
  <>
    <div className={styles.featured}>
      {projects.map((project, index) => (
        <article className={styles.project} key={project.title}>
          <div className={styles.content}>
            <header className={styles.heading}>
              <p className={styles.category}>{project.category}</p>
              <div className={styles.title}>
                {index === 0 ? (
                  <h1>{project.title}</h1>
                ) : (
                  <h2>{project.title}</h2>
                )}
                {project.openSource && <OpenSource />}
              </div>
              <p className={styles.role}>
                {project.role} · {project.dates}
              </p>
            </header>
            <div className={styles.description}>
              <p className={styles.lead}>{project.lead}</p>
              <p className={styles.body}>{project.description}</p>
            </div>
            {project.contributions && (
              <ul className={styles.contributions}>
                {project.contributions.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            )}
            <p className={styles.stack}>{project.stack.join(' · ')}</p>
          </div>
          <div className={styles.actions}>
            {project.links.map((link) => (
              <ExternalLink
                key={link.url}
                href={link.url}
                aria-label={`${link.label}: ${project.title}`}
              >
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </article>
      ))}
    </div>
    <div className={styles.additional}>
      {additionalProjects.map((project) => (
        <a
          className={styles.row}
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          key={project.title}
        >
          <div className={styles.rowTitle}>
            <h2>{project.title}</h2>
            {project.openSource && <OpenSource />}
          </div>
          <p className={styles.rowDescription}>{project.description}</p>
          <p className={styles.rowDates}>{project.dates}</p>
          <span className={styles.rowArrow}>
            <ExternalArrow />
          </span>
        </a>
      ))}
    </div>
  </>
);
