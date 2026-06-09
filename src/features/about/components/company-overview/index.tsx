'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type ImpactStat = { value: string; label: string };

export default function CompanyOverviewSection() {
  const t = useTranslations('about.overview');
  const whatItems = t.raw('what_items') as string[];
  const impactStats = t.raw('impact_stats') as ImpactStat[];

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.overview} ${visible ? styles.overview_visible : ''}`}
      aria-labelledby="overview-title"
    >
      <div className={styles.overview__container}>
        <header className={styles.overview__header}>
          <span className={styles.overview__eyebrow}>{t('eyebrow')}</span>
          <h2 id="overview-title" className={styles.overview__title}>{t('title')}</h2>
          <p className={styles.overview__tagline}>{t('tagline')}</p>
        </header>

        <div className={styles.overview__grid}>
          <article className={styles.overview__block}>
            <h3 className={styles.overview__block_title}>{t('who_title')}</h3>
            <p className={styles.overview__block_text}>{t('who_text')}</p>
          </article>

          <article className={styles.overview__block}>
            <h3 className={styles.overview__block_title}>{t('what_title')}</h3>
            <ul className={styles.overview__list}>
              {whatItems.map((item, i) => (
                <li key={i} className={styles.overview__list_item}>
                  <span className={styles.overview__list_dot} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className={`${styles.overview__block} ${styles.overview__block_purpose}`}>
            <h3 className={styles.overview__block_title}>{t('purpose_title')}</h3>
            <p className={styles.overview__block_text}>{t('purpose_text')}</p>
          </article>

          <aside className={styles.overview__impact}>
            <h3 className={styles.overview__impact_title}>{t('impact_title')}</h3>
            <div className={styles.overview__impact_grid} role="list">
              {impactStats.map((stat, i) => (
                <div key={i} className={styles.overview__impact_item} role="listitem">
                  <span className={styles.overview__impact_value}>{stat.value}</span>
                  <span className={styles.overview__impact_label}>{stat.label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
