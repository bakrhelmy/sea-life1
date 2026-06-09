'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

export default function WhyTeamSection() {
  const t = useTranslations('team.why_team');
  const stats = t.raw('stats') as Array<{ value: string; label: string }>;
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.why} ref={ref}>
      <div className={styles.why__container}>
        <div className={styles.why__header}>
          <span className={styles.why__label}>{t('label')}</span>
          <h2 className={styles.why__title}>{t('title')}</h2>
        </div>
        <div className={styles.why__grid}>
          {stats.map((s, i) => (
            <div key={i} className={`${styles.stat} ${visible ? styles.stat__visible : ''}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              <span className={styles.stat__value}>{s.value}</span>
              <span className={styles.stat__label}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
