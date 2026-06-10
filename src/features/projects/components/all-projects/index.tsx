'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import styles from './style.module.scss';

type Project = {
  id: string;
  name: string;
  client: string;
  location: string;
  years: string;
  returning: boolean;
  category: string;
  services: string[];
  summary: string;
  img: string;
  color: string;
};

type FilterKey = 'all' | 'resort' | 'hotel' | 'beach' | 'pool' | 'waterpark';

const FILTERS: FilterKey[] = ['all', 'resort', 'hotel', 'beach', 'pool', 'waterpark'];

export default function AllProjectsSection() {
  const t = useTranslations('projects.showcase');
  const projects = t.raw('projects') as Project[];

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [animating, setAnimating] = useState(false);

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

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  const selectFilter = useCallback((key: FilterKey) => {
    if (key === activeFilter || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveFilter(key);
      setAnimating(false);
    }, 200);
  }, [activeFilter, animating]);

  const filterLabel = (key: FilterKey) => t(`filter_${key}`);

  return (
    <section
      ref={sectionRef}
      className={`${styles.ap} ${visible ? styles.ap_visible : ''}`}
      aria-labelledby="all-projects-title"
    >
      <div className={styles.ap__container}>
        <header className={styles.ap__header}>
          <div>
            <span className={styles.ap__eyebrow}>{t('eyebrow')}</span>
            <h2 id="all-projects-title" className={styles.ap__title}>
              <span className={styles.ap__title_l1}>{t('title_line1')}</span>
              <span className={styles.ap__title_l2}>{t('title_line2')}</span>
            </h2>
            <p className={styles.ap__subtitle}>{t('subtitle')}</p>
          </div>

          <div
            className={styles.ap__filters}
            role="tablist"
            aria-label={t('eyebrow')}
          >
            {FILTERS.map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeFilter === key}
                className={`${styles.ap__filter} ${activeFilter === key ? styles.ap__filter_active : ''}`}
                onClick={() => selectFilter(key)}
              >
                {filterLabel(key)}
              </button>
            ))}
          </div>
        </header>

        {filtered.length === 0 ? (
          <p className={styles.ap__empty} role="status">{t('empty')}</p>
        ) : (
          <div
            className={`${styles.ap__grid} ${animating ? styles.ap__grid_exit : styles.ap__grid_enter}`}
            role="list"
          >
            {filtered.map((project, i) => (
              <article
                key={project.id}
                className={styles.ap__card}
                role="listitem"
                style={{ '--project-color': project.color, '--card-i': i } as React.CSSProperties}
              >
                <div className={styles.ap__card_img_wrap}>
                  <Image
                    src={project.img}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                    className={styles.ap__card_img}
                  />
                  <div className={styles.ap__card_overlay} aria-hidden="true" />
                  <span className={styles.ap__card_client}>{project.client}</span>
                  {project.returning && (
                    <span className={styles.ap__card_returning}>{t('returning_label')}</span>
                  )}
                </div>

                <div className={styles.ap__card_body}>
                  <div className={styles.ap__card_meta}>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.years}</span>
                  </div>
                  <h3 className={styles.ap__card_name}>{project.name}</h3>
                  <p className={styles.ap__card_summary}>{project.summary}</p>
                  <div className={styles.ap__card_services}>
                    <span className={styles.ap__card_services_label}>{t('services_label')}</span>
                    <div className={styles.ap__card_tags}>
                      {project.services.map((s, j) => (
                        <span key={j} className={styles.ap__card_tag}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
