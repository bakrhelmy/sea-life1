import {
  ServicesPageHero,
  FacilitySelectorSection,
  CoreServicesSection,
  SafetySystemSection,
  ServicesCertsSection,
  ServiceOutcomesSection,
  ServicesFaqSection,
  ServicesCta,
} from '@/features/services';

type Props = { params: Promise<{ locale: string }> };

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <ServicesPageHero         locale={locale} />
      <FacilitySelectorSection  locale={locale} />
      <CoreServicesSection />
      <SafetySystemSection />
      <ServicesCertsSection />
      <ServiceOutcomesSection />
      <ServicesFaqSection />
      <ServicesCta              locale={locale} />
    </>
  );
}
