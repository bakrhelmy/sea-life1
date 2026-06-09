import { useTranslations } from 'next-intl';
import Link from 'next/link';
import styles from './style.module.scss';

const ICONS: Record<string, React.ReactNode> = {
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  certificate: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M9 22l3-3 3 3V15.46a6 6 0 10-6 0V22z" />
    </svg>
  ),
  'first-aid': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3M3 16v3a2 2 0 002 2h3m8 0h3a2 2 0 002-2v-3" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  ),
  tools: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
    </svg>
  ),
};

type Props = { locale: string };

export default function ServicesPreview({ locale }: Props) {
  const t = useTranslations('home.services_preview');
  const items = t.raw('items') as Array<{ icon: string; title: string; desc: string }>;

  return (
    <section className={styles.services}>
      <div className={styles.services__container}>
        <div className={styles.services__header}>
          <h2 className={styles.services__title}>{t('title')}</h2>
          <p className={styles.services__subtitle}>{t('subtitle')}</p>
        </div>

        <div className={styles.services__grid}>
          {items.map((item, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.card__icon}>
                {ICONS[item.icon]}
              </div>
              <h3 className={styles.card__title}>{item.title}</h3>
              <p className={styles.card__desc}>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.services__cta}>
          <Link href={`/${locale}/services`} className={styles.services__btn}>
            {t('cta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
