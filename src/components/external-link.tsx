import type { AnchorHTMLAttributes } from 'react';
import { cn } from '@/utils';
import styles from './external-link.module.scss';

export const ExternalArrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M3 3h10v10h-2V7l-8 8-2-2 8-8H3z" />
  </svg>
);

export const ExternalLink = ({
  children,
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a
    {...props}
    className={cn(styles.link, className)}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
    <ExternalArrow />
  </a>
);
