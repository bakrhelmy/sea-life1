'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState, useCallback } from 'react';
import styles from './style.module.scss';

// ─── Count-up hook ─────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 2000, started = false) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;

    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const elapsed  = ts - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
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

// ─── Single metric ─────────────────────────────────────────────────────────────
type MetricProps = {
  value:   string;
  suffix:  string;
  label:   string;
  desc:    string;
  index:   number;
  started: boolean;
};

function Metric({ value, suffix, label, desc, index, started }: MetricProps) {
  const numericValue = parseInt(value, 10);
  const isNumeric    = !isNaN(numericValue);
  const animated     = useCountUp(isNumeric ? numericValue : 0, 2000 + index * 120, started);

  const displayValue = isNumeric ? animated : value;

  return (
    <div
      className={styles.metric}
      style={{ '--metric-index': index } as React.CSSProperties}
    >
      {/* Large number */}
      <div className={styles.metric__numrow} aria-live="polite" aria-atomic="true">
        <span className={styles.metric__num}>
          {displayValue}
        </span>
        {suffix && (
          <span className={styles.metric__suffix} aria-hidden="true">{suffix}</span>
        )}
      </div>

      {/* Label */}
      <span className={styles.metric__label}>{label}</span>

      {/* Supporting desc */}
      <p className={styles.metric__desc}>{desc}</p>

      {/* Subtle index mark */}
      <span className={styles.metric__idx} aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  );
}

// ─── Section ───────────────────────────────────────────────────────────────────
export default function StatsSection() {
  const t        = useTranslations('home.stats');
  const sectionRef = useRef<HTMLElement>(null);
  const [started,  setStarted]  = useState(false);
  const [visible,  setVisible]  = useState(false);

  const metrics = t.raw('metrics') as Array<{
    value: string; suffix: string; label: string; desc: string;
  }>;

  const handleIntersect = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    if (entry.isIntersecting) {
      setVisible(true);
      // slight delay so entrance animation runs before count starts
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
      className={`${styles.stats} ${visible ? styles.stats_visible : ''}`}
      aria-label={t('headline_line1')}
    >
      {/* Background noise texture overlay */}
      <div className={styles.stats__noise} aria-hidden="true" />

      {/* Background accent shape */}
      <div className={styles.stats__shape} aria-hidden="true" />

      <div className={styles.stats__container}>

        {/* ── Header ── */}
        <div className={styles.stats__header}>
          <span className={styles.stats__eyebrow}>{t('eyebrow')}</span>
          <h2 className={styles.stats__headline}>
            <span className={styles.stats__headline_l1}>{t('headline_line1')}</span>
            <span className={styles.stats__headline_l2}>{t('headline_line2')}</span>
          </h2>
        </div>

        {/* ── Metrics grid ── */}
        <div className={styles.stats__grid} role="list">
          {metrics.map((m, i) => (
            <Metric
              key={i}
              value={m.value}
              suffix={m.suffix}
              label={m.label}
              desc={m.desc}
              index={i}
              started={started}
            />
          ))}
        </div>

        {/* ── Positioning statement ── */}
        <div className={styles.stats__quote}>
          <span className={styles.stats__quote_mark} aria-hidden="true">"</span>
          <p className={styles.stats__quote_text}>{t('positioning')}</p>
          <span className={styles.stats__quote_mark} aria-hidden="true">"</span>
        </div>

      </div>
    </section>
  );
}
