import {
  AboutPageHero,
  CompanyOverviewSection,
  CoreValuesSection,
  CertificationsSection,
  MilestonesSection,
  AboutStatsSection,
  AboutCta,
} from '@/features/about';

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <AboutPageHero         locale={locale} />
      <CompanyOverviewSection />
      <CoreValuesSection />
      <CertificationsSection />
      <MilestonesSection />
      <AboutStatsSection />
      <AboutCta              locale={locale} />
    </>
  );
}
