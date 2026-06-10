'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import styles from './style.module.scss';

type Props = { locale: string };

const CHIPS = ['chip_projects', 'chip_returning', 'chip_coverage'] as const;

export default function ProjectsPageHero({ locale }: Props) {
  const t = useTranslations('projects.page_hero');
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => el.classList.add(styles.visible));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className={styles.hero} aria-labelledby="projects-hero-title">
      <div className={styles.hero__bg_wrap} aria-hidden="true">
        <div className={styles.hero__bg}>
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=85"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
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

        <h1 id="projects-hero-title" className={styles.hero__title}>
          <span className={styles.hero__title_line1}>{t('title_line1')}</span>
          <span className={styles.hero__title_line2}>{t('title_line2')}</span>
        </h1>

        <p className={styles.hero__subtitle}>{t('subtitle')}</p>

        <div className={styles.hero__actions}>
          <Link href={`/${locale}/contact`} className={styles.hero__btn_primary}>
            <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd"/>
            </svg>
            {t('cta_primary')}
          </Link>
        </div>

        <div className={styles.hero__chips} role="list">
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
