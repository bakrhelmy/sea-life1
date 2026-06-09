import {
  TeamPageHero,
  LeadershipSection,
  AdvisorSection,
  TrainingTeamSection,
  WhyTeamSection,
  TeamCertifications,
  TeamCta,
} from '@/features/team';

type Props = { params: Promise<{ locale: string }> };

export default async function TeamPage({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <TeamPageHero    locale={locale} />
      <LeadershipSection />
      <AdvisorSection />
      <TrainingTeamSection />
      <WhyTeamSection />
      <TeamCertifications />
      <TeamCta locale={locale} />
    </>
  );
}
