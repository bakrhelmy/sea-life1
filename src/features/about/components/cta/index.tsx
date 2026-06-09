'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type Props = { locale: string };

const TRUST = ['trust_ils', 'trust_projects', 'trust_since'] as const;

export default function AboutCta({ locale }: Props) {
  const t = useTranslations('about.cta');
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.cta} ${visible ? styles.cta_visible : ''}`}
      aria-labelledby="about-cta-title"
    >
      <div className={styles.cta__bg_wrap} aria-hidden="true">
        <div className={styles.cta__bg}>
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=85"
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 45%' }}
          />
        </div>
      </div>
      <div className={styles.cta__overlay} aria-hidden="true" />
      <div className={styles.cta__overlay_vignette} aria-hidden="true" />

      <div className={styles.cta__container}>
        <div className={styles.cta__eyebrow}>
          <span className={styles.cta__eyebrow_badge}>{t('eyebrow_badge')}</span>
        </div>

        <h2 id="about-cta-title" className={styles.cta__title}>
          <span className={styles.cta__title_line1}>{t('title_line1')}</span>
          <span className={styles.cta__title_line2}>{t('title_line2')}</span>
        </h2>

        <p className={styles.cta__subtitle}>{t('subtitle')}</p>

        <div className={styles.cta__actions}>
          <Link href={`/${locale}/contact`} className={styles.cta__btn_primary}>
            {t('cta_primary')}
          </Link>
          <Link href={`/${locale}/services`} className={styles.cta__btn_secondary}>
            {t('cta_secondary')}
          </Link>
        </div>

        <div className={styles.cta__trust} role="list">
          {TRUST.map((key) => (
            <span key={key} className={styles.cta__trust_item} role="listitem">
              <span className={styles.cta__trust_dot} aria-hidden="true" />
              {t(key)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
