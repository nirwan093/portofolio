import { useState } from 'react';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { personalInfo, stats } from '../../data/portfolio';
import './Hero.css';

export default function Hero() {
  const displayText = useTypingEffect();
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" aria-label="Hero section" className="hero-section">
      <div className="container">
        <div className="hero-grid">

          {/* ── Left: Text Content ── */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="dot" />
              Open to Work &amp; Opportunities
            </div>

            <h1 className="hero-name">
              Hi, I&apos;m<br />
              <span>{personalInfo.name}</span>
            </h1>

            <div className="hero-title-wrapper">
              <span className="prefix">~/me $</span>
              <span className="typed-display">{displayText}</span>
              <span className="cursor" aria-hidden="true" />
            </div>

            <p className="hero-desc">
              Computer Engineering graduate dari{' '}
              <strong className="highlight">{personalInfo.university}</strong>{' '}
              yang berspesialisasi di hardware, networking, dan digital forensics.
              Berpengalaman dalam IT support, troubleshooting sistem, dan membangun web app
              untuk instansi pemerintahan dan rumah sakit.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                <span>🚀</span> Lihat Projects
              </a>
              <a href="#contact" className="btn-secondary">
                <span>📩</span> Hubungi Saya
              </a>
            </div>

            <div className="hero-stats">
              {stats.map((s) => (
                <div className="stat-item" key={s.label}>
                  <span className="stat-number">
                    {s.decimals
                      ? s.value.toFixed(s.decimals)
                      : s.value}
                    {s.suffix}
                  </span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Photo Visual ── */}
          <div className="hero-visual">
            <div className="hero-photo-container">
              <div className="hero-photo-ring" aria-hidden="true" />
              <div className="hero-photo-ring-inner" aria-hidden="true" />
              {!imgError ? (
                <img
                  src={personalInfo.photo}
                  alt={`${personalInfo.name} - IT Support Specialist`}
                  className="hero-photo"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="hero-photo-placeholder">{personalInfo.initials}</div>
              )}
            </div>

            {/* Floating cards */}
            <div className="hero-float-card float-card-1">
              <div className="float-icon">⚛️</div>
              <div className="float-info">
                <strong>React.js</strong>
                <span>Advanced</span>
              </div>
            </div>

            <div className="hero-float-card float-card-2">
              <div className="float-icon">🎓</div>
              <div className="float-info">
                <strong>GPA {personalInfo.gpa} / {personalInfo.maxGpa}</strong>
                <span>{personalInfo.university}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
