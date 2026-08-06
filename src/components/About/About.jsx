import { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { personalInfo } from '../../data/portfolio';
import './About.css';

const INFO_ITEMS = [
  { label: '📍 Lokasi', value: personalInfo.location },
  { label: '🎓 Universitas', value: personalInfo.university },
  { label: '📅 Kelulusan', value: `${personalInfo.graduationYear} (Expected)` },
  { label: '💼 Status', value: personalInfo.status, green: true },
  { label: '📧 Email', value: personalInfo.email, small: true },
  { label: '📱 Phone', value: personalInfo.phone },
];

export default function About() {
  const [imgError, setImgError] = useState(false);
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();

  return (
    <section id="about" aria-label="About me" className="about-section">
      <div className="container">
        <div className="about-grid">

          {/* Photo */}
          <div className="about-photo-wrapper reveal reveal-left" ref={leftRef}>
            <div className="about-photo-frame">
              {!imgError ? (
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="photo-placeholder">👨‍💻</div>
              )}
            </div>
            <div className="about-badge">
              <span className="badge-num">{personalInfo.gpa}</span>
              <span className="badge-txt">GPA / {personalInfo.maxGpa}</span>
            </div>
          </div>

          {/* Content */}
          <div className="about-content reveal reveal-right" ref={rightRef}>
            <div>
              <span className="section-label">About Me</span>
              <h2 className="section-title">Who Am I?</h2>
            </div>

            <div className="about-desc">
              {personalInfo.bio.map((paragraph, i) => (
                <p key={i}>
                  {i === 0 && (
                    <>
                      Saya adalah{' '}
                      <span className="about-highlight">mahasiswa tingkat akhir Teknik Komputer</span>{' '}
                      di {personalInfo.university}, Bandung, dengan fokus pada Software Engineering &amp; Cloud Computing. Passion saya ada di pengembangan web dan membangun solusi software yang berdampak nyata.
                    </>
                  )}
                  {i === 1 && paragraph}
                  {i === 2 && (
                    <>
                      Di luar coding, saya pernah menjadi{' '}
                      <span className="about-highlight">atlet esports profesional</span>{' '}
                      tingkat nasional (PUBG Mobile), yang mengajarkan saya strategic thinking, kepemimpinan, dan mentalitas juara.
                    </>
                  )}
                </p>
              ))}
            </div>

            <div className="about-info-grid">
              {INFO_ITEMS.map((item) => (
                <div className="info-item" key={item.label}>
                  <span className="info-label">{item.label}</span>
                  <span
                    className="info-value"
                    style={{
                      color: item.green ? '#4ade80' : undefined,
                      fontSize: item.small ? '0.8rem' : undefined,
                    }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary" style={{ display: 'inline-flex' }}>
              <span>💬</span> Let&apos;s Talk
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
