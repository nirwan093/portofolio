import { useState, useRef, useEffect } from 'react';
import { personalInfo } from '../../data/portfolio';
import Reveal from '../Reveal/Reveal';
import GlassCard from '../GlassCard/GlassCard';
import {
  IconMail,
  IconPhone,
  IconLinkedin,
  IconGithub,
  IconArrowUpRight,
  IconSend,
  IconCheck,
  IconAlert,
} from '../Icons/Icons';
import './Contact.css';

const CONTACT_CHANNELS = [
  {
    id: 'email',
    href: `mailto:${personalInfo.email}`,
    Icon: IconMail,
    tone: 'primary',
    label: 'Email',
    value: personalInfo.email,
    external: false,
  },
  {
    id: 'phone',
    href: personalInfo.phone,
    Icon: IconPhone,
    tone: 'emerald',
    label: 'Phone / WhatsApp',
    value: personalInfo.phoneDisplay,
    external: true,
  },
  {
    id: 'linkedin',
    href: personalInfo.linkedin,
    Icon: IconLinkedin,
    tone: 'secondary',
    label: 'LinkedIn',
    value: personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
    external: true,
  },
  {
    id: 'github',
    href: personalInfo.github,
    Icon: IconGithub,
    tone: 'neutral',
    label: 'GitHub',
    value: personalInfo.github.replace(/^https?:\/\//, ''),
    external: true,
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ onToast }) {
  const [status, setStatus] = useState(''); // '' | 'loading' | 'success' | 'error'
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const clearFieldError = (fieldName) => {
    setErrors((prev) => {
      if (!prev[fieldName]) return prev;
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
    if (status === 'error') setStatus('');
  };

  const validateForm = (formElement) => {
    const formData = new FormData(formElement);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const nextErrors = {};
    if (!name) {
      nextErrors.name = 'Mohon isi nama Anda.';
    }
    if (!email) {
      nextErrors.email = 'Mohon isi alamat email Anda.';
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = 'Format alamat email belum valid.';
    }
    if (!message) {
      nextErrors.message = 'Mohon tuliskan pesan Anda terlebih dahulu.';
    }

    return { nextErrors, formData };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    const { nextErrors, formData } = validateForm(event.currentTarget);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('');
      const firstInvalidName = Object.keys(nextErrors)[0];
      const firstInvalidEl = formRef.current?.querySelector(`[name="${firstInvalidName}"]`);
      firstInvalidEl?.focus();
      return;
    }

    setErrors({});
    setStatus('loading');
    formData.append('access_key', personalInfo.contactFormKey);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        formRef.current?.reset();
        if (onToast) {
          onToast('Pesan berhasil dikirim! Saya akan membalas secepatnya.');
        }
        resetTimerRef.current = setTimeout(() => {
          setStatus('');
        }, 8000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="section-eyebrow">06 / Contact</div>
            <h2 id="contact-heading" className="section-title">Let&apos;s Connect!</h2>
            <p className="section-subtitle">
              Terbuka untuk peluang baru, kolaborasi, dan diskusi menarik.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <p className="contact-intro">
              Apakah kamu memiliki project menarik, peluang internship, atau sekadar ingin
              ngobrol tentang teknologi? Jangan ragu untuk menghubungi saya! Saya akan
              merespons secepat mungkin.
            </p>

            <div className="contact-channels">
              {CONTACT_CHANNELS.map((channel) => {
                const Icon = channel.Icon;
                const iconClass =
                  channel.tone === 'primary'
                    ? 'channel-icon'
                    : `channel-icon channel-icon--${channel.tone}`;

                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    className="channel-card"
                    id={`contact-${channel.id}-link`}
                    {...(channel.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <div className="channel-left">
                      <div className={iconClass} aria-hidden="true">
                        <Icon width={18} height={18} />
                      </div>
                      <div className="channel-text">
                        <span className="channel-label">{channel.label}</span>
                        <span className="channel-val">{channel.value}</span>
                      </div>
                    </div>
                    <IconArrowUpRight className="channel-arrow" width={16} height={16} />
                  </a>
                );
              })}
            </div>
          </Reveal>

          <GlassCard className="contact-form-card">
            <h3>Kirim Pesan</h3>
            <form ref={formRef} id="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="contact-name">
                    Nama <span aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    className="form-control"
                    autoComplete="name"
                    placeholder="Nama kamu"
                    required
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    onChange={() => clearFieldError('name')}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="field-error" role="alert">
                      <IconAlert width={15} height={15} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    className="form-control"
                    autoComplete="email"
                    placeholder="email@example.com"
                    required
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    onChange={() => clearFieldError('email')}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="field-error" role="alert">
                      <IconAlert width={15} height={15} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subjek</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  className="form-control"
                  placeholder="Tentang apa pesannya?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Pesan <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  className="form-control"
                  placeholder="Tuliskan pesanmu di sini..."
                  required
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  onChange={() => clearFieldError('message')}
                />
                {errors.message && (
                  <p id="contact-message-error" className="field-error" role="alert">
                    <IconAlert width={15} height={15} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                id="contact-submit-btn"
                className={`btn btn-primary btn-submit-full${status === 'success' ? ' submitted' : ''}${status === 'error' ? ' error' : ''}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <span>Mengirim...</span>
                ) : status === 'success' ? (
                  <>
                    <IconCheck width={17} height={17} />
                    <span>Pesan Terkirim!</span>
                  </>
                ) : status === 'error' ? (
                  <>
                    <IconAlert width={17} height={17} />
                    <span>Gagal Mengirim</span>
                  </>
                ) : (
                  <>
                    <span>Kirim Pesan</span>
                    <IconSend width={16} height={16} />
                  </>
                )}
              </button>

              <div className="form-status-region" aria-live="polite" role="status">
                {status === 'success' && (
                  <p className="form-feedback form-feedback--success">
                    <IconCheck width={16} height={16} />
                    <span>Pesan Anda sudah diterima. Saya akan membalas secepatnya.</span>
                  </p>
                )}
                {status === 'error' && (
                  <p className="form-feedback form-feedback--error" role="alert">
                    <IconAlert width={16} height={16} />
                    <span>
                      Pengiriman gagal. Silakan coba lagi atau hubungi langsung via{' '}
                      <a href={`mailto:${personalInfo.email}`}>Email</a> atau{' '}
                      <a
                        href={personalInfo.phone}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp
                      </a>
                      .
                    </span>
                  </p>
                )}
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
