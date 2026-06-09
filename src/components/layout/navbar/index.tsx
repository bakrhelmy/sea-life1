'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import styles from './style.module.scss';

type Props = { locale: string };

export default function Navbar({ locale }: Props) {
  const t        = useTranslations('nav');
  const router   = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAr = locale === 'ar';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const links = [
    { href: '/',         label: t('home') },
    { href: '/about',    label: t('about') },
    { href: '/team',     label: t('team') },
    { href: '/services', label: t('services') },
    { href: '/projects', label: t('projects') },
    { href: '/contact',  label: t('contact') },
  ];

  const switchLocale = () => {
    const newLocale = isAr ? 'en' : 'ar';
    const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  const isActive = (href: string) => {
    const full = `/${locale}${href === '/' ? '' : href}`;
    return href === '/' ? pathname === `/${locale}` || pathname === `/${locale}/` : pathname.startsWith(full);
  };

  return (
    <nav
      className={`${styles.navbar} ${scrolled ? styles.navbar__scrolled : ''} ${menuOpen ? styles.navbar__menu_open : ''}`}
      role="navigation"
      aria-label={isAr ? 'القائمة الرئيسية' : 'Main navigation'}
    >
      <div className={styles.navbar__container}>

        {/* Logo */}
        <Link href={`/${locale}`} className={styles.navbar__logo} aria-label="Sea Life — Home">
          <Image
            src="/images/logo.png"
            alt="Sea Life"
            width={52}
            height={52}
            priority
            className={styles.navbar__logo_img}
          />
          <div className={styles.navbar__logo_text}>
            <span className={styles.navbar__logo_name}>Sea Life</span>
            <span className={styles.navbar__logo_tagline}>{isAr ? 'للإنقاذ والسلامة المائية' : 'Water Safety'}</span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className={styles.navbar__links} role="list">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={`/${locale}${link.href}`}
                className={`${styles.navbar__link} ${isActive(link.href) ? styles.navbar__link_active : ''}`}
              >
                {link.label}
                <span className={styles.navbar__link_dot} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className={styles.navbar__actions}>
          {/* Emergency phone */}
          <a
            href="tel:01090951434"
            className={styles.navbar__phone}
            aria-label={isAr ? 'اتصل بنا' : 'Call us'}
          >
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" width="14" height="14">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.773-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
            </svg>
            <span>01090951434</span>
          </a>

          {/* Language toggle */}
          <button
            onClick={switchLocale}
            className={styles.navbar__lang}
            aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            {isAr ? 'EN' : 'AR'}
          </button>

          {/* CTA */}
          <Link href={`/${locale}/contact`} className={styles.navbar__cta}>
            {isAr ? 'تواصل معنا' : 'Contact Us'}
          </Link>

          {/* Hamburger */}
          <button
            className={`${styles.navbar__hamburger} ${menuOpen ? styles.navbar__hamburger_open : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`${styles.navbar__mobile} ${menuOpen ? styles.navbar__mobile_open : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul role="list">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={`/${locale}${link.href}`}
                className={`${styles.navbar__mobile_link} ${isActive(link.href) ? styles.navbar__mobile_link_active : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href="tel:01090951434" className={styles.navbar__mobile_phone}>
          <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.773-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
          </svg>
          01090951434
        </a>
      </div>
    </nav>
  );
}
