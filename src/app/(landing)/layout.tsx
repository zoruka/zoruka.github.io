import { Pager } from '@/components/pager';
import { routes } from '@/config/routes';
import { ProfileFragment } from '@/fragments';
import { About } from '@/components/about';
import { ProjectsList } from '@/components/projects-list';

export default function LandingLayout() {
  return (
    <Pager
      profile={<ProfileFragment />}
      tabs={[
        { route: routes.about(), label: 'About', content: <About /> },
        {
          route: routes.projects(),
          label: 'Projects',
          content: <ProjectsList />,
        },
      ]}
    />
  );
}
