import { useTranslations } from 'next-intl';
import Link from 'next/link';
import styles from './style.module.scss';

type Props = { locale: string };

export default function TeamCta({ locale }: Props) {
  const t = useTranslations('team.cta');
  return (
    <section className={styles.cta}>
      <div className={styles.cta__container}>
        <h2 className={styles.cta__title}>{t('title')}</h2>
        <p className={styles.cta__subtitle}>{t('subtitle')}</p>
        <Link href={`/${locale}/contact`} className={styles.cta__btn}>{t('btn')}</Link>
      </div>
    </section>
  );
}
