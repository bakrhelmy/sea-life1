'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useState, useRef, useEffect, FormEvent, ChangeEvent } from 'react';
import styles from './style.module.scss';

type FormData = {
  name: string; company: string; email: string;
  phone: string; facility: string; service: string; message: string;
};
type FormErrors = Partial<Record<keyof FormData, string>>;
type Option = { value: string; label: string };

const INITIAL: FormData = {
  name: '', company: '', email: '', phone: '', facility: '', service: '', message: '',
};

const PHONES   = ['01090951434', '01066722597', '01050906678'];
const EMAIL    = 'sealife952@gmail.com';
const WHATSAPP = '201090951434';

const ICONS = {
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.03 4.18 2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
  email: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  location: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  whatsapp: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
};

type Props = { locale: string };

export default function ContactFormSection({ locale }: Props) {
  const t  = useTranslations('contact.form');
  const tm = useTranslations('contact.methods');
  const isAr = locale === 'ar';

  const facilityOptions = t.raw('facility_options') as Option[];
  const serviceOptions  = t.raw('service_options')  as Option[];

  const [form,    setForm]    = useState<FormData>(INITIAL);
  const [errors,  setErrors]  = useState<FormErrors>({});
  const [status,  setStatus]  = useState<'idle' | 'loading' | 'success'>('idle');
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim())    next.name    = t('error_required');
    if (!form.email.trim())   next.email   = t('error_required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t('error_email');
    if (!form.phone.trim())   next.phone   = t('error_required');
    else if (!/^01[0-9]{9}$/.test(form.phone.replace(/\s/g, ''))) next.phone = t('error_phone');
    if (!form.facility)       next.facility = t('error_required');
    if (!form.service)        next.service  = t('error_required');
    if (!form.message.trim()) next.message  = t('error_required');
    return next;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStatus('loading');
    await new Promise(r => setTimeout(r, 1200));
    setStatus('success');
  };

  const Field = ({ name, label, placeholder, type = 'text', required = true }: {
    name: keyof FormData; label: string; placeholder: string; type?: string; required?: boolean;
  }) => (
    <div className={`${styles.field} ${errors[name] ? styles.field_error : ''}`}>
      <label htmlFor={`f-${name}`} className={styles.field__label}>
        {label}{required && <span className={styles.field__req} aria-hidden="true">*</span>}
      </label>
      <input
        id={`f-${name}`} name={name} type={type}
        value={form[name]} onChange={handleChange}
        placeholder={placeholder} autoComplete="off"
        className={styles.field__input}
        aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `err-${name}` : undefined}
      />
      {errors[name] && <span id={`err-${name}`} className={styles.field__err} role="alert">{errors[name]}</span>}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="contact-form"
      className={`${styles.cf} ${visible ? styles.cf_visible : ''}`}
      aria-label={isAr ? 'تواصل معنا' : 'Contact us'}
    >
      <div className={styles.cf__container}>

        {/* ── Left: Form ── */}
        <div className={styles.cf__form_col}>
          <div className={styles.cf__form_header}>
            <span className={styles.cf__eyebrow}>{t('eyebrow')}</span>
            <h2 className={styles.cf__title}>{t('title')}</h2>
            <p className={styles.cf__subtitle}>{t('subtitle')}</p>
          </div>

          {status === 'success' ? (
            <div className={styles.cf__success} role="alert" aria-live="polite">
              <div className={styles.cf__success_icon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h3 className={styles.cf__success_title}>{t('success_title')}</h3>
              <p className={styles.cf__success_msg}>{t('success_message')}</p>
              <button className={styles.cf__success_btn} onClick={() => { setForm(INITIAL); setStatus('idle'); }}>
                {t('success_cta')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.cf__form} noValidate>
              <div className={styles.cf__row}>
                <Field name="name"    label={t('field_name')}    placeholder={t('field_name_placeholder')} />
                <Field name="company" label={t('field_company')} placeholder={t('field_company_placeholder')} required={false} />
              </div>
              <div className={styles.cf__row}>
                <Field name="email" label={t('field_email')} placeholder={t('field_email_placeholder')} type="email" />
                <Field name="phone" label={t('field_phone')} placeholder={t('field_phone_placeholder')} type="tel" />
              </div>
              <div className={styles.cf__row}>
                <div className={`${styles.field} ${errors.facility ? styles.field_error : ''}`}>
                  <label htmlFor="f-facility" className={styles.field__label}>
                    {t('field_facility')}<span className={styles.field__req} aria-hidden="true">*</span>
                  </label>
                  <select id="f-facility" name="facility" value={form.facility}
                    onChange={handleChange} className={styles.field__select}>
                    <option value="">{t('field_facility_placeholder')}</option>
                    {facilityOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  {errors.facility && <span className={styles.field__err} role="alert">{errors.facility}</span>}
                </div>
                <div className={`${styles.field} ${errors.service ? styles.field_error : ''}`}>
                  <label htmlFor="f-service" className={styles.field__label}>
                    {t('field_service')}<span className={styles.field__req} aria-hidden="true">*</span>
                  </label>
                  <select id="f-service" name="service" value={form.service}
                    onChange={handleChange} className={styles.field__select}>
                    <option value="">{t('field_service_placeholder')}</option>
                    {serviceOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  {errors.service && <span className={styles.field__err} role="alert">{errors.service}</span>}
                </div>
              </div>
              <div className={`${styles.field} ${errors.message ? styles.field_error : ''}`}>
                <label htmlFor="f-message" className={styles.field__label}>
                  {t('field_message')}<span className={styles.field__req} aria-hidden="true">*</span>
                </label>
                <textarea id="f-message" name="message" rows={4}
                  value={form.message} onChange={handleChange}
                  placeholder={t('field_message_placeholder')}
                  className={styles.field__textarea}
                  aria-invalid={!!errors.message}/>
                {errors.message && <span className={styles.field__err} role="alert">{errors.message}</span>}
              </div>
              <button type="submit" disabled={status === 'loading'} className={styles.cf__submit}>
                {status === 'loading' ? t('btn_loading') : t('btn_submit')}
              </button>
            </form>
          )}
        </div>

        {/* ── Right: Methods + trust ── */}
        <div className={styles.cf__sidebar}>
          <div className={styles.cf__sidebar_inner}>

            {/* WhatsApp — primary CTA */}
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank" rel="noopener noreferrer"
              className={styles.cf__whatsapp}
            >
              <div className={styles.cf__whatsapp_icon} aria-hidden="true">{ICONS.whatsapp}</div>
              <div>
                <span className={styles.cf__whatsapp_label}>{tm('whatsapp_title')}</span>
                <span className={styles.cf__whatsapp_cta}>{tm('whatsapp_cta')} →</span>
              </div>
            </a>

            {/* Contact methods list */}
            <div className={styles.cf__methods}>
              <div className={styles.cf__method}>
                <div className={styles.cf__method_icon}>{ICONS.phone}</div>
                <div className={styles.cf__method_body}>
                  <span className={styles.cf__method_title}>{tm('phone_title')}</span>
                  <div className={styles.cf__method_links}>
                    {PHONES.map(p => (
                      <a key={p} href={`tel:+20${p.slice(1)}`} className={styles.cf__method_link}>{p}</a>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.cf__method}>
                <div className={styles.cf__method_icon}>{ICONS.email}</div>
                <div className={styles.cf__method_body}>
                  <span className={styles.cf__method_title}>{tm('email_title')}</span>
                  <a href={`mailto:${EMAIL}`} className={styles.cf__method_link}>{EMAIL}</a>
                </div>
              </div>

              <div className={styles.cf__method}>
                <div className={styles.cf__method_icon}>{ICONS.location}</div>
                <div className={styles.cf__method_body}>
                  <span className={styles.cf__method_title}>{tm('office_title')}</span>
                  <span className={styles.cf__method_text}>بنها، القليوبية، مصر</span>
                </div>
              </div>
            </div>

            {/* Response promise */}
            <div className={styles.cf__promise}>
              <div className={styles.cf__promise_icon} aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                </svg>
              </div>
              <p className={styles.cf__promise_text}>
                {isAr ? 'نرد خلال 1–2 يوم عمل على جميع الاستفسارات' : 'We respond within 1–2 business days to all inquiries'}
              </p>
            </div>

            {/* Trust badges */}
            <div className={styles.cf__trust_list}>
              {['ILS Certified', '19+ Projects', '200+ Lifeguards'].map(item => (
                <span key={item} className={styles.cf__trust_badge}>
                  <svg viewBox="0 0 16 16" fill="currentColor" width="9" height="9" aria-hidden="true">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 9H3a1 1 0 110-2h9.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
