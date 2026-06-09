import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import styles from './style.module.scss';

type Props = { locale: string };

const CERTIFICATIONS = [
  { abbr: 'ILS',  color: '#003580' },
  { abbr: 'EDLF', color: '#006633' },
  { abbr: 'EAA',  color: '#B91C1C' },
  { abbr: 'ERC',  color: '#7C2D12' },
  { abbr: 'SLF',  color: '#8B0000' },
] as const;

const MEDICAL_CERTS = ['BLS', 'LLS', 'LTLS'] as const;

const PHONES = ['01090951434', '01066722597', '01050906678'] as const;
const WHATSAPP = '201090951434';

export default function Footer({ locale }: Props) {
  const t  = useTranslations('footer');
  const nt = useTranslations('nav');
  const isAr = locale === 'ar';

  const navLinks = [
    { href: '/',         label: nt('home') },
    { href: '/about',    label: nt('about') },
    { href: '/team',     label: nt('team') },
    { href: '/services', label: nt('services') },
    { href: '/projects', label: nt('projects') },
    { href: '/contact',  label: nt('contact') },
  ];

  const servicesList = t.raw('services_list') as string[];
  const certNames    = t.raw('certifications_list') as Array<{ abbr: string; name: string }>;

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__top}>
        <div className={styles.footer__container}>

          {/* Col 1 — Brand & overview */}
          <div className={styles.col}>
            <div className={styles.col__logo}>
              <Image
                src="/images/logo.png"
                alt="Sea Life Logo"
                width={80}
                height={80}
              />
            </div>
            <p className={styles.col__tagline}>{t('tagline')}</p>
            <p className={styles.col__desc}>{t('desc')}</p>
            <p className={styles.col__accreditation}>{t('accreditation')}</p>
          </div>

          {/* Col 2 — Quick Links */}
          <div className={styles.col}>
            <h4 className={styles.col__title}>{t('links_title')}</h4>
            <ul className={styles.col__list}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={`/${locale}${link.href}`} className={styles.col__link}>
                    <span className={styles.col__arrow} aria-hidden="true">←</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div className={styles.col}>
            <h4 className={styles.col__title}>{t('services_title')}</h4>
            <ul className={styles.col__list}>
              {servicesList.map((s, i) => (
                <li key={i}>
                  <Link href={`/${locale}/services`} className={styles.col__service}>
                    <span className={styles.col__dot} aria-hidden="true" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div className={styles.col}>
            <h4 className={styles.col__title}>{t('contact_title')}</h4>
            <ul className={styles.col__contact_list}>
              <li className={styles.col__contact_item}>
                <span className={styles.col__contact_icon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                </span>
                <span>{t('address')}</span>
              </li>
              <li className={styles.col__contact_item}>
                <span className={styles.col__contact_icon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <a href={`mailto:${t('email')}`} className={styles.col__contact_link}>
                  {t('email')}
                </a>
              </li>
              {PHONES.map((phone) => (
                <li key={phone} className={styles.col__contact_item}>
                  <span className={styles.col__contact_icon} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.03 4.18 2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </span>
                  <a href={`tel:+20${phone.slice(1)}`} className={styles.col__contact_link}>{phone}</a>
                </li>
              ))}
            </ul>

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.col__whatsapp}
              aria-label={isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span className={styles.col__whatsapp_text}>
                <strong>{t('whatsapp_cta')}</strong>
                <small>{t('whatsapp_hint')}</small>
              </span>
            </a>
          </div>
        </div>

        {/* Certifications strip */}
        <div className={styles.footer__certs}>
          <div className={styles.footer__certs_container}>
            <h4 className={styles.footer__certs_title}>{t('certifications_title')}</h4>
            <div className={styles.footer__certs_grid} role="list">
              {CERTIFICATIONS.map((cert) => {
                const match = certNames.find((c) => c.abbr === cert.abbr);
                return (
                  <div
                    key={cert.abbr}
                    className={styles.footer__cert_badge}
                    role="listitem"
                    style={{ '--cert-color': cert.color } as React.CSSProperties}
                    title={match?.name}
                  >
                    <span className={styles.footer__cert_abbr}>{cert.abbr}</span>
                    <span className={styles.footer__cert_name}>{match?.name}</span>
                  </div>
                );
              })}
              <div className={styles.footer__medical_certs} role="listitem">
                <span className={styles.footer__medical_badge}>
                  {MEDICAL_CERTS.join(' · ')}
                </span>
                <span className={styles.footer__medical_label}>{t('medical_certs_label')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.footer__bottom}>
        <div className={styles.footer__bottom_container}>
          <p className={styles.footer__copyright}>{t('copyright')}</p>

          <div className={styles.footer__bottom_actions}>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footer__whatsapp_shortcut}
              aria-label={t('whatsapp_cta')}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {t('whatsapp_cta')}
            </a>

            <div className={styles.footer__socials}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footer__social}
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.footer__social} ${styles.footer__social_whatsapp}`}
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
