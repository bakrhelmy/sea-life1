import { useTranslations } from 'next-intl';
import Link from 'next/link';
import styles from './style.module.scss';

type Props = { locale: string };

export default function ProjectsPreview({ locale }: Props) {
  const t = useTranslations('home.projects_preview');
  const items = t.raw('items') as Array<{ name: string; location: string; year: string }>;

  const BG_IMAGES = [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=70',
    'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=70',
    'https://images.unsplash.com/photo-1455264745730-cb3b76250ae8?w=800&q=70',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=70',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=70',
    'https://images.unsplash.com/photo-1602002418082-dd4a3f5b2f0c?w=800&q=70',
  ];

  return (
    <section className={styles.projects}>
      <div className={styles.projects__container}>
        <div className={styles.projects__header}>
          <h2 className={styles.projects__title}>{t('title')}</h2>
          <p className={styles.projects__subtitle}>{t('subtitle')}</p>
        </div>

        <div className={styles.projects__grid}>
          {items.map((item, i) => (
            <div
              key={i}
              className={styles.card}
              style={{ backgroundImage: `url(${BG_IMAGES[i % BG_IMAGES.length]})` }}
            >
              <div className={styles.card__overlay} />
              <div className={styles.card__content}>
                <span className={styles.card__year}>{item.year}</span>
                <h3 className={styles.card__name}>{item.name}</h3>
                <p className={styles.card__location}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.projects__cta}>
          <Link href={`/${locale}/projects`} className={styles.projects__btn}>
            {t('cta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
