'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type Client = { name: string; full: string };

export default function TrustedClientsSection() {
  const t = useTranslations('projects.trusted');
  const clients = t.raw('clients') as Client[];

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

  return (
    <section
      ref={sectionRef}
      className={`${styles.trusted} ${visible ? styles.trusted_visible : ''}`}
      aria-labelledby="trusted-title"
    >
      <div className={styles.trusted__container}>
        <header className={styles.trusted__header}>
          <span className={styles.trusted__eyebrow}>{t('eyebrow')}</span>
          <h2 id="trusted-title" className={styles.trusted__title}>{t('title')}</h2>
          <p className={styles.trusted__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.trusted__grid} role="list">
          {clients.map((client, i) => (
            <div
              key={client.name}
              className={styles.trusted__logo}
              role="listitem"
              style={{ '--delay': `${i * 40}ms` } as React.CSSProperties}
            >
              <div className={styles.trusted__mark} aria-hidden="true">
                <span>{client.name.slice(0, 2).toUpperCase()}</span>
              </div>
              <div className={styles.trusted__info}>
                <span className={styles.trusted__name}>{client.name}</span>
                <span className={styles.trusted__full}>{client.full}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
