import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as 'ar' | 'en')) {
    locale = routing.defaultLocale;
  }

  const common  = (await import(`../../messages/${locale}.json`)).default;
  const home    = (await import(`../features/home/i18n/${locale}.json`)).default;
  const about   = (await import(`../features/about/i18n/${locale}.json`)).default;
  const contact = (await import(`../features/contact/i18n/${locale}.json`)).default;
  const team     = (await import(`../features/team/i18n/${locale}.json`)).default;
  const services = (await import(`../features/services/i18n/${locale}.json`)).default;
  const projects = (await import(`../features/projects/i18n/${locale}.json`)).default;

  return {
    locale,
    messages: { ...common, home, about, contact, team, services, projects }
  };
});
