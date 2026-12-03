import type { ReactNode } from 'react';
import styles from './profile-data.module.scss';

export const ProfileData = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <div className={styles.container}>
    <div className={styles.value}>{children}</div>
    <span className={styles.label}>{label}</span>
  </div>
);
