'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import styles from './style.module.scss';

const ACCREDITATION = [
  { name: 'ILS',  full: 'International Life Saving Federation', color: '#003580' },
  { name: 'EDLF', full: 'Egyptian Diving & Lifesaving Federation', color: '#006633' },
  { name: 'هيئة الإسعاف المصرية', full: 'Egyptian Ambulance Authority', color: '#CC0000' },
  { name: 'مجلس الإنعاش المصري', full: 'Egyptian Resuscitation Council', color: '#8B0000' },
  { name: 'Kokshikan University', full: 'Japan — Pre-Hospital Medical Care', color: '#BC002D' },
  { name: 'Ain Shams University', full: 'Egyptian Ambulance Fellowship', color: '#004B87' },
];

const CLIENTS = [
  { name: 'SODIC',         full: 'SODIC Developments' },
  { name: 'Travco',        full: 'Travco Properties' },
  { name: 'Jaz Almaza',    full: 'Jaz Hotels & Resorts' },
  { name: 'Porto Group',   full: 'Porto Sokhna Beach Resort' },
  { name: 'Sea View',      full: 'Sea View North Coast' },
  { name: 'Cecilia',       full: 'Cecilia Lagoons North Coast' },
  { name: 'Inertia',       full: 'Inertia Egypt' },
  { name: 'Capital Club',  full: 'Capital Club Benha' },
  { name: 'Royal Beach',   full: 'Royal Beach Village' },
  { name: 'Sedra',         full: 'Sedra North Coast Resort' },
  { name: 'Red Sea Safari',full: 'Red Sea Diving Safari' },
  { name: 'M Squared',     full: 'M² Developments' },
];

export default function PartnersSection() {
  const t = useTranslations('home.partners');
  const [active, setActive] = useState<'accreditation' | 'clients'>('accreditation');

  const data = active === 'accreditation' ? ACCREDITATION : CLIENTS;

  return (
    <section className={styles.partners}>
      <div className={styles.partners__container}>

        <h2 className={styles.partners__title}>{t('title')}</h2>

        {/* Tabs */}
        <div className={styles.partners__tabs}>
          <button
            className={`${styles.tab} ${active === 'accreditation' ? styles.tab__active : ''}`}
            onClick={() => setActive('accreditation')}
          >
            {t('tab_accreditation')}
          </button>
          <button
            className={`${styles.tab} ${active === 'clients' ? styles.tab__active : ''}`}
            onClick={() => setActive('clients')}
          >
            {t('tab_clients')}
          </button>
        </div>

        {/* Grid */}
        <div className={styles.partners__grid}>
          {data.map((item, i) => (
            <div key={`${active}-${i}`} className={styles.card}>
              <div
                className={styles.card__avatar}
                style={{ backgroundColor: (item as typeof ACCREDITATION[0]).color ?? '#8B0000' }}
              >
                {item.name.slice(0, 2).toUpperCase()}
              </div>
              <div className={styles.card__info}>
                <span className={styles.card__name}>{item.name}</span>
                <span className={styles.card__full}>{item.full}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
