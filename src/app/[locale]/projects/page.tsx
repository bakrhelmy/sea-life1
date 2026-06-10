import {
  ProjectsPageHero,
  OverviewStatsSection,
  FeaturedProjectsSection,
  AllProjectsSection,
  IndustriesSection,
  TrustedClientsSection,
  ProjectApproachSection,
  ProjectsCta,
} from '@/features/projects';

type Props = { params: Promise<{ locale: string }> };

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <ProjectsPageHero        locale={locale} />
      <OverviewStatsSection />
      <FeaturedProjectsSection />
      <AllProjectsSection />
      <IndustriesSection />
      <TrustedClientsSection />
      <ProjectApproachSection />
      <ProjectsCta             locale={locale} />
    </>
  );
}
