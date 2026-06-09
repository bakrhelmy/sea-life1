'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import styles from './style.module.scss';

type Member = { name: string; role: string; qualifications: string[] };

const AVATAR_COLORS = ['#6B0000', '#8B0000', '#7B2D00'];

function Avatar({ name, color }: { name: string; color: string }) {
  const initials = name.replace(/[^a-zA-Zأ-ي ]/g, '').split(' ')
    .filter(w => w.length > 1).slice(0, 2).map(w => w[0]).join('');
  return (
    <div className={styles.avatar} style={{ backgroundColor: color }}>
      <span className={styles.avatar__initials}>{initials}</span>
    </div>
  );
}

function LeaderCard({ member, index }: { member: Member; index: number }) {
  const t = useTranslations('team.leadership');
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.card} ${open ? styles.card__open : ''}`}>
      <div className={styles.card__top}>
        <Avatar name={member.name} color={AVATAR_COLORS[index]} />
        <div className={styles.card__meta}>
          <span className={styles.card__index}>0{index + 1}</span>
          <h3 className={styles.card__name}>{member.name}</h3>
          <span className={styles.card__role}>{member.role}</span>
        </div>
      </div>

      <ul className={styles.card__quals}>
        {member.qualifications.map((q, i) => (
          <li key={i} className={`${styles.card__qual_item} ${!open && i >= 3 ? styles.card__qual_hidden : ''}`}>
            <span className={styles.card__qual_dot} />
            {q}
          </li>
        ))}
      </ul>

      {member.qualifications.length > 3 && (
        <button className={styles.card__toggle} onClick={() => setOpen(!open)}>
          {open ? (
            <><svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd"/></svg>عرض أقل</>
          ) : (
            <><svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/></svg>{t('cv_btn')}</>
          )}
        </button>
      )}
    </div>
  );
}

export default function LeadershipSection() {
  const t = useTranslations('team.leadership');
  const members = t.raw('members') as Member[];

  return (
    <section className={styles.leadership}>
      <div className={styles.leadership__container}>
        <div className={styles.leadership__header}>
          <span className={styles.leadership__label}>{t('label')}</span>
          <h2 className={styles.leadership__title}>{t('title')}</h2>
          <p className={styles.leadership__subtitle}>{t('subtitle')}</p>
        </div>
        <div className={styles.leadership__grid}>
          {members.map((m, i) => <LeaderCard key={i} member={m} index={i} />)}
        </div>
      </div>
    </section>
  );
}
