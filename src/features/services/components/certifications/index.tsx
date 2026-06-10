'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type Cert = { abbr: string; name: string; desc: string; color: string };

export default function ServicesCertsSection() {
  const t = useTranslations('services.certifications');
  const items = t.raw('items') as Cert[];
  const issuedItems = t.raw('issued_items') as string[];
  const medicalItems = t.raw('medical_items') as string[];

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
      className={`${styles.certs} ${visible ? styles.certs_visible : ''}`}
      aria-labelledby="services-certs-title"
    >
      <div className={styles.certs__container}>
        <header className={styles.certs__header}>
          <span className={styles.certs__eyebrow}>{t('eyebrow')}</span>
          <h2 id="services-certs-title" className={styles.certs__title}>{t('title')}</h2>
          <p className={styles.certs__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.certs__grid} role="list">
          {items.map((cert, i) => (
            <div
              key={cert.abbr}
              className={`${styles.cert} ${hovered === cert.abbr ? styles.cert_hovered : ''}`}
              role="listitem"
              style={{ '--cert-color': cert.color, '--delay': `${i * 60}ms` } as React.CSSProperties}
              onMouseEnter={() => setHovered(cert.abbr)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className={styles.cert__mark}>
                <span className={styles.cert__abbr}>{cert.abbr}</span>
                <span className={styles.cert__bar} aria-hidden="true" />
              </div>
              <div className={styles.cert__body}>
                <span className={styles.cert__name}>{cert.name}</span>
                <span className={styles.cert__desc}>{cert.desc}</span>
              </div>
              <span className={styles.cert__check} aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </span>
            </div>
          ))}
        </div>

        <div className={styles.certs__issued}>
          <div className={styles.certs__issued_col}>
            <h3 className={styles.certs__issued_title}>{t('issued_title')}</h3>
            <ul className={styles.certs__issued_list}>
              {issuedItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={styles.certs__issued_col}>
            <h3 className={styles.certs__issued_title}>{t('medical_label')}</h3>
            <ul className={styles.certs__issued_list}>
              {medicalItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
