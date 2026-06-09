'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type Milestone = { year: string; title: string; desc: string };

export default function MilestonesSection() {
  const t = useTranslations('about.milestones');
  const items = t.raw('items') as Milestone[];

  const sectionRef = useRef<HTMLElement>(null);
  const lineRef    = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    if (!visible || !lineRef.current) return;
    lineRef.current.style.transition = 'transform 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.3s';
    lineRef.current.style.transform  = 'scaleY(1)';
  }, [visible]);

  return (
    <section
      ref={sectionRef}
      className={`${styles.timeline} ${visible ? styles.timeline_visible : ''}`}
      aria-labelledby="milestones-title"
    >
      <div className={styles.timeline__container}>
        <header className={styles.timeline__header}>
          <span className={styles.timeline__eyebrow}>{t('eyebrow')}</span>
          <h2 id="milestones-title" className={styles.timeline__title}>{t('title')}</h2>
          <p className={styles.timeline__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.timeline__track}>
          <div className={styles.timeline__line} ref={lineRef} aria-hidden="true" />

          <div className={styles.timeline__items} role="list">
            {items.map((item, i) => (
              <article
                key={`${item.year}-${i}`}
                className={styles.timeline__item}
                role="listitem"
                style={{ '--delay': `${i * 100}ms` } as React.CSSProperties}
              >
                <div className={styles.timeline__marker} aria-hidden="true">
                  <span className={styles.timeline__dot} />
                </div>
                <div className={styles.timeline__card}>
                  <time className={styles.timeline__year} dateTime={item.year}>{item.year}</time>
                  <h3 className={styles.timeline__item_title}>{item.title}</h3>
                  <p className={styles.timeline__item_desc}>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
