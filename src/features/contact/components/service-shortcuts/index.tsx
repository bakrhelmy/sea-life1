'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type Shortcut = { id: string; title: string; desc: string; cta: string };

const ICONS: Record<string, React.ReactNode> = {
  lifeguard: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="3"/><path d="M12 8v4"/><path d="M8 21v-2a4 4 0 014-4h0a4 4 0 014 4v2"/>
      <path d="M5 12h14"/>
    </svg>
  ),
  first_aid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
    </svg>
  ),
  audit: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  ),
  emergency: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
};

export default function ServiceShortcutsSection() {
  const t = useTranslations('contact.shortcuts');
  const items = t.raw('items') as Shortcut[];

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

  const scrollToForm = (serviceId: string) => {
    window.dispatchEvent(new CustomEvent('contact-prefill', { detail: { service: serviceId } }));
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      className={`${styles.shortcuts} ${visible ? styles.shortcuts_visible : ''}`}
      aria-labelledby="shortcuts-title"
    >
      <div className={styles.shortcuts__container}>
        <header className={styles.shortcuts__header}>
          <span className={styles.shortcuts__eyebrow}>{t('eyebrow')}</span>
          <h2 id="shortcuts-title" className={styles.shortcuts__title}>{t('title')}</h2>
          <p className={styles.shortcuts__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.shortcuts__grid} role="list">
          {items.map((item, i) => (
            <article
              key={item.id}
              className={styles.card}
              role="listitem"
              style={{ '--delay': `${i * 80}ms` } as React.CSSProperties}
            >
              <div className={styles.card__icon} aria-hidden="true">{ICONS[item.id]}</div>
              <h3 className={styles.card__title}>{item.title}</h3>
              <p className={styles.card__desc}>{item.desc}</p>
              <button type="button" className={styles.card__cta} onClick={() => scrollToForm(item.id)}>
                {item.cta}
                <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14" aria-hidden="true">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
