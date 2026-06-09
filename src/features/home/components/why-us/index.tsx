import { useTranslations } from 'next-intl';
import styles from './style.module.scss';

const ICONS: Record<string, React.ReactNode> = {
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  ),
  academic: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  map: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  ),
};

export default function WhyUsSection() {
  const t = useTranslations('home.why_us');
  const items = t.raw('items') as Array<{ icon: string; title: string; desc: string }>;

  return (
    <section className={styles.why}>
      <div className={styles.why__container}>
        <div className={styles.why__header}>
          <h2 className={styles.why__title}>{t('title')}</h2>
          <p className={styles.why__subtitle}>{t('subtitle')}</p>
        </div>

        <div className={styles.why__grid}>
          {items.map((item, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.card__icon}>
                {ICONS[item.icon]}
              </div>
              <div className={styles.card__body}>
                <h3 className={styles.card__title}>{item.title}</h3>
                <p className={styles.card__desc}>{item.desc}</p>
              </div>
              <span className={styles.card__number}>0{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
