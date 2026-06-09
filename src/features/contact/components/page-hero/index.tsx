'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import styles from './style.module.scss';

type Props = { locale: string };

const CHIPS = ['chip_ils', 'chip_response', 'chip_coverage'] as const;

export default function ContactPageHero({ locale }: Props) {
  const t      = useTranslations('contact.page_hero');
  const isAr   = locale === 'ar';
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => el.classList.add(styles.visible));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      className={styles.hero}
      aria-label={isAr ? 'تواصل معنا' : 'Contact us'}
    >
      <div className={styles.hero__bg_wrap} aria-hidden="true">
        <div className={styles.hero__bg}>
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=85"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 35%' }}
          />
        </div>
      </div>
      <div className={styles.hero__overlay} aria-hidden="true" />
      <div className={styles.hero__overlay_vignette} aria-hidden="true" />

      <div className={styles.hero__content} ref={contentRef}>
        <nav className={styles.hero__breadcrumb} aria-label="breadcrumb">
          <Link href={`/${locale}`}>{t('breadcrumb_home')}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t('breadcrumb_current')}</span>
        </nav>

        <div className={styles.hero__eyebrow}>
          <span className={styles.hero__eyebrow_badge}>
            <svg viewBox="0 0 16 16" fill="currentColor" width="10" height="10" aria-hidden="true">
              <path d="M8 0l1.8 5.4H16l-4.9 3.6 1.8 5.4L8 11l-4.9 3.4 1.8-5.4L0 5.4h6.2z"/>
            </svg>
            {t('eyebrow_badge')}
          </span>
          <span className={styles.hero__eyebrow_sep} aria-hidden="true" />
          <span className={styles.hero__eyebrow_since}>{t('eyebrow_since')}</span>
        </div>

        <h1 className={styles.hero__title}>
          <span className={styles.hero__title_line1}>{t('title_line1')}</span>
          <span className={styles.hero__title_line2}>{t('title_line2')}</span>
        </h1>

        <p className={styles.hero__subtitle}>{t('subtitle')}</p>

        <div className={styles.hero__chips} role="list" aria-label={isAr ? 'مؤشرات الثقة' : 'Trust indicators'}>
          {CHIPS.map((key) => (
            <div key={key} className={styles.hero__chip} role="listitem">
              <span className={styles.hero__chip_icon} aria-hidden="true">✦</span>
              <span>{t(key)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
