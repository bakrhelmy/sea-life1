import { useTranslations } from 'next-intl';
import styles from './style.module.scss';

export default function TeamCertifications() {
  const t = useTranslations('team.certifications');
  const items = t.raw('items') as Array<{ name: string; full: string; color: string }>;

  return (
    <section className={styles.certs}>
      <div className={styles.certs__container}>
        <div className={styles.certs__header}>
          <span className={styles.certs__label}>{t('label')}</span>
          <h2 className={styles.certs__title}>{t('title')}</h2>
        </div>
        <div className={styles.certs__grid}>
          {items.map((item, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.card__avatar} style={{ backgroundColor: item.color }}>
                {item.name.slice(0, 3).toUpperCase()}
              </div>
              <div className={styles.card__body}>
                <span className={styles.card__name}>{item.name}</span>
                <span className={styles.card__full}>{item.full}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
