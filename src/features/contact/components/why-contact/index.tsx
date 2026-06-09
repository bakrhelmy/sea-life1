'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

const ICONS: Record<string, React.ReactNode> = {
  certified: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  ),
  standards: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
    </svg>
  ),
  experience: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  emergency: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
};

type Pillar = {
  icon: string;
  stat: string;
  stat_label: string;
  title: string;
  desc: string;
};

export default function WhyContactSection() {
  const t = useTranslations('contact.why');
  const pillars = t.raw('pillars') as Pillar[];

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive]   = useState(0);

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
      className={`${styles.why} ${visible ? styles.why_visible : ''}`}
      aria-labelledby="why-contact-title"
    >
      <div className={styles.why__container}>
        <header className={styles.why__header}>
          <span className={styles.why__eyebrow}>{t('eyebrow')}</span>
          <h2 id="why-contact-title" className={styles.why__title}>{t('title')}</h2>
          <p className={styles.why__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.why__layout}>
          {/* Featured pillar panel */}
          <div className={styles.why__featured}>
            <div className={styles.why__featured_stat}>
              <span className={styles.why__featured_value}>{pillars[active]?.stat}</span>
              <span className={styles.why__featured_label}>{pillars[active]?.stat_label}</span>
            </div>
            <div className={styles.why__featured_icon} aria-hidden="true">
              {ICONS[pillars[active]?.icon]}
            </div>
            <h3 className={styles.why__featured_title}>{pillars[active]?.title}</h3>
            <p className={styles.why__featured_desc}>{pillars[active]?.desc}</p>
          </div>

          {/* Pillar tabs */}
          <div className={styles.why__tabs} role="tablist">
            {pillars.map((pillar, i) => (
              <button
                key={pillar.icon}
                type="button"
                role="tab"
                aria-selected={active === i}
                className={`${styles.why__tab} ${active === i ? styles.why__tab_active : ''}`}
                onClick={() => setActive(i)}
                style={{ '--delay': `${i * 60}ms` } as React.CSSProperties}
              >
                <span className={styles.why__tab_icon} aria-hidden="true">{ICONS[pillar.icon]}</span>
                <span className={styles.why__tab_stat}>{pillar.stat}</span>
                <span className={styles.why__tab_title}>{pillar.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
