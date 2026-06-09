'use client';

import { useTranslations } from 'next-intl';
import { useRef, useEffect, useState } from 'react';
import styles from './style.module.scss';

// ─── Accreditation data ───────────────────────────────────────────────────────
// SVG mark approach: each org has a monogram + full name + description.
// When real logos become available, replace the `mark` JSX with <Image>.
// color = brand color revealed on hover; category used for accessible grouping.
const CERTS = [
  {
    id:       'ils',
    abbr:     'ILS',
    name:     'International Life Saving Federation',
    nameAr:   'الاتحاد الدولي لإنقاذ الأرواح',
    desc:     'الجهة الدولية الأعلى سلطةً في مجال السلامة المائية والإنقاذ',
    descEn:   'The world\'s highest authority in water safety and lifesaving',
    color:    '#003580',
    badge:    'دولي',
    badgeEn:  'International',
  },
  {
    id:       'edlf',
    abbr:     'EDLF',
    name:     'Egyptian Diving & Lifesaving Federation',
    nameAr:   'الاتحاد المصري للغوص والإنقاذ',
    desc:     'الجهة الرسمية المصرية المعتمدة للإنقاذ المائي',
    descEn:   'Egypt\'s official governing body for lifesaving',
    color:    '#006633',
    badge:    'رسمي',
    badgeEn:  'Official',
  },
  {
    id:       'eaa',
    abbr:     'EAA',
    name:     'Egyptian Ambulance Authority',
    nameAr:   'هيئة الإسعاف المصرية',
    desc:     'الجهة الحكومية المسؤولة عن معايير الإسعاف الميداني',
    descEn:   'Government authority for field emergency medical standards',
    color:    '#B91C1C',
    badge:    'حكومي',
    badgeEn:  'Government',
  },
  {
    id:       'erc',
    abbr:     'ERC',
    name:     'Egyptian Resuscitation Council',
    nameAr:   'مجلس الإنعاش المصري',
    desc:     'المجلس الوطني لبروتوكولات الإنعاش القلبي الرئوي CPR',
    descEn:   'National council for CPR and resuscitation protocols',
    color:    '#7C2D12',
    badge:    'وطني',
    badgeEn:  'National',
  },
  {
    id:       'kokushikan',
    abbr:     'KU',
    name:     'Kokushikan University, Japan',
    nameAr:   'جامعة كوكشيكان — اليابان',
    desc:     'برنامج الرعاية الطبية الاحترافية ما قبل المستشفى',
    descEn:   'Professional Pre-Hospital Medical Care Program',
    color:    '#BC002D',
    badge:    'دولي',
    badgeEn:  'International',
  },
  {
    id:       'ainshams',
    abbr:     'ASU',
    name:     'Ain Shams University',
    nameAr:   'جامعة عين شمس',
    desc:     'الزمالة المصرية للإسعاف — كلية الطب',
    descEn:   'Egyptian Ambulance Fellowship — Faculty of Medicine',
    color:    '#1e40af',
    badge:    'أكاديمي',
    badgeEn:  'Academic',
  },
] as const;

// ─── Client data ──────────────────────────────────────────────────────────────
const CLIENTS = [
  { id: 'sodic',       name: 'SODIC',        sub: 'SODIC Developments',             seasons: 3, color: '#1A1A1A' },
  { id: 'jaz',         name: 'JAZ',          sub: 'Jaz Hotels & Resorts',            seasons: 3, color: '#C9A227' },
  { id: 'porto',       name: 'PORTO',        sub: 'Porto Group',                     seasons: 2, color: '#003580' },
  { id: 'travco',      name: 'TRAVCO',       sub: 'Travco Properties',               seasons: 2, color: '#8B0000' },
  { id: 'seaview',     name: 'SEA VIEW',     sub: 'Sea View North Coast',            seasons: 2, color: '#0369a1' },
  { id: 'cecilia',     name: 'CECILIA',      sub: 'Cecilia Lagoons',                 seasons: 1, color: '#6b21a8' },
  { id: 'inertia',     name: 'INERTIA',      sub: 'Inertia Egypt',                   seasons: 1, color: '#1e3a5f' },
  { id: 'royalbeach',  name: 'ROYAL BEACH',  sub: 'Royal Beach Village',             seasons: 2, color: '#064e3b' },
  { id: 'sedra',       name: 'SEDRA',        sub: 'Sedra North Coast Resort',        seasons: 1, color: '#3730a3' },
  { id: 'capital',     name: 'CAPITAL CLUB', sub: 'Capital Club Benha',              seasons: 2, color: '#7c3aed' },
  { id: 'redsea',      name: 'RED SEA',      sub: 'Red Sea Diving Safari',           seasons: 1, color: '#b91c1c' },
  { id: 'msquared',    name: 'M²',           sub: 'M Squared Developments',          seasons: 1, color: '#374151' },
] as const;

