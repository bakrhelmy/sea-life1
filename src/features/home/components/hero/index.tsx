'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import styles from './style.module.scss';

type Props = { locale: string };

const METRICS = [
  { value: 'ILS',  labelKey: 'metric_ils',       accent: true  },
  { value: '200+', labelKey: 'metric_lifeguards', accent: false },
  { value: '19+',  labelKey: 'metric_projects',   accent: false },
  { value: '15+',  labelKey: 'metric_partners',   accent: false },
];

export default function HeroSection({ locale }: Props) {
  const t    = useTranslations('home.hero');
  const isAr = locale === 'ar';

  const contentRef = useRef<HTMLDivElement>(null);
  const rightRef   = useRef<HTMLDivElement>(null);
  const barRef     = useRef<HTMLDivElement>(null);
  const bgRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    const right   = rightRef.current;
    const bar     = barRef.current;
    if (!content || !right || !bar) return;

    const raf = requestAnimationFrame(() => {
      content.classList.add(styles.visible);
      setTimeout(() => right.classList.add(styles.visible), 250);
      setTimeout(() => bar.classList.add(styles.bar_visible), 600);
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  // subtle parallax on scroll
  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;
    const onScroll = () => {
      const y = window.scrollY;
      bg.style.transform = `translateY(${y * 0.25}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      className={styles.hero}
      aria-label={isAr ? 'القسم الرئيسي' : 'Hero section'}
    >
      {/* ── Background with parallax ── */}
      <div className={styles.hero__bg_wrap} aria-hidden="true">
        <div className={styles.hero__bg} ref={bgRef}>
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=85"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
          />
        </div>
      </div>

      {/* ── Overlay layers ── */}
      <div className={styles.hero__overlay} aria-hidden="true" />
      <div className={styles.hero__overlay_vignette} aria-hidden="true" />

      {/* ── Main grid ── */}
      <div className={styles.hero__grid}>

        {/* LEFT — content column */}
        <div
          className={styles.hero__content}
          ref={contentRef}
        >
          {/* Eyebrow */}
          <div className={styles.hero__eyebrow} aria-label={isAr ? 'اعتماد ILS منذ 2021' : 'ILS Certified since 2021'}>
            <span className={styles.hero__eyebrow_badge}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="10" height="10" aria-hidden="true">
                <path d="M8 0l1.8 5.4H16l-4.9 3.6 1.8 5.4L8 11l-4.9 3.4 1.8-5.4L0 5.4h6.2z"/>
              </svg>
              ILS CERTIFIED
            </span>
            <span className={styles.hero__eyebrow_sep} aria-hidden="true" />
            <span className={styles.hero__eyebrow_since}>SINCE 2021</span>
          </div>

          {/* H1 — controlled line breaks */}
          <h1 className={styles.hero__title}>
            <span className={styles.hero__title_line1}>{t('title_line1')}</span>
            <span className={styles.hero__title_line2}>{t('title_line2')}</span>
          </h1>

          {/* Subtitle */}
          <p className={styles.hero__subtitle}>{t('subtitle')}</p>

          {/* CTAs */}
          <div className={styles.hero__actions}>
            <Link href={`/${locale}/contact`} className={styles.hero__btn_primary}>
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd"/>
              </svg>
              {t('cta_primary')}
            </Link>

            <a
              href="https://wa.me/201090951434"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.hero__btn_whatsapp}
              aria-label={isAr ? 'تواصل عبر واتساب' : 'Contact via WhatsApp'}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {t('cta_whatsapp')}
            </a>
          </div>

          {/* Trust chips */}
          <div className={styles.hero__chips} role="list" aria-label={isAr ? 'مؤشرات الثقة' : 'Trust indicators'}>
            <div className={styles.hero__chip} role="listitem">
              <span className={styles.hero__chip_icon} aria-hidden="true">✦</span>
              <span>{t('chip_ils')}</span>
            </div>
            <div className={styles.hero__chip} role="listitem">
              <span className={styles.hero__chip_icon} aria-hidden="true">✦</span>
              <span>{t('chip_projects')}</span>
            </div>
            <div className={styles.hero__chip} role="listitem">
              <span className={styles.hero__chip_icon} aria-hidden="true">✦</span>
              <span>{t('chip_egypt')}</span>
            </div>
          </div>
        </div>

        {/* RIGHT — floating metric cards */}
        <div
          className={styles.hero__right}
          ref={rightRef}
          aria-label={isAr ? 'إحصائيات' : 'Key metrics'}
        >
          {/* ILS badge — top */}
          <div className={`${styles.hero__card} ${styles.hero__card_ils}`}>
            <div className={styles.hero__card_icon_wrap} aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" width="28" height="28">
                <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
                <path d="M20 8l2.4 7.2H30l-6.5 4.8 2.4 7.2L20 23l-5.9 4.2 2.4-7.2L10 15.2h7.6z" fill="currentColor" opacity="0.9"/>
              </svg>
            </div>
            <div className={styles.hero__card_body}>
              <span className={styles.hero__card_value}>ILS</span>
              <span className={styles.hero__card_label}>{t('metric_ils')}</span>
            </div>
            <span className={styles.hero__card_glow} aria-hidden="true" />
          </div>

          {/* 200+ Lifeguards */}
          <div className={`${styles.hero__card} ${styles.hero__card_metric}`}>
            <div className={styles.hero__card_body}>
              <span className={styles.hero__card_value}>200+</span>
              <span className={styles.hero__card_label}>{t('metric_lifeguards')}</span>
            </div>
            <div className={styles.hero__card_icon_sm} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
              </svg>
            </div>
          </div>

          {/* 19+ Projects */}
          <div className={`${styles.hero__card} ${styles.hero__card_metric}`}>
            <div className={styles.hero__card_body}>
              <span className={styles.hero__card_value}>19+</span>
              <span className={styles.hero__card_label}>{t('metric_projects')}</span>
            </div>
            <div className={styles.hero__card_icon_sm} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
          </div>

          {/* Egypt coverage */}
          <div className={`${styles.hero__card} ${styles.hero__card_coverage}`}>
            <div className={styles.hero__card_body}>
              <span className={styles.hero__card_value_sm}>{t('metric_coverage_title')}</span>
              <span className={styles.hero__card_label}>{t('metric_coverage_sub')}</span>
            </div>
            <div className={styles.hero__card_dots} aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={styles.hero__card_dot} style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Authority bar ── */}
      <div
        className={styles.hero__bar}
        ref={barRef}
        aria-label={isAr ? 'أرقام وإنجازات' : 'Key statistics'}
      >
        <div className={styles.hero__bar_inner}>

          <div className={styles.hero__bar_item}>
            <span className={styles.hero__bar_accent}>ILS</span>
            <span className={styles.hero__bar_label}>{t('bar_cert')}</span>
          </div>

          <div className={styles.hero__bar_div} aria-hidden="true" />

          <div className={styles.hero__bar_item}>
            <span className={styles.hero__bar_num}>200+</span>
            <span className={styles.hero__bar_label}>{t('bar_lifeguards')}</span>
          </div>

          <div className={styles.hero__bar_div} aria-hidden="true" />

          <div className={styles.hero__bar_item}>
            <span className={styles.hero__bar_num}>19+</span>
            <span className={styles.hero__bar_label}>{t('bar_projects')}</span>
          </div>

          <div className={styles.hero__bar_div} aria-hidden="true" />

          <div className={styles.hero__bar_item}>
            <span className={styles.hero__bar_num}>15+</span>
            <span className={styles.hero__bar_label}>{t('bar_partners')}</span>
          </div>

          <div className={styles.hero__bar_div} aria-hidden="true" />

          <div className={styles.hero__bar_item}>
            <span className={styles.hero__bar_accent_sm}>{t('bar_coverage')}</span>
            <span className={styles.hero__bar_label}>{t('bar_coverage_sub')}</span>
          </div>

        </div>
      </div>

      {/* Scroll cue */}
      <div className={styles.hero__scroll} aria-hidden="true">
        <span className={styles.hero__scroll_track}>
          <span className={styles.hero__scroll_dot} />
        </span>
      </div>
    </section>
  );
}
