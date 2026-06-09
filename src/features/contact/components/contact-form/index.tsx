'use client';

import { useTranslations } from 'next-intl';
import { useState, useRef, useEffect, FormEvent, ChangeEvent } from 'react';
import styles from './style.module.scss';

type FormData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  facility: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const INITIAL: FormData = {
  name: '', company: '', email: '', phone: '',
  facility: '', service: '', message: '',
};

type Option = { value: string; label: string };

export default function ContactFormSection() {
  const t = useTranslations('contact.form');

  const facilityOptions = t.raw('facility_options') as Option[];
  const serviceOptions  = t.raw('service_options')  as Option[];

  const [form, setForm]       = useState<FormData>(INITIAL);
  const [errors, setErrors]   = useState<FormErrors>({});
  const [status, setStatus]   = useState<'idle' | 'loading' | 'success'>('idle');
  const sectionRef            = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const { service } = (e as CustomEvent<{ service: string }>).detail;
      if (service) setForm((prev) => ({ ...prev, service }));
    };
    window.addEventListener('contact-prefill', handler);
    return () => window.removeEventListener('contact-prefill', handler);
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
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setStatus('loading');
    // Simulate API — replace with backend integration
    await new Promise((r) => setTimeout(r, 1400));
    setStatus('success');
    setForm(INITIAL);
    setErrors({});
  };

  const handleReset = () => setStatus('idle');

  return (
    <section
      ref={sectionRef}
      id="contact-form"
      className={`${styles.form_section} ${visible ? styles.form_section_visible : ''}`}
      aria-labelledby="contact-form-title"
    >
      <div className={styles.form_section__container}>
        <header className={styles.form_section__header}>
          <span className={styles.form_section__eyebrow}>{t('eyebrow')}</span>
          <h2 id="contact-form-title" className={styles.form_section__title}>{t('title')}</h2>
          <p className={styles.form_section__subtitle}>{t('subtitle')}</p>
        </header>

        <div className={styles.form_wrap}>
          {status === 'success' ? (
            <div className={styles.success} role="status">
              <div className={styles.success__icon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h3 className={styles.success__title}>{t('success_title')}</h3>
              <p className={styles.success__message}>{t('success_message')}</p>
              <button type="button" className={styles.success__btn} onClick={handleReset}>
                {t('success_cta')}
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.form__row}>
                <Field
                  label={t('field_name')}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t('field_name_placeholder')}
                  error={errors.name}
                  required
                />
                <Field
                  label={t('field_company')}
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder={t('field_company_placeholder')}
                />
              </div>

              <div className={styles.form__row}>
                <Field
                  label={t('field_email')}
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t('field_email_placeholder')}
                  error={errors.email}
                  required
                />
                <Field
                  label={t('field_phone')}
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder={t('field_phone_placeholder')}
                  error={errors.phone}
                  required
                  dir="ltr"
                />
              </div>

              <div className={styles.form__row}>
                <SelectField
                  label={t('field_facility')}
                  name="facility"
                  value={form.facility}
                  onChange={handleChange}
                  placeholder={t('field_facility_placeholder')}
                  options={facilityOptions}
                  error={errors.facility}
                  required
                />
                <SelectField
                  label={t('field_service')}
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  placeholder={t('field_service_placeholder')}
                  options={serviceOptions}
                  error={errors.service}
                  required
                />
              </div>

              <div className={styles.form__field}>
                <label htmlFor="message" className={styles.form__label}>
                  {t('field_message')} <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t('field_message_placeholder')}
                  className={`${styles.form__textarea} ${errors.message ? styles.form__input_error : ''}`}
                  rows={5}
                  required
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <span id="message-error" className={styles.form__error} role="alert">{errors.message}</span>
                )}
              </div>

              <button
                type="submit"
                className={styles.form__submit}
                disabled={status === 'loading'}
                aria-busy={status === 'loading'}
              >
                {status === 'loading' ? (
                  <>
                    <span className={styles.form__spinner} aria-hidden="true" />
                    {t('btn_loading')}
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    {t('btn_submit')}
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  error?: string;
  required?: boolean;
  dir?: string;
};

function Field({ label, name, value, onChange, placeholder, type = 'text', error, required, dir }: FieldProps) {
  return (
    <div className={styles.form__field}>
      <label htmlFor={name} className={styles.form__label}>
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${styles.form__input} ${error ? styles.form__input_error : ''}`}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        dir={dir}
      />
      {error && <span id={`${name}-error`} className={styles.form__error} role="alert">{error}</span>}
    </div>
  );
}

type SelectProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  placeholder: string;
  options: Option[];
  error?: string;
  required?: boolean;
};

function SelectField({ label, name, value, onChange, placeholder, options, error, required }: SelectProps) {
  return (
    <div className={styles.form__field}>
      <label htmlFor={name} className={styles.form__label}>
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`${styles.form__select} ${error ? styles.form__input_error : ''} ${!value ? styles.form__select_placeholder : ''}`}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <span id={`${name}-error`} className={styles.form__error} role="alert">{error}</span>}
    </div>
  );
}
