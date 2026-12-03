import { links } from '@/config/portfolio';
import { cn } from '@/utils';
import { ExternalLink } from './external-link';
import styles from './footer.module.scss';

export const Footer = () => (
  <footer className={cn(styles.container, 'moving-divider')}>
    <div className={styles.message}>
      <h2>NEXT ADVENTURE?</h2>
      <p>Let's build something together.</p>
    </div>
    <div className={styles.actions}>
      <ExternalLink href={links.github} className={styles.github}>
        GitHub
      </ExternalLink>
      <ExternalLink href={links.linkedIn} className={styles.contact}>
        Connect on LinkedIn
      </ExternalLink>
    </div>
  </footer>
);
