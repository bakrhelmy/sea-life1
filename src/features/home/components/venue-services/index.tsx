'use client';

import { useTranslations }      from 'next-intl';
import Link                     from 'next/link';
import { useState, useRef, useEffect, useCallback } from 'react';
import styles                   from './style.module.scss';

// ─── Venue icons ──────────────────────────────────────────────────────────────
const VENUE_ICONS: Record<string, React.ReactNode> = {
  resort: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  hotel: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  ),
  beach: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21l-5-8-5 8"/><path d="M2 17l4-8 4 4 3-6 4 8"/><path d="M2 21h20"/>
    </svg>
  ),
  pool: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-4 6-4 6 4 6 4 3-4 6-4"/><path d="M2 18s3-4 6-4 6 4 6 4 3-4 6-4"/><path d="M2 6s3-4 6-4 6 4 6 4 3-4 6-4"/>
    </svg>
  ),
  waterpark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 15s4-6 8-3 8-3 8-3"/><path d="M4 19s4-6 8-3 8-3 8-3"/><circle cx="12" cy="5" r="3"/>
    </svg>
  ),
  club: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  ),
};

// Service check icon
const CheckIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14" aria-hidden="true">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
  </svg>
);

// Arrow icon
const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
  </svg>
);

// ─── Types ────────────────────────────────────────────────────────────────────
type Service = { title: string; desc: string };
type Venue   = {
  id: string; label: string; icon: string;
  headline: string; desc: string;
  services: Service[];
  highlight: string; stat: string;
};

type Props = { locale: string };

// ─── Component ────────────────────────────────────────────────────────────────
export default function VenueServicesSection({ locale }: Props) {
  const t      = useTranslations('home.venue_services');
  const isAr   = locale === 'ar';
  const venues = t.raw('venues') as Venue[];

  const [activeIdx,  setActiveIdx]  = useState(0);
  const [prevIdx,    setPrevIdx]    = useState(0);
  const [animating,  setAnimating]  = useState(false);
  const [visible,    setVisible]    = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef   = useRef<HTMLDivElement>(null);

  // Intersection entrance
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

  // Tab switch with exit/enter animation
  const selectVenue = useCallback((idx: number) => {
    if (idx === activeIdx || animating) return;
    setPrevIdx(activeIdx);
    setAnimating(true);
    // exit panel
    panelRef.current?.classList.add(styles.panel_exit);
    setTimeout(() => {
      setActiveIdx(idx);
      panelRef.current?.classList.remove(styles.panel_exit);
      panelRef.current?.classList.add(styles.panel_enter);
      setTimeout(() => {
        panelRef.current?.classList.remove(styles.panel_enter);
        setAnimating(false);
      }, 350);
    }, 220);
  }, [activeIdx, animating]);

  const active = venues[activeIdx];

  return (
    <section
      ref={sectionRef}
      className={`${styles.vs} ${visible ? styles.vs_visible : ''}`}
      aria-label={isAr ? 'الخدمات حسب نوع المنشأة' : 'Services by venue type'}
    >
      <div className={styles.vs__container}>

        {/* ── Header ── */}
        <div className={styles.vs__header}>
          <span className={styles.vs__eyebrow}>{t('eyebrow')}</span>
          <h2 className={styles.vs__title}>
            <span className={styles.vs__title_l1}>{t('title_line1')}</span>
            <span className={styles.vs__title_l2}>{t('title_line2')}</span>
          </h2>
          <p className={styles.vs__subtitle}>{t('subtitle')}</p>
        </div>

        {/* ── Venue selector tabs ── */}
        <div
          className={styles.vs__tabs}
          role="tablist"
          aria-label={isAr ? 'اختر نوع المنشأة' : 'Select venue type'}
        >
          {venues.map((v, i) => (
            <button
              key={v.id}
              role="tab"
              aria-selected={i === activeIdx}
              aria-controls={`venue-panel-${v.id}`}
              id={`venue-tab-${v.id}`}
              className={`${styles.vs__tab} ${i === activeIdx ? styles.vs__tab_active : ''}`}
              onClick={() => selectVenue(i)}
            >
              <span className={styles.vs__tab_icon} aria-hidden="true">
                {VENUE_ICONS[v.icon]}
              </span>
              <span className={styles.vs__tab_label}>{v.label}</span>
              {v.highlight && (
                <span className={styles.vs__tab_badge}>{v.highlight}</span>
              )}
            </button>
          ))}
        </div>

        {/* ── Content panel ── */}
        <div
          ref={panelRef}
          id={`venue-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`venue-tab-${active.id}`}
          className={styles.vs__panel}
        >

          {/* LEFT — venue info */}
          <div className={styles.vs__info}>
            <div className={styles.vs__info_top}>
              <div className={styles.vs__venue_icon} aria-hidden="true">
                {VENUE_ICONS[active.icon]}
              </div>
              <div>
                <span className={styles.vs__venue_stat}>{active.stat}</span>
                {active.highlight && (
                  <span className={styles.vs__venue_badge}>{active.highlight}</span>
                )}
              </div>
            </div>

            <h3 className={styles.vs__venue_headline}>{active.headline}</h3>
            <p  className={styles.vs__venue_desc}>{active.desc}</p>

            {/* Service count indicator */}
            <div className={styles.vs__service_count}>
              <span className={styles.vs__service_count_num}>
                {active.services.length}
              </span>
              <span className={styles.vs__service_count_label}>
                {isAr ? 'خدمة مخصصة لمنشأتك' : 'solutions tailored to your facility'}
              </span>
            </div>

            {/* CTAs */}
            <div className={styles.vs__actions}>
              <Link href={`/${locale}/contact`} className={styles.vs__btn_primary}>
                {t('contact_label')}
                <ArrowIcon />
              </Link>
              <Link href={`/${locale}/services`} className={styles.vs__btn_ghost}>
                {t('cta_label')}
              </Link>
            </div>
          </div>

          {/* RIGHT — services list */}
          <div className={styles.vs__services}>
            <ul className={styles.vs__list} role="list">
              {active.services.map((svc, i) => (
                <li
                  key={`${active.id}-${i}`}
                  className={styles.vs__item}
                  style={{ '--item-i': i } as React.CSSProperties}
                >
                  <div className={styles.vs__item_check}>
                    <CheckIcon />
                  </div>
                  <div className={styles.vs__item_body}>
                    <span className={styles.vs__item_title}>{svc.title}</span>
                    <span className={styles.vs__item_desc}>{svc.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Venue progress indicator */}
            <div className={styles.vs__progress} aria-hidden="true">
              {venues.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.vs__progress_dot} ${i === activeIdx ? styles.vs__progress_dot_active : ''}`}
                  onClick={() => selectVenue(i)}
                  tabIndex={-1}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
