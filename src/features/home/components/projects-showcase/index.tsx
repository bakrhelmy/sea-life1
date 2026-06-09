'use client';

import { useTranslations }                          from 'next-intl';
import Link                                         from 'next/link';
import Image                                        from 'next/image';
import { useRef, useEffect, useState, useCallback } from 'react';
import styles                                       from './style.module.scss';

// ─── Types ────────────────────────────────────────────────────────────────────
type Project = {
  id:        string;
  client:    string;
  name:      string;
  location:  string;
  region:    string;
  years:     string;
  seasons:   number;
  returning: boolean;
  type:      string;
  type_en:   string;
  summary:   string;
  stats:     string[];
  color:     string;
  img:       string;
};

type Props = { locale: string };

// ─── Arrow icons ──────────────────────────────────────────────────────────────
const IconLeft = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/>
  </svg>
);
const IconRight = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
  </svg>
);
const IconLocation = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="12" height="12" aria-hidden="true">
    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
  </svg>
);

// ─── Single project card ──────────────────────────────────────────────────────
function ProjectCard({
  project,
  locale,
  isAr,
  returningLabel,
  seasonsLabel,
}: {
  project:        Project;
  locale:         string;
  isAr:           boolean;
  returningLabel: string;
  seasonsLabel:   string;
}) {
  return (
    <article
      className={styles.card}
      style={{ '--project-color': project.color } as React.CSSProperties}
      aria-label={project.name}
    >
      {/* Image layer */}
      <div className={styles.card__img_wrap} aria-hidden="true">
        <Image
          src={project.img}
          alt={project.name}
          fill
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 420px"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          className={styles.card__img}
        />
        {/* Dark overlay */}
        <div className={styles.card__overlay} />
        {/* Color tint overlay on hover */}
        <div className={styles.card__tint} />
      </div>

      {/* Top badges */}
      <div className={styles.card__badges}>
        <span
          className={styles.card__type_badge}
          style={{ color: project.color, borderColor: project.color }}
        >
          {isAr ? project.type : project.type_en}
        </span>
        {project.returning && (
          <span className={styles.card__returning}>
            ↺ {returningLabel}
          </span>
        )}
      </div>

      {/* Client name — always visible */}
      <div className={styles.card__client} aria-hidden="true">
        {project.client}
      </div>

      {/* Main content — slides up on hover */}
      <div className={styles.card__content}>

        {/* Location row */}
        <div className={styles.card__location}>
          <IconLocation />
          <span>{project.location}</span>
          <span className={styles.card__sep} aria-hidden="true">·</span>
          <span>{project.years}</span>
        </div>

        {/* Name */}
        <h3 className={styles.card__name}>{project.name}</h3>

        {/* Summary — reveals on hover */}
        <p className={styles.card__summary}>{project.summary}</p>

        {/* Stats row */}
        <div className={styles.card__stats} role="list">
          {project.stats.map((stat, i) => (
            <span key={i} className={styles.card__stat} role="listitem">
              {stat}
            </span>
          ))}
        </div>

        {/* Seasons indicator */}
        <div className={styles.card__seasons}>
          {Array.from({ length: Math.min(project.seasons, 5) }).map((_, i) => (
            <span
              key={i}
              className={styles.card__season_dot}
              title={`${i + 1} ${seasonsLabel}`}
            />
          ))}
          <span className={styles.card__seasons_label}>
            {project.seasons} {seasonsLabel}
          </span>
        </div>
      </div>
    </article>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function ProjectsShowcase({ locale }: Props) {
  const t        = useTranslations('home.projects_showcase');
  const isAr     = locale === 'ar';
  const projects = t.raw('projects') as Project[];

  const trackRef   = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const [canScrollLeft,  setCanScrollLeft]  = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [visible,        setVisible]        = useState(false);
  const [activeIdx,      setActiveIdx]      = useState(0);

  // Entrance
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

  // Scroll state
  const updateScrollState = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setCanScrollLeft(t.scrollLeft > 10);
    setCanScrollRight(t.scrollLeft < t.scrollWidth - t.clientWidth - 10);
    // active index from scroll position
    const cardW = t.scrollWidth / projects.length;
    setActiveIdx(Math.round(t.scrollLeft / cardW));
  }, [projects.length]);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    t.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => t.removeEventListener('scroll', updateScrollState);
  }, [updateScrollState]);

  const scroll = useCallback((dir: 'left' | 'right') => {
    const t = trackRef.current;
    if (!t) return;
    const cardW = t.clientWidth * 0.78;
    t.scrollBy({ left: dir === 'right' ? cardW : -cardW, behavior: 'smooth' });
  }, []);

  // Keyboard
  const handleKey = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') scroll('right');
    if (e.key === 'ArrowLeft')  scroll('left');
  }, [scroll]);

  return (
    <section
      ref={sectionRef}
      className={`${styles.ps} ${visible ? styles.ps_visible : ''}`}
      aria-label={isAr ? 'معرض المشاريع' : 'Projects showcase'}
    >
      <div className={styles.ps__inner}>

        {/* ── Header row ── */}
        <div className={styles.ps__header}>
          <div className={styles.ps__header_text}>
            <span className={styles.ps__eyebrow}>{t('eyebrow')}</span>
            <h2 className={styles.ps__title}>
              <span className={styles.ps__title_l1}>{t('title_line1')}</span>
              <span className={styles.ps__title_l2}>{t('title_line2')}</span>
            </h2>
            <p className={styles.ps__subtitle}>{t('subtitle')}</p>
          </div>

          {/* Nav controls + CTA */}
          <div className={styles.ps__controls}>
            <div className={styles.ps__nav}>
              <button
                className={`${styles.ps__nav_btn} ${!canScrollLeft ? styles.ps__nav_btn_disabled : ''}`}
                onClick={() => scroll(isAr ? 'right' : 'left')}
                disabled={!canScrollLeft}
                aria-label={isAr ? 'السابق' : 'Previous'}
              >
                {isAr ? <IconRight /> : <IconLeft />}
              </button>
              <button
                className={`${styles.ps__nav_btn} ${!canScrollRight ? styles.ps__nav_btn_disabled : ''}`}
                onClick={() => scroll(isAr ? 'left' : 'right')}
                disabled={!canScrollRight}
                aria-label={isAr ? 'التالي' : 'Next'}
              >
                {isAr ? <IconLeft /> : <IconRight />}
              </button>
            </div>
            <Link href={`/${locale}/projects`} className={styles.ps__cta}>
              <span className={styles.ps__cta_count}>{t('cta_count')}</span>
              {t('cta_all')}
            </Link>
          </div>
        </div>

        {/* ── Horizontal track ── */}
        <div
          ref={trackRef}
          className={styles.ps__track}
          role="region"
          aria-label={isAr ? 'قائمة المشاريع' : 'Projects list'}
          tabIndex={0}
          onKeyDown={handleKey}
        >
          {/* Fade masks */}
          <div className={styles.ps__fade_start} aria-hidden="true" />
          <div className={styles.ps__fade_end}   aria-hidden="true" />

          {projects.map((project, i) => (
            <div
              key={project.id}
              className={styles.ps__slide}
              style={{ '--slide-i': i } as React.CSSProperties}
            >
              <ProjectCard
                project={project}
                locale={locale}
                isAr={isAr}
                returningLabel={t('returning_label')}
                seasonsLabel={t('seasons_label')}
              />
            </div>
          ))}
        </div>

        {/* ── Dot pagination ── */}
        <div className={styles.ps__dots} role="tablist" aria-label={isAr ? 'تنقل بين المشاريع' : 'Navigate projects'}>
          {projects.map((p, i) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={i === activeIdx}
              aria-label={p.name}
              className={`${styles.ps__dot} ${i === activeIdx ? styles.ps__dot_active : ''}`}
              onClick={() => {
                const t = trackRef.current;
                if (!t) return;
                const cardW = t.scrollWidth / projects.length;
                t.scrollTo({ left: i * cardW, behavior: 'smooth' });
              }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
