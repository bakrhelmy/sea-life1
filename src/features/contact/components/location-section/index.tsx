'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=19+College+of+Commerce+Street,+Al-Ahram,+Benha,+Qalyubia,+Egypt';
const OSM_EMBED = 'https://www.openstreetmap.org/export/embed.html?bbox=31.16%2C30.44%2C31.20%2C30.49&layer=mapnik&marker=30.4663%2C31.1794';

export default function LocationSection() {
  const t = useTranslations('contact.location');
  const areas = t.raw('coverage_areas') as string[];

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
      className={`${styles.location} ${visible ? styles.location_visible : ''}`}
      aria-labelledby="location-title"
    >
      <div className={styles.location__container}>
        <header className={styles.location__header}>
          <span className={styles.location__eyebrow}>{t('eyebrow')}</span>
          <h2 id="location-title" className={styles.location__title}>{t('title')}</h2>
          <p className={styles.location__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.location__grid}>
          <div className={styles.location__info}>
            <div className={styles.location__block}>
              <span className={styles.location__label}>{t('address_label')}</span>
              <p className={styles.location__address}>{t('address')}</p>
            </div>

            <div className={styles.location__block}>
              <span className={styles.location__label}>{t('hours_label')}</span>
              <p className={styles.location__hours}>{t('hours')}</p>
            </div>

            <div className={styles.location__block}>
              <span className={styles.location__label}>{t('coverage_label')}</span>
              <ul className={styles.location__areas} role="list">
                {areas.map((area) => (
                  <li key={area} className={styles.location__area} role="listitem">
                    <span className={styles.location__area_dot} aria-hidden="true" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.location__map_link}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              {t('map_cta')}
            </a>
          </div>

          <div className={styles.location__map_wrap}>
            <iframe
              src={OSM_EMBED}
              className={styles.location__map}
              title="Sea Life head office — Benha, Qalyubia"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className={styles.location__map_overlay} aria-hidden="true">
              <span className={styles.location__map_pin}>📍 Benha, Qalyubia</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
