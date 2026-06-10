'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type Value = { num: string; title: string; desc: string };

export default function CoreValuesSection() {
  const t     = useTranslations('about.values');
  const items = t.raw('items') as Value[];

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
      className={`${styles.values} ${visible ? styles.values_visible : ''}`}
      aria-labelledby="values-title"
    >
      <div className={styles.values__container}>

        {/* Sticky left anchor */}
        <header className={styles.values__header}>
          <span className={styles.values__eyebrow}>{t('eyebrow')}</span>
          <h2 id="values-title" className={styles.values__title}>{t('title')}</h2>
          <p className={styles.values__subtitle}>{t('subtitle')}</p>
        </header>

        {/* Editorial list */}
        <div className={styles.values__list} role="list">
          {items.map((item, i) => (
            <article
              key={item.num}
              className={styles.values__item}
              role="listitem"
              tabIndex={0}
              style={{ '--delay': `${i * 70}ms` } as React.CSSProperties}
            >
              <span className={styles.values__num} aria-hidden="true">{item.num}</span>
              <div className={styles.values__body}>
                <h3 className={styles.values__item_title}>{item.title}</h3>
                <p className={styles.values__item_desc}>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
