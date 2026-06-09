'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import styles from './style.module.scss';

type TrainingMember = {
  name: string;
  role: string;
  certifications: string[];
  qualifications: string[];
};

const COLORS = ['#6B0000', '#8B0000'];

function Avatar({ name, color }: { name: string; color: string }) {
  const initials = name.replace(/[^a-zA-Zأ-ي ]/g, '').split(' ')
    .filter(w => w.length > 1).slice(0, 2).map(w => w[0]).join('');
  return (
    <div className={styles.avatar} style={{ backgroundColor: color }}>
      <span>{initials}</span>
    </div>
  );
}

function TrainingCard({ member, index }: { member: TrainingMember; index: number }) {
  const t = useTranslations('team.training_team');
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.card} ${open ? styles.card__open : ''}`}>
      <div className={styles.card__top}>
        <Avatar name={member.name} color={COLORS[index % 2]} />
        <div className={styles.card__meta}>
          <h3 className={styles.card__name}>{member.name}</h3>
          <span className={styles.card__role}>{member.role}</span>
        </div>
      </div>

      <div className={styles.card__certs}>
        <span className={styles.card__certs_label}>{t('certifications_label')}</span>
        <div className={styles.card__certs_list}>
          {member.certifications.map((c, i) => (
            <span key={i} className={styles.card__cert}>{c}</span>
          ))}
        </div>
      </div>

      <ul className={styles.card__quals}>
        {member.qualifications.map((q, i) => (
          <li key={i} className={`${styles.card__qual_item} ${!open && i >= 2 ? styles.card__qual_hidden : ''}`}>
            <span className={styles.card__qual_dot} />
            {q}
          </li>
        ))}
      </ul>

      {member.qualifications.length > 2 && (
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

export default function TrainingTeamSection() {
  const t = useTranslations('team.training_team');
  const members = t.raw('members') as TrainingMember[];

  return (
    <section className={styles.training}>
      <div className={styles.training__container}>
        <div className={styles.training__header}>
          <span className={styles.training__label}>{t('label')}</span>
          <h2 className={styles.training__title}>{t('title')}</h2>
          <p className={styles.training__subtitle}>{t('subtitle')}</p>
        </div>
        <div className={styles.training__grid}>
          {members.map((m, i) => <TrainingCard key={i} member={m} index={i} />)}
        </div>
      </div>
    </section>
  );
}
