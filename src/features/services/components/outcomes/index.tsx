'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState, useCallback } from 'react';
import styles from './style.module.scss';

function useCountUp(target: number, duration = 2000, started = false) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;

    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(step);
      else setCount(target);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [started, target, duration]);

  return count;
}

type MetricProps = {
  value: string; suffix: string; label: string; desc: string;
  index: number; started: boolean;
};

function Metric({ value, suffix, label, desc, index, started }: MetricProps) {
  const numericValue = parseInt(value, 10);
  const isNumeric = !isNaN(numericValue);
  const animated = useCountUp(isNumeric ? numericValue : 0, 2000 + index * 120, started);
  const displayValue = isNumeric ? animated : value;

  return (
    <div className={styles.metric} style={{ '--metric-index': index } as React.CSSProperties}>
      <div className={styles.metric__numrow} aria-live="polite" aria-atomic="true">
        <span className={styles.metric__num}>{displayValue}</span>
        {suffix && <span className={styles.metric__suffix} aria-hidden="true">{suffix}</span>}
      </div>
      <span className={styles.metric__label}>{label}</span>
      <p className={styles.metric__desc}>{desc}</p>
      <span className={styles.metric__idx} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
    </div>
  );
}

export default function ServiceOutcomesSection() {
  const t = useTranslations('services.outcomes');
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);

  const metrics = t.raw('metrics') as Array<{
    value: string; suffix: string; label: string; desc: string;
  }>;

  const handleIntersect = useCallback((entries: IntersectionObserverEntry[]) => {
    if (entries[0]?.isIntersecting) {
      setVisible(true);
      setTimeout(() => setStarted(true), 300);
    }
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(handleIntersect, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [handleIntersect]);

  return (
    <section
      ref={sectionRef}
      className={`${styles.outcomes} ${visible ? styles.outcomes_visible : ''}`}
      aria-labelledby="outcomes-title"
    >
      <div className={styles.outcomes__noise} aria-hidden="true" />
      <div className={styles.outcomes__shape} aria-hidden="true" />

      <div className={styles.outcomes__container}>
        <div className={styles.outcomes__header}>
          <span className={styles.outcomes__eyebrow}>{t('eyebrow')}</span>
          <h2 id="outcomes-title" className={styles.outcomes__headline}>
            <span className={styles.outcomes__headline_l1}>{t('headline_line1')}</span>
            <span className={styles.outcomes__headline_l2}>{t('headline_line2')}</span>
          </h2>
        </div>

        <div className={styles.outcomes__grid} role="list">
          {metrics.map((m, i) => (
            <Metric key={i} {...m} index={i} started={started} />
          ))}
        </div>

        <div className={styles.outcomes__quote}>
          <span className={styles.outcomes__quote_mark} aria-hidden="true">"</span>
          <p className={styles.outcomes__quote_text}>{t('positioning')}</p>
          <span className={styles.outcomes__quote_mark} aria-hidden="true">"</span>
        </div>
      </div>
    </section>
  );
}
