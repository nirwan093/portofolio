import { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { personalInfo } from '../../data/portfolio';
import './Contact.css';

const CONTACT_LINKS = [
  {
    id: 'email',
    href: `mailto:${personalInfo.email}`,
    icon: '📧',
    label: 'Email',
    value: personalInfo.email,
    external: false,
  },
  {
    id: 'phone',
    href: personalInfo.phone,
    icon: '📱',
    label: 'Phone / WhatsApp',
    value: personalInfo.phoneDisplay,
    external: true,
  },
  {
    id: 'linkedin',
    href: personalInfo.linkedin,
    icon: '💼',
    label: 'LinkedIn',
    value: personalInfo.linkedin.replace('https://', ''),
    external: true,
  },
  {
    id: 'github',
    href: personalInfo.github,
    icon: '🐙',
    label: 'GitHub',
    value: personalInfo.github.replace('https://', ''),
    external: true,
  },
];

export default function Contact() {
  const headerRef = useScrollReveal();
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();
  const [status, setStatus] = useState(''); // '' | 'loading' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.target);
    formData.append('access_key', personalInfo.contactFormKey);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        e.target.reset();
      } else {
        console.error('Error', data);
        setStatus('error');
      }
    } catch (error) {
      console.error('Error', error);
      setStatus('error');
    }

    setTimeout(() => {
      setStatus('');
    }, 5000);
  };

  return (
    <section id="contact" aria-label="Contact" className="contact-section">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let&apos;s Connect!</h2>
          <p className="section-subtitle">Terbuka untuk peluang baru, kolaborasi, dan diskusi menarik.</p>
        </div>

        <div className="contact-grid">
          {/* Left */}
          <div className="contact-info reveal reveal-left" ref={leftRef}>
            <p className="contact-desc">
              Apakah kamu memiliki project menarik, peluang internship, atau sekadar ingin ngobrol tentang teknologi? Jangan ragu untuk menghubungi saya! Saya akan merespons secepat mungkin.
            </p>

            <div className="contact-links">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="contact-link"
                  id={`contact-${link.id}-link`}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <div className="contact-link-icon">{link.icon}</div>
                  <div className="contact-link-info">
                    <strong>{link.label}</strong>
                    <span>{link.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact-form-wrapper reveal reveal-right" ref={rightRef}>
            <div className="form-title">Kirim Pesan</div>
            <form id="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="contact-name">Nama</label>
                  <input type="text" id="contact-name" name="name" placeholder="Nama kamu" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email</label>
                  <input type="email" id="contact-email" name="email" placeholder="email@example.com" required />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="contact-subject">Subjek</label>
                  <input type="text" id="contact-subject" name="subject" placeholder="Tentang apa pesannya?" />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="contact-message">Pesan</label>
                  <textarea id="contact-message" name="message" rows="5" placeholder="Tuliskan pesanmu di sini..." required />
                </div>
              </div>
              <button
                type="submit"
                id="contact-submit-btn"
                className={`btn-primary form-submit ${status === 'success' ? 'submitted' : ''} ${status === 'error' ? 'error' : ''}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <><span>⏳</span> Mengirim...</>
                ) : status === 'success' ? (
                  <><span>✓</span> Pesan Terkirim!</>
                ) : status === 'error' ? (
                  <><span>❌</span> Gagal Mengirim (Cek API Key)</>
                ) : (
                  <><span>🚀</span> Kirim Pesan</>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
