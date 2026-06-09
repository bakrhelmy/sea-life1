'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import styles from './style.module.scss';

export default function AdvisorSection() {
  const t = useTranslations('team.advisor');
  const qualifications = t.raw('qualifications') as string[];
  const [open, setOpen] = useState(false);

  return (
    <section className={styles.advisor}>
      <div className={styles.advisor__container}>
        <span className={styles.advisor__label}>{t('label')}</span>

        <div className={styles.card}>
          <div className={styles.card__avatar_wrap}>
            <div className={styles.card__avatar}>
              <span>م.أ</span>
            </div>
            <div className={styles.card__badge}>
              <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Professor
            </div>
          </div>

          <div className={styles.card__content}>
            <h2 className={styles.card__name}>{t('name')}</h2>
            <span className={styles.card__role}>{t('role')}</span>

            <ul className={styles.card__quals}>
              {qualifications.map((q, i) => (
                <li key={i} className={`${styles.card__qual_item} ${!open && i >= 2 ? styles.card__qual_hidden : ''}`}>
                  <span className={styles.card__qual_dot} />
                  {q}
                </li>
              ))}
            </ul>

            {qualifications.length > 2 && (
              <button className={styles.card__toggle} onClick={() => setOpen(!open)}>
                {open ? (
                  <><svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd"/></svg>عرض أقل</>
                ) : (
                  <><svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/></svg>{t('cv_btn')}</>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
