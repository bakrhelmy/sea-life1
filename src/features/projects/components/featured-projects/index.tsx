'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

type FeaturedProject = {
  id: string;
  client: string;
  name: string;
  location: string;
  years: string;
  seasons: number;
  returning: boolean;
  type: string;
  summary: string;
  services: string[];
  results: string[];
  img: string;
  color: string;
};

export default function FeaturedProjectsSection() {
  const t = useTranslations('projects.featured');
  const items = t.raw('items') as FeaturedProject[];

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
      className={`${styles.fp} ${visible ? styles.fp_visible : ''}`}
      aria-labelledby="featured-projects-title"
    >
      <div className={styles.fp__container}>
        <header className={styles.fp__header}>
          <span className={styles.fp__eyebrow}>{t('eyebrow')}</span>
          <h2 id="featured-projects-title" className={styles.fp__title}>
            <span className={styles.fp__title_l1}>{t('title_line1')}</span>
            <span className={styles.fp__title_l2}>{t('title_line2')}</span>
          </h2>
          <p className={styles.fp__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.fp__list}>
          {items.map((project, i) => {
            const reversed = i % 2 === 1;

            return (
              <article
                key={project.id}
                className={`${styles.fp__row} ${reversed ? styles.fp__row_reverse : ''}`}
                style={{ '--project-color': project.color, '--row-i': i } as React.CSSProperties}
              >
                <div className={styles.fp__media}>
                  <div className={styles.fp__img_wrap}>
                    <Image
                      src={project.img}
                      alt={project.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: 'cover' }}
                      className={styles.fp__img}
                    />
                    <div className={styles.fp__overlay} aria-hidden="true" />
                  </div>
                  <div className={styles.fp__media_meta}>
                    <span className={styles.fp__client}>{project.client}</span>
                    {project.returning && (
                      <span className={styles.fp__returning}>↺ {t('returning_label')}</span>
                    )}
                  </div>
                </div>

                <div className={styles.fp__body}>
                  <div className={styles.fp__meta}>
                    <span className={styles.fp__type}>{project.type}</span>
                    <span className={styles.fp__location}>{project.location} · {project.years}</span>
                  </div>

                  <h3 className={styles.fp__name}>{project.name}</h3>
                  <p className={styles.fp__summary}>{project.summary}</p>

                  <div className={styles.fp__cols}>
                    <div className={styles.fp__col}>
                      <span className={styles.fp__col_label}>{t('services_label')}</span>
                      <ul className={styles.fp__col_list} role="list">
                        {project.services.map((s, j) => (
                          <li key={j}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.fp__col}>
                      <span className={styles.fp__col_label}>{t('results_label')}</span>
                      <ul className={styles.fp__col_list} role="list">
                        {project.results.map((r, j) => (
                          <li key={j}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={styles.fp__seasons}>
                    {Array.from({ length: Math.min(project.seasons, 5) }).map((_, j) => (
                      <span key={j} className={styles.fp__season_dot} aria-hidden="true" />
                    ))}
                    <span className={styles.fp__seasons_text}>
                      {project.seasons} {t('seasons_label')}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
