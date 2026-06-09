'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

export default function VisionMissionSection() {
  const t = useTranslations('about.vision_mission');
  const missionItems = t.raw('mission_items') as string[];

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
      className={`${styles.vm} ${visible ? styles.vm_visible : ''}`}
      aria-label={t('vision_label')}
    >
      <div className={styles.vm__container}>
        <div className={styles.vm__split}>
          {/* Vision — dark panel */}
          <article className={styles.vm__vision}>
            <span className={styles.vm__label}>{t('vision_label')}</span>
            <h2 className={styles.vm__title}>{t('vision_title')}</h2>
            <p className={styles.vm__text}>{t('vision_text')}</p>
            <div className={styles.vm__accent_line} aria-hidden="true" />
          </article>

          {/* Mission — light panel */}
          <article className={styles.vm__mission}>
            <span className={styles.vm__label}>{t('mission_label')}</span>
            <h2 className={styles.vm__title}>{t('mission_title')}</h2>
            <p className={styles.vm__intro}>{t('mission_intro')}</p>
            <ol className={styles.vm__list}>
              {missionItems.map((item, i) => (
                <li key={i} className={styles.vm__list_item}>
                  <span className={styles.vm__list_num} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.vm__list_text}>{item}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
