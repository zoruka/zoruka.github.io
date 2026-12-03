import Icons from '../assets/icons';
import styles from './icon-link.module.scss';

export const IconLink = ({
  href,
  icon,
}: {
  href: string;
  icon: keyof typeof Icons;
}) => (
  <a
    target="_blank"
    rel="noopener noreferrer"
    href={href}
    className={styles.link}
    aria-label={icon}
  >
    {Icons[icon]}
  </a>
);
