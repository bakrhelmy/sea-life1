'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type FaqItem = { q: string; a: string };

export default function ServicesFaqSection() {
  const t = useTranslations('services.faq');
  const items = t.raw('items') as FaqItem[];

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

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

  const toggle = (i: number) => setOpenIdx((prev) => (prev === i ? null : i));

  return (
    <section
      ref={sectionRef}
      className={`${styles.faq} ${visible ? styles.faq_visible : ''}`}
      aria-labelledby="services-faq-title"
    >
      <div className={styles.faq__container}>
        <header className={styles.faq__header}>
          <span className={styles.faq__eyebrow}>{t('eyebrow')}</span>
          <h2 id="services-faq-title" className={styles.faq__title}>{t('title')}</h2>
          <p className={styles.faq__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.faq__list} role="list">
          {items.map((item, i) => {
            const isOpen = openIdx === i;
            const panelId = `services-faq-panel-${i}`;
            const btnId = `services-faq-btn-${i}`;

            return (
              <div
                key={i}
                className={`${styles.faq__item} ${isOpen ? styles.faq__item_open : ''}`}
                role="listitem"
                style={{ '--delay': `${i * 60}ms` } as React.CSSProperties}
              >
                <button
                  id={btnId}
                  type="button"
                  className={styles.faq__question}
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span>{item.q}</span>
                  <span className={styles.faq__icon} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={styles.faq__answer_wrap}
                  hidden={!isOpen}
                >
                  <p className={styles.faq__answer}>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
