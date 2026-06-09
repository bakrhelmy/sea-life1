'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type Props = { locale: string };

const CERTS = [
  { abbr: 'ILS',  color: '#003580' },
  { abbr: 'EDLF', color: '#006633' },
  { abbr: 'SLF',  color: '#8B0000' },
] as const;

export default function CtaSection({ locale }: Props) {
  const t      = useTranslations('home.cta_section');
  const isAr   = locale === 'ar';
  const chips  = t.raw('chips') as string[];

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.cta} ${visible ? styles.cta_visible : ''}`}
      aria-label={isAr ? 'ابدأ مع سي لايف' : 'Get started with Sea Life'}
    >
      {/* Background — same visual language as Hero */}
      <div className={styles.cta__bg_wrap} aria-hidden="true">
        <div className={styles.cta__bg}>
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=85"
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
          />
        </div>
      </div>
      <div className={styles.cta__overlay} aria-hidden="true" />
      <div className={styles.cta__overlay_vignette} aria-hidden="true" />

      <div className={styles.cta__container}>
        {/* ── Main content ── */}
        <div className={styles.cta__content}>
          <div className={styles.cta__eyebrow}>
            <span className={styles.cta__eyebrow_badge}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="10" height="10" aria-hidden="true">
                <path d="M8 0l1.8 5.4H16l-4.9 3.6 1.8 5.4L8 11l-4.9 3.4 1.8-5.4L0 5.4h6.2z"/>
              </svg>
              {t('eyebrow_badge')}
            </span>
            <span className={styles.cta__eyebrow_sep} aria-hidden="true" />
            <span className={styles.cta__eyebrow_since}>{t('eyebrow_since')}</span>
          </div>

          <h2 className={styles.cta__title}>
            <span className={styles.cta__title_line1}>{t('title_line1')}</span>
            <span className={styles.cta__title_line2}>{t('title_line2')}</span>
          </h2>

          <p className={styles.cta__subtitle}>{t('subtitle')}</p>

          <div className={styles.cta__actions}>
            <Link href={`/${locale}/contact`} className={styles.cta__btn_primary}>
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd"/>
              </svg>
              {t('cta_primary')}
            </Link>

            <Link href={`/${locale}/services`} className={styles.cta__btn_secondary}>
              {t('cta_secondary')}
            </Link>

            <a
              href="https://wa.me/201090951434"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cta__btn_whatsapp}
              aria-label={isAr ? 'تواصل عبر واتساب' : 'Contact via WhatsApp'}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {t('cta_whatsapp')}
            </a>
          </div>

          <div
            className={styles.cta__chips}
            role="list"
            aria-label={t('chips_label')}
          >
            {chips.map((chip, i) => (
              <div key={i} className={styles.cta__chip} role="listitem">
                <span className={styles.cta__chip_icon} aria-hidden="true">✦</span>
                <span>{chip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Trust panel ── */}
        <aside className={styles.cta__panel} aria-label={isAr ? 'مؤشرات الثقة' : 'Trust indicators'}>
          <div className={styles.cta__panel_header}>
            <span className={styles.cta__panel_label}>{t('certs_label')}</span>
          </div>

          <div className={styles.cta__certs} role="list">
            {CERTS.map((cert) => (
              <div
                key={cert.abbr}
                className={styles.cta__cert}
                role="listitem"
                style={{ '--cert-color': cert.color } as React.CSSProperties}
              >
                <span className={styles.cta__cert_abbr}>{cert.abbr}</span>
                <span className={styles.cta__cert_name}>{t(`cert_${cert.abbr.toLowerCase()}`)}</span>
                <span className={styles.cta__cert_check} aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                </span>
              </div>
            ))}
          </div>

          <div className={styles.cta__panel_divider} aria-hidden="true" />

          <div className={styles.cta__metrics}>
            <div className={styles.cta__metric}>
              <span className={styles.cta__metric_value}>200+</span>
              <span className={styles.cta__metric_label}>{t('trust_team')}</span>
            </div>
            <div className={styles.cta__metric}>
              <span className={styles.cta__metric_value}>19+</span>
              <span className={styles.cta__metric_label}>{t('trust_projects')}</span>
            </div>
            <div className={styles.cta__metric}>
              <span className={styles.cta__metric_value_sm}>{t('trust_response_value')}</span>
              <span className={styles.cta__metric_label}>{t('trust_response')}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
