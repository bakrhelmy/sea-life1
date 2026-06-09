import {
  HeroSection,
  TrustStripSection,
  StatsSection,
  VenueServicesSection,
  SafetyProcessSection,
  ProjectsShowcase,
  PartnersSection,
  WhyUsSection,
  CtaSection,
} from '@/features/home';

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <HeroSection          locale={locale} />
      <TrustStripSection    locale={locale} />
      <StatsSection />
      <VenueServicesSection locale={locale} />
      <SafetyProcessSection locale={locale} />
      <ProjectsShowcase     locale={locale} />
      <PartnersSection />
      <WhyUsSection />
      <CtaSection           locale={locale} />
    </>
  );
}
