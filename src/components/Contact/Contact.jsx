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
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      e.target.reset();
    }, 3000);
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
                className={`btn-primary form-submit${submitted ? ' submitted' : ''}`}
              >
                {submitted ? <><span>✓</span> Pesan Terkirim!</> : <><span>🚀</span> Kirim Pesan</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
