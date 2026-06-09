'use client';

import { useTranslations }                         from 'next-intl';
import Link                                        from 'next/link';
import { useEffect, useRef, useState, useCallback } from 'react';
import styles                                       from './style.module.scss';

// ─── Step icons ───────────────────────────────────────────────────────────────
const STEP_ICONS: React.ReactNode[] = [
  // 01 Site Assessment — location pin
  <svg key="01" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>,
  // 02 Risk Analysis — chart/graph
  <svg key="02" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    <line x1="2" y1="20" x2="22" y2="20"/>
  </svg>,
  // 03 Safety Planning — clipboard
  <svg key="03" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
    <rect x="9" y="3" width="6" height="4" rx="1"/>
    <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
  </svg>,
  // 04 Team Deployment — users
  <svg key="04" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
  </svg>,
  // 05 Continuous Monitoring — eye
  <svg key="05" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>,
  // 06 Emergency Response — alert/lightning
  <svg key="06" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>,
];

type Step = { num: string; title: string; desc: string; detail: string };
type Props = { locale: string };

export default function SafetyProcessSection({ locale }: Props) {
  const t      = useTranslations('home.safety_process');
  const isAr   = locale === 'ar';
  const steps  = t.raw('steps')     as Step[];
  const stds   = t.raw('standards') as string[];

  const sectionRef  = useRef<HTMLElement>(null);
  const lineRef     = useRef<HTMLDivElement>(null);
  const [visible,   setVisible]   = useState(false);
  const [activeStep,setActiveStep]= useState<number | null>(null);
  const stepRefs    = useRef<(HTMLDivElement | null)[]>([]);

  // Section entrance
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

  // Animate the connector line on entrance
  useEffect(() => {
    if (!visible || !lineRef.current) return;
    lineRef.current.style.transition = 'transform 1.8s cubic-bezier(0.16,1,0.3,1) 0.4s';
    lineRef.current.style.transform  = 'scaleX(1)';
  }, [visible]);

  const handleStepHover = useCallback((i: number | null) => setActiveStep(i), []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.sp} ${visible ? styles.sp_visible : ''}`}
      aria-label={isAr ? 'منهجية السلامة التشغيلية' : 'Safety operations methodology'}
    >
      {/* Subtle top-edge red accent */}
      <div className={styles.sp__top_edge} aria-hidden="true" />

      <div className={styles.sp__container}>

        {/* ── Header ── */}
        <div className={styles.sp__header}>
          <div className={styles.sp__header_text}>
            <span className={styles.sp__eyebrow}>{t('eyebrow')}</span>
            <h2 className={styles.sp__title}>
              <span className={styles.sp__title_l1}>{t('title_line1')}</span>
              <span className={styles.sp__title_l2}>{t('title_line2')}</span>
            </h2>
            <p className={styles.sp__subtitle}>{t('subtitle')}</p>
          </div>

          {/* Standards badges */}
          <div className={styles.sp__standards}>
            <span className={styles.sp__standards_label}>{t('standards_label')}</span>
            <div className={styles.sp__standards_list}>
              {stds.map((s, i) => (
                <span key={i} className={styles.sp__standard_badge}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Timeline — desktop horizontal ── */}
        <div className={styles.sp__timeline} role="list">

          {/* Connector line */}
          <div className={styles.sp__connector} aria-hidden="true">
            <div className={styles.sp__connector_track} />
            <div
              ref={lineRef}
              className={styles.sp__connector_fill}
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Steps */}
          {steps.map((step, i) => (
            <div
              key={step.num}
              ref={el => { stepRefs.current[i] = el; }}
              role="listitem"
              className={`${styles.sp__step} ${activeStep === i ? styles.sp__step_active : ''}`}
              style={{ '--step-i': i } as React.CSSProperties}
              onMouseEnter={() => handleStepHover(i)}
              onMouseLeave={() => handleStepHover(null)}
              onFocus={() => handleStepHover(i)}
              onBlur={() => handleStepHover(null)}
              tabIndex={0}
              aria-label={`${step.num} — ${step.title}`}
            >
              {/* Node: number circle + icon */}
              <div className={styles.sp__node} aria-hidden="true">
                <div className={styles.sp__node_ring} />
                <div className={styles.sp__node_circle}>
                  <div className={styles.sp__node_icon}>
                    {STEP_ICONS[i]}
                  </div>
                </div>
                <span className={styles.sp__node_num}>{step.num}</span>
              </div>

              {/* Step card */}
              <div className={styles.sp__card}>
                <span className={styles.sp__card_step_label} aria-hidden="true">
                  {isAr ? `الخطوة ${step.num}` : `Step ${step.num}`}
                </span>
                <h3 className={styles.sp__card_title}>{step.title}</h3>
                <p  className={styles.sp__card_desc}>{step.desc}</p>

                {/* Detail on hover */}
                <div className={styles.sp__card_detail}>
                  <span className={styles.sp__card_detail_icon} aria-hidden="true">→</span>
                  <span>{step.detail}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Mobile vertical timeline ── */}
        <div className={styles.sp__mobile_timeline} role="list">
          {steps.map((step, i) => (
            <div
              key={`m-${step.num}`}
              role="listitem"
              className={styles.sp__mobile_step}
              style={{ '--step-i': i } as React.CSSProperties}
            >
              {/* Left: node + line */}
              <div className={styles.sp__mobile_node_col} aria-hidden="true">
                <div className={styles.sp__mobile_circle}>
                  {STEP_ICONS[i]}
                </div>
                {i < steps.length - 1 && (
                  <div className={styles.sp__mobile_line} />
                )}
              </div>

              {/* Right: content */}
              <div className={styles.sp__mobile_content}>
                <div className={styles.sp__mobile_meta}>
                  <span className={styles.sp__mobile_num}>{step.num}</span>
                  <h3 className={styles.sp__mobile_title}>{step.title}</h3>
                </div>
                <p className={styles.sp__mobile_desc}>{step.desc}</p>
                <p className={styles.sp__mobile_detail}>{step.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── CTAs ── */}
        <div className={styles.sp__actions}>
          <Link href={`/${locale}/contact`} className={styles.sp__btn_primary}>
            <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
            </svg>
            {t('cta_primary')}
          </Link>
          <Link href={`/${locale}/services`} className={styles.sp__btn_ghost}>
            {t('cta_secondary')}
          </Link>
        </div>

      </div>
    </section>
  );
}
