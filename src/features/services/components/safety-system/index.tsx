'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

const STEP_ICONS: React.ReactNode[] = [
  <svg key="01" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    <line x1="2" y1="20" x2="22" y2="20"/>
  </svg>,
  <svg key="02" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
    <rect x="9" y="3" width="6" height="4" rx="1"/>
    <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
  </svg>,
  <svg key="03" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
  </svg>,
  <svg key="04" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>,
  <svg key="05" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>,
];

type Step = { num: string; title: string; desc: string; detail: string };

export default function SafetySystemSection() {
  const t = useTranslations('services.safety_system');
  const steps = t.raw('steps') as Step[];
  const stds = t.raw('standards') as string[];

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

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
      className={`${styles.ss} ${visible ? styles.ss_visible : ''}`}
      aria-labelledby="safety-system-title"
    >
      <div className={styles.ss__top_edge} aria-hidden="true" />

      <div className={styles.ss__container}>
        <header className={styles.ss__header}>
          <div className={styles.ss__header_text}>
            <span className={styles.ss__eyebrow}>{t('eyebrow')}</span>
            <h2 id="safety-system-title" className={styles.ss__title}>
              <span className={styles.ss__title_l1}>{t('title_line1')}</span>
              <span className={styles.ss__title_l2}>{t('title_line2')}</span>
            </h2>
            <p className={styles.ss__subtitle}>{t('subtitle')}</p>
          </div>

          <div className={styles.ss__standards}>
            <span className={styles.ss__standards_label}>{t('standards_label')}</span>
            <div className={styles.ss__standards_list}>
              {stds.map((s, i) => (
                <span key={i} className={styles.ss__standard_badge}>{s}</span>
              ))}
            </div>
          </div>
        </header>

        <div className={styles.ss__workflow}>
          <div className={styles.ss__nav} role="tablist" aria-label={t('eyebrow')}>
            {steps.map((step, i) => (
              <button
                key={step.num}
                role="tab"
                aria-selected={i === activeStep}
                aria-controls={`ss-panel-${step.num}`}
                id={`ss-tab-${step.num}`}
                className={`${styles.ss__nav_item} ${i === activeStep ? styles.ss__nav_item_active : ''}`}
                onClick={() => setActiveStep(i)}
              >
                <span className={styles.ss__nav_num}>{step.num}</span>
                <span className={styles.ss__nav_title}>{step.title}</span>
              </button>
            ))}
          </div>

          <div className={styles.ss__panels}>
            {steps.map((step, i) => (
              <div
                key={step.num}
                id={`ss-panel-${step.num}`}
                role="tabpanel"
                aria-labelledby={`ss-tab-${step.num}`}
                hidden={i !== activeStep}
                className={`${styles.ss__panel} ${i === activeStep ? styles.ss__panel_active : ''}`}
              >
                <div className={styles.ss__panel_icon} aria-hidden="true">
                  {STEP_ICONS[i]}
                </div>

                <div className={styles.ss__panel_body}>
                  <span className={styles.ss__panel_step}>Step {step.num}</span>
                  <h3 className={styles.ss__panel_title}>{step.title}</h3>
                  <p className={styles.ss__panel_desc}>{step.desc}</p>
                  <div className={styles.ss__panel_detail}>
                    <span className={styles.ss__panel_arrow} aria-hidden="true">→</span>
                    <span>{step.detail}</span>
                  </div>
                </div>

                <div className={styles.ss__panel_progress} aria-hidden="true">
                  {steps.map((_, j) => (
                    <span
                      key={j}
                      className={`${styles.ss__panel_dot} ${j <= i ? styles.ss__panel_dot_done : ''}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
