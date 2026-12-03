import styles from './animated-border.module.scss';

/** Four repeating gradients form a continuous moving dashed perimeter. */
export const AnimatedBorder = () => (
  <span className={styles.border} aria-hidden="true" />
);
