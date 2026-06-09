import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import styles from './style.module.scss';

type Props = { locale: string };

export default function TeamPageHero({ locale }: Props) {
  const t = useTranslations('team.page_hero');

  return (
    <section className={styles.hero}>
      <div className={styles.hero__bg}>
        <Image
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&q=75"
          alt="Team hero"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center top' }}
        />
      </div>
      <div className={styles.hero__overlay} />
      <div className={styles.hero__content}>
        <nav className={styles.hero__breadcrumb} aria-label="breadcrumb">
          <Link href={`/${locale}`}>{t('breadcrumb_home')}</Link>
          <span>/</span>
          <span>{t('breadcrumb_current')}</span>
        </nav>
        <h1 className={styles.hero__title}>{t('title')}</h1>
        <p className={styles.hero__subtitle}>{t('subtitle')}</p>
      </div>
    </section>
  );
}
