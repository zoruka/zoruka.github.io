import { getLevel } from '@/utils';
import { links } from '@/config/portfolio';
import { IconLink } from '@/components/icon-link';
import { ProfileAvatar } from '@/components/profile-avatar';
import { ProfileData } from '@/components/profile-data';
import { TalkBalloon } from '@/components/talk-balloon';
import styles from './profile.module.scss';

export const ProfileFragment = () => (
  <section className={styles.card} aria-label="Felipe Mendes profile">
    <TalkBalloon>Hello World!</TalkBalloon>
    <ProfileAvatar />
    <ProfileData label="Name">Felipe Mendes</ProfileData>
    <ProfileData label="Level">{getLevel()}</ProfileData>
    <ProfileData label="Profession">Software Engineer</ProfileData>
    <ProfileData label="Location">Brazil</ProfileData>
    <ProfileData label="Find me">
      <IconLink href={links.github} icon="GitHub" />
      <IconLink href={links.twitter} icon="Twitter" />
      <IconLink href={links.linkedIn} icon="LinkedIn" />
    </ProfileData>
  </section>
);
