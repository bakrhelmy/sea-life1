'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

const INDUSTRY_ICONS: Record<string, React.ReactNode> = {
  resort: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  hotel: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  ),
  beach: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21l-5-8-5 8"/><path d="M2 17l4-8 4 4 3-6 4 8"/><path d="M2 21h20"/>
    </svg>
  ),
  waterpark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 15s4-6 8-3 8-3 8-3"/><path d="M4 19s4-6 8-3 8-3 8-3"/><circle cx="12" cy="5" r="3"/>
    </svg>
  ),
  club: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  ),
};

type Industry = { id: string; icon: string; title: string; desc: string; stat: string };

export default function IndustriesSection() {
  const t = useTranslations('projects.industries');
  const items = t.raw('items') as Industry[];

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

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
      className={`${styles.ind} ${visible ? styles.ind_visible : ''}`}
      aria-labelledby="industries-title"
    >
      <div className={styles.ind__container}>
        <header className={styles.ind__header}>
          <span className={styles.ind__eyebrow}>{t('eyebrow')}</span>
          <h2 id="industries-title" className={styles.ind__title}>
            <span className={styles.ind__title_l1}>{t('title_line1')}</span>
            <span className={styles.ind__title_l2}>{t('title_line2')}</span>
          </h2>
          <p className={styles.ind__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.ind__grid} role="list">
          {items.map((item, i) => (
            <div
              key={item.id}
              className={`${styles.ind__card} ${hovered === item.id ? styles.ind__card_hovered : ''}`}
              role="listitem"
              style={{ '--delay': `${i * 70}ms` } as React.CSSProperties}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className={styles.ind__icon} aria-hidden="true">
                {INDUSTRY_ICONS[item.icon]}
              </div>
              <div className={styles.ind__body}>
                <div className={styles.ind__top}>
                  <h3 className={styles.ind__name}>{item.title}</h3>
                  <span className={styles.ind__stat}>{item.stat}</span>
                </div>
                <p className={styles.ind__desc}>{item.desc}</p>
              </div>
              <span className={styles.ind__idx} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
