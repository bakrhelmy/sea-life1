'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  plan: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
      <rect x="9" y="3" width="6" height="4" rx="1"/>
      <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
    </svg>
  ),
  certificate: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6"/>
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  ),
  tools: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
  firstaid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
    </svg>
  ),
  recreation: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
      <line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
    </svg>
  ),
};

type ServiceItem = {
  id: string;
  icon: string;
  title: string;
  desc: string;
  benefits: string[];
  detail: string;
};

export default function CoreServicesSection() {
  const t = useTranslations('services.core_services');
  const items = t.raw('items') as ServiceItem[];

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
      className={`${styles.cs} ${visible ? styles.cs_visible : ''}`}
      aria-labelledby="core-services-title"
    >
      <div className={styles.cs__container}>
        <header className={styles.cs__header}>
          <span className={styles.cs__eyebrow}>{t('eyebrow')}</span>
          <h2 id="core-services-title" className={styles.cs__title}>
            <span className={styles.cs__title_l1}>{t('title_line1')}</span>
            <span className={styles.cs__title_l2}>{t('title_line2')}</span>
          </h2>
          <p className={styles.cs__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.cs__list}>
          {items.map((item, i) => {
            const reversed = i % 2 === 1;
            const dark = i % 2 === 1;

            return (
              <article
                key={item.id}
                className={`${styles.cs__row} ${reversed ? styles.cs__row_reverse : ''} ${dark ? styles.cs__row_dark : ''}`}
                style={{ '--row-i': i } as React.CSSProperties}
              >
                <div className={styles.cs__visual} aria-hidden="true">
                  <div className={styles.cs__icon_wrap}>
                    {SERVICE_ICONS[item.icon]}
                  </div>
                  <span className={styles.cs__index}>{String(i + 1).padStart(2, '0')}</span>
                </div>

                <div className={styles.cs__body}>
                  <h3 className={styles.cs__item_title}>{item.title}</h3>
                  <p className={styles.cs__item_desc}>{item.desc}</p>

                  <ul className={styles.cs__benefits} role="list">
                    {item.benefits.map((b, j) => (
                      <li key={j} className={styles.cs__benefit}>
                        <span className={styles.cs__benefit_dot} aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <p className={styles.cs__detail}>{item.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
