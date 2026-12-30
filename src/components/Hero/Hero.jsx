import { useState } from 'react';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { personalInfo, stats, typedPhrases } from '../../data/portfolio';
import { IconMail } from '../Icons/Icons';
import './Hero.css';

export default function Hero() {
  const displayText = useTypingEffect();
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" aria-label="Hero section" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              <span>Open to Work &amp; Opportunities</span>
            </div>

            <h1 className="hero-name">
              <span className="hero-greeting">Hi, I&apos;m </span>
              <span className="hero-fullname">{personalInfo.name}</span>
            </h1>

            <div className="hero-role-bar">
              <span className="sr-only">{typedPhrases.join(', ')}</span>
              <span className="hero-role-live" aria-hidden="true">
                {displayText}
              </span>
            </div>

            <p className="hero-desc">
              Computer Engineering graduate dari{' '}
              <strong className="hero-highlight">{personalInfo.university}</strong>{' '}
              yang berspesialisasi di hardware, networking, dan digital forensics.
              Berpengalaman dalam IT support, troubleshooting sistem, dan membangun web app
              untuk instansi pemerintahan dan rumah sakit.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                <span>Lihat Projects</span>
              </a>
              <a href="#contact" className="btn-secondary">
                <IconMail width={17} height={17} />
                <span>Hubungi Saya</span>
              </a>
            </div>

            <dl className="hero-stats">
              {stats.map((s) => (
                <div className="stat-item" key={s.label}>
                  <dt className="stat-label">{s.label}</dt>
                  <dd className="stat-number">
                    {s.decimals ? s.value.toFixed(s.decimals) : s.value}
                    {s.suffix}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-visual">
            <figure className="hero-portrait-frame">
              <div className="hero-portrait-media">
                {!imgError ? (
                  <img
                    src={personalInfo.photo}
                    alt={`${personalInfo.name} - IT Support Specialist`}
                    className="hero-photo"
                    width="420"
                    height="525"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="hero-photo-placeholder">{personalInfo.initials}</div>
                )}
              </div>
              <figcaption className="hero-portrait-caption">
                <span className="hero-caption-primary">React.js (Advanced)</span>
                <span className="hero-caption-secondary">
                  GPA {personalInfo.gpa} / {personalInfo.maxGpa}, {personalInfo.university}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
