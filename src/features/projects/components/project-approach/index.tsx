'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

const STEP_ICONS: React.ReactNode[] = [
  <svg key="01" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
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
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>,
];

type Step = { num: string; title: string; desc: string; detail: string };

export default function ProjectApproachSection() {
  const t = useTranslations('projects.approach');
  const steps = t.raw('steps') as Step[];

  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);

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

  useEffect(() => {
    if (!visible || !lineRef.current) return;
    lineRef.current.style.transition = 'transform 1.6s cubic-bezier(0.16,1,0.3,1) 0.3s';
    lineRef.current.style.transform = 'scaleX(1)';
  }, [visible]);

  return (
    <section
      ref={sectionRef}
      className={`${styles.pa} ${visible ? styles.pa_visible : ''}`}
      aria-labelledby="project-approach-title"
    >
      <div className={styles.pa__top_edge} aria-hidden="true" />

      <div className={styles.pa__container}>
        <header className={styles.pa__header}>
          <span className={styles.pa__eyebrow}>{t('eyebrow')}</span>
          <h2 id="project-approach-title" className={styles.pa__title}>
            <span className={styles.pa__title_l1}>{t('title_line1')}</span>
            <span className={styles.pa__title_l2}>{t('title_line2')}</span>
          </h2>
          <p className={styles.pa__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.pa__timeline} role="list">
          <div className={styles.pa__connector} aria-hidden="true">
            <div className={styles.pa__connector_track} />
            <div ref={lineRef} className={styles.pa__connector_fill} style={{ transform: 'scaleX(0)' }} />
          </div>

          {steps.map((step, i) => (
            <div
              key={step.num}
              role="listitem"
              className={`${styles.pa__step} ${activeStep === i ? styles.pa__step_active : ''}`}
              style={{ '--step-i': i } as React.CSSProperties}
              onMouseEnter={() => setActiveStep(i)}
              onMouseLeave={() => setActiveStep(null)}
              onFocus={() => setActiveStep(i)}
              onBlur={() => setActiveStep(null)}
              tabIndex={0}
            >
              <div className={styles.pa__node} aria-hidden="true">
                <div className={styles.pa__node_circle}>
                  {STEP_ICONS[i]}
                </div>
                <span className={styles.pa__node_num}>{step.num}</span>
              </div>

              <div className={styles.pa__card}>
                <h3 className={styles.pa__card_title}>{step.title}</h3>
                <p className={styles.pa__card_desc}>{step.desc}</p>
                <div className={styles.pa__card_detail}>
                  <span aria-hidden="true">→</span>
                  <span>{step.detail}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.pa__mobile} role="list">
          {steps.map((step, i) => (
            <div key={`m-${step.num}`} role="listitem" className={styles.pa__mobile_step}>
              <div className={styles.pa__mobile_node_col} aria-hidden="true">
                <div className={styles.pa__mobile_circle}>{STEP_ICONS[i]}</div>
                {i < steps.length - 1 && <div className={styles.pa__mobile_line} />}
              </div>
              <div className={styles.pa__mobile_content}>
                <span className={styles.pa__mobile_num}>{step.num}</span>
                <h3 className={styles.pa__mobile_title}>{step.title}</h3>
                <p className={styles.pa__mobile_desc}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
