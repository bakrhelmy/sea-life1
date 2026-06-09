import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import styles from './style.module.scss';

type Props = { locale: string };

export default function EmergencySection({ locale }: Props) {
  const t = useTranslations('home.emergency');
  const items = t.raw('items') as Array<{ label: string; desc: string }>;

  return (
    <section className={styles.emergency}>
      <div className={styles.emergency__container}>

        {/* Left — image */}
        <div className={styles.emergency__visual}>
          <div className={styles.emergency__img_wrap}>
            <Image
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=80"
              alt="Emergency team"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
          <div className={styles.emergency__badge}>
            <span className={styles.emergency__badge_icon}>✓</span>
            <div>
              <strong>{t('badge')}</strong>
              <small>International Life Saving Federation</small>
            </div>
          </div>
        </div>

        {/* Right — content */}
        <div className={styles.emergency__content}>
          <h2 className={styles.emergency__title}>{t('title')}</h2>
          <p className={styles.emergency__subtitle}>{t('subtitle')}</p>

          <ul className={styles.emergency__list}>
            {items.map((item, i) => (
              <li key={i} className={styles.emergency__item}>
                <span className={styles.emergency__check}>
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <div className={styles.emergency__item_body}>
                  <span className={styles.emergency__item_label}>{item.label}</span>
                  <span className={styles.emergency__item_desc}>{item.desc}</span>
                </div>
              </li>
            ))}
          </ul>

          <Link href={`/${locale}/services`} className={styles.emergency__cta}>
            {t('cta')}
          </Link>
        </div>

      </div>
    </section>
  );
}
