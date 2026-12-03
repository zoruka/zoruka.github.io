import { AnimatedBorder } from './animated-border';
import styles from './talk-balloon.module.scss';

export const TalkBalloon = ({ children }: { children: string }) => (
  <div className={styles.container}>
    <span>{children}</span>
    <div className={styles.stroke}>
      <AnimatedBorder />
    </div>
  </div>
);