// ─── Component ────────────────────────────────────────────────────────────────
type Props = { locale: string };

export default function TrustStripSection({ locale }: Props) {
  const t    = useTranslations('home.trust');
  const isAr = locale === 'ar';

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible]       = useState(false);
  const [hoveredCert, setHoveredCert] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.trust} ${visible ? styles.trust_visible : ''}`}
      aria-label={isAr ? 'الاعتمادات والشراكات' : 'Accreditations and partnerships'}
    >
      <div className={styles.trust__container}>

        {/* ── Header ── */}
        <div className={styles.trust__header}>
          <span className={styles.trust__eyebrow}>{t('eyebrow')}</span>
          <h2 className={styles.trust__title}>{t('title')}</h2>
          <p className={styles.trust__subtitle}>{t('subtitle')}</p>
        </div>

        {/* ── Certifications ── */}
        <div className={styles.trust__block}>
          <div className={styles.trust__block_header}>
            <span className={styles.trust__block_label}>{t('certs_label')}</span>
            <span className={styles.trust__block_line} aria-hidden="true" />
          </div>

          <div
            className={styles.certs__grid}
            role="list"
            aria-label={isAr ? 'جهات الاعتماد' : 'Accreditation bodies'}
          >
            {CERTS.map((cert, i) => (
              <div
                key={cert.id}
                className={`${styles.cert__card} ${hoveredCert === cert.id ? styles.cert__card_hovered : ''}`}
                role="listitem"
                style={{ '--cert-color': cert.color, '--delay': `${i * 80}ms` } as React.CSSProperties}
                onMouseEnter={() => setHoveredCert(cert.id)}
                onMouseLeave={() => setHoveredCert(null)}
                onFocus={() => setHoveredCert(cert.id)}
                onBlur={() => setHoveredCert(null)}
                tabIndex={0}
                aria-label={isAr ? cert.nameAr : cert.name}
              >
                {/* Monogram mark */}
                <div className={styles.cert__mark} aria-hidden="true">
                  <span className={styles.cert__abbr}>{cert.abbr}</span>
                  <span className={styles.cert__color_bar} />
                </div>

                {/* Text */}
                <div className={styles.cert__body}>
                  <div className={styles.cert__name_row}>
                    <span className={styles.cert__name}>
                      {isAr ? cert.nameAr : cert.name}
                    </span>
                    <span className={styles.cert__badge}>
                      {isAr ? cert.badge : cert.badgeEn}
                    </span>
                  </div>
                  <span className={styles.cert__desc}>
                    {isAr ? cert.desc : cert.descEn}
                  </span>
                </div>

                {/* Verified checkmark */}
                <div className={styles.cert__verified} aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                </div>

                {/* Hover glow */}
                <span className={styles.cert__glow} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        {/* ── Clients marquee ── */}
        <div className={styles.trust__block} style={{ marginTop: 0 }}>
          <div className={styles.trust__block_header}>
            <span className={styles.trust__block_label}>{t('clients_label')}</span>
            <span className={styles.trust__block_line} aria-hidden="true" />
            <span className={styles.trust__block_sub}>{t('clients_sub')}</span>
          </div>

          <div className={styles.clients__track_wrap} aria-label={isAr ? 'عملاؤنا' : 'Our clients'}>
            {/* Fade masks */}
            <div className={styles.clients__fade_start} aria-hidden="true" />
            <div className={styles.clients__fade_end}   aria-hidden="true" />

            <div className={styles.clients__track}>
              {/* Doubled for seamless loop */}
              {[...CLIENTS, ...CLIENTS].map((client, i) => (
                <div
                  key={`${client.id}-${i}`}
                  className={styles.client__chip}
                  style={{ '--client-color': client.color } as React.CSSProperties}
                  aria-hidden={i >= CLIENTS.length}
                >
                  <span className={styles.client__name}>{client.name}</span>
                  <span className={styles.client__sub}>{client.sub}</span>
                  {client.seasons >= 2 && (
                    <span className={styles.client__seasons} title={isAr ? `${client.seasons} مواسم` : `${client.seasons} seasons`}>
                      {client.seasons}×
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
