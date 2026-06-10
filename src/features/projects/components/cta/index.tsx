'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type Props = { locale: string };

const TRUST = ['trust_ils', 'trust_projects', 'trust_returning'] as const;

export default function ProjectsCta({ locale }: Props) {
  const t = useTranslations('projects.cta');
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
      aria-labelledby="projects-cta-title"
    >
      <div className={styles.cta__container}>
        <span className={styles.cta__eyebrow_badge}>{t('eyebrow_badge')}</span>

        <h2 id="projects-cta-title" className={styles.cta__title}>
          <span className={styles.cta__title_line1}>{t('title_line1')}</span>
          <span className={styles.cta__title_line2}>{t('title_line2')}</span>
        </h2>

        <p className={styles.cta__subtitle}>{t('subtitle')}</p>

        <div className={styles.cta__actions}>
          <Link href={`/${locale}/contact`} className={styles.cta__btn_primary}>
            {t('cta_primary')}
          </Link>
          <a
            href="https://wa.me/201090951434"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta__btn_secondary}
          >
            {t('cta_secondary')}
          </a>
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
