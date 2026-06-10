'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type ImpactStat = { value: string; label: string };

export default function CompanyOverviewSection() {
  const t          = useTranslations('about.overview');
  const vm         = useTranslations('about.vision_mission');
  const whatItems  = t.raw('what_items')   as string[];
  const impactStats= t.raw('impact_stats') as ImpactStat[];
  const missionItems = vm.raw('mission_items') as string[];

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.ov} ${visible ? styles.ov_visible : ''}`}
      aria-labelledby="overview-title"
    >
      <div className={styles.ov__container}>

        {/* ── Top: Who We Are + Impact stats ── */}
        <div className={styles.ov__intro}>
          <div className={styles.ov__intro_text}>
            <span className={styles.ov__eyebrow}>{t('eyebrow')}</span>
            <h2 id="overview-title" className={styles.ov__title}>{t('title')}</h2>
            <p className={styles.ov__tagline}>{t('tagline')}</p>
            <p className={styles.ov__who_text}>{t('who_text')}</p>
          </div>

          {/* Impact numbers — right column */}
          <div className={styles.ov__impact} role="list" aria-label="Key metrics">
            {impactStats.map((stat, i) => (
              <div
                key={i}
                className={styles.ov__impact_item}
                role="listitem"
                style={{ '--delay': `${i * 80}ms` } as React.CSSProperties}
              >
                <span className={styles.ov__impact_value}>{stat.value}</span>
                <span className={styles.ov__impact_label}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Divider ── */}
        <div className={styles.ov__divider} aria-hidden="true" />

        {/* ── Bottom: What we do + Vision/Mission ── */}
        <div className={styles.ov__body}>

          {/* What we do */}
          <div className={styles.ov__col}>
            <h3 className={styles.ov__col_title}>{t('what_title')}</h3>
            <ul className={styles.ov__list}>
              {whatItems.map((item, i) => (
                <li key={i} className={styles.ov__list_item}
                  style={{ '--delay': `${i * 60}ms` } as React.CSSProperties}>
                  <span className={styles.ov__list_dot} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Vision */}
          <div className={styles.ov__col}>
            <span className={styles.ov__col_badge}>{vm('vision_label')}</span>
            <h3 className={styles.ov__col_title}>{vm('vision_title')}</h3>
            <p className={styles.ov__col_text}>{vm('vision_text')}</p>
          </div>

          {/* Mission */}
          <div className={styles.ov__col}>
            <span className={styles.ov__col_badge}>{vm('mission_label')}</span>
            <h3 className={styles.ov__col_title}>{vm('mission_title')}</h3>
            <p className={styles.ov__col_text}>{vm('mission_intro')}</p>
            <ol className={styles.ov__mission_list}>
              {missionItems.map((item, i) => (
                <li key={i} className={styles.ov__mission_item}>
                  <span className={styles.ov__mission_num} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

        </div>
      </div>
    </section>
  );
}
