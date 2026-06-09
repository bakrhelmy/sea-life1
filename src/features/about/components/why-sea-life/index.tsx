'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type Block = { label: string; title: string; text: string };

export default function WhySeaLifeSection() {
  const t = useTranslations('about.why');
  const blocks = t.raw('blocks') as Block[];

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
      className={`${styles.why} ${visible ? styles.why_visible : ''}`}
      aria-labelledby="why-title"
    >
      <div className={styles.why__container}>
        <header className={styles.why__header}>
          <span className={styles.why__eyebrow}>{t('eyebrow')}</span>
        </header>

        <div className={styles.why__blocks}>
          {blocks.map((block, i) => (
            <article
              key={block.label}
              className={styles.why__block}
              style={{ '--delay': `${i * 100}ms` } as React.CSSProperties}
            >
              <span className={styles.why__block_label}>{block.label}</span>
              <h2 className={styles.why__block_title}>{block.title}</h2>
              <p className={styles.why__block_text}>{block.text}</p>
              <span className={styles.why__block_index} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
