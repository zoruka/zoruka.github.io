import { Pager } from '@/components/pager';
import { routes } from '@/config/routes';
import { ProfileFragment } from '@/fragments';

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Pager
      profile={<ProfileFragment />}
      tabs={[
        { route: routes.about(), label: 'About' },
        { route: routes.projects(), label: 'Projects' },
      ]}
    >
      {children}
    </Pager>
  );
}
