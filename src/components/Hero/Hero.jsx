import { useState, useEffect } from 'react';
import { personalInfo, stats, typedPhrases, education } from '../../data/portfolio';
import Reveal from '../Reveal/Reveal';
import { IconArrowUpRight, IconMail } from '../Icons/Icons';
import './Hero.css';

const PRIMARY_ROLE = typedPhrases[0];
const ROTATING_ROLES = [
  ...typedPhrases.filter((phrase) => phrase === 'Fullstack Web Developer'),
  ...typedPhrases.filter(
    (phrase) => phrase !== PRIMARY_ROLE && phrase !== 'Fullstack Web Developer'
  ),
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [fading, setFading] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (ROTATING_ROLES.length <= 1) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let intervalId = null;
    let fadeTimerId = null;

    const clearTimers = () => {
      if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
      }
      if (fadeTimerId !== null) {
        clearTimeout(fadeTimerId);
        fadeTimerId = null;
      }
      setFading(false);
    };

    const startRotation = () => {
      clearTimers();
      if (motionQuery.matches) return;

      intervalId = setInterval(() => {
        setFading(true);
        fadeTimerId = setTimeout(() => {
          setRoleIdx((prev) => (prev + 1) % ROTATING_ROLES.length);
          setFading(false);
        }, 220);
      }, 3200);
    };

    startRotation();
    motionQuery.addEventListener('change', startRotation);

    return () => {
      clearTimers();
      motionQuery.removeEventListener('change', startRotation);
    };
  }, []);

  return (
    <section id="hero" aria-label="Hero section" className="hero">
      <div className="container">
        <div className="hero-grid">
          <Reveal className="hero-content">
            <div className="status-pill">
              <span className="pulse-dot" aria-hidden="true" />
              <span>Open to Work &amp; Opportunities</span>
            </div>

            <p className="hero-greeting">Hi, I&apos;m</p>
            <h1 className="hero-name">{personalInfo.name}</h1>

            <div className="hero-role-row">
              <span className="hero-role-primary">{PRIMARY_ROLE}</span>
              <span className="hero-role-sep" aria-hidden="true">/</span>
              <span className="sr-only">{ROTATING_ROLES.join(', ')}</span>
              <span
                className={`hero-role-rotator${fading ? ' is-fading' : ''}`}
                aria-hidden="true"
              >
                {ROTATING_ROLES[roleIdx]}
              </span>
            </div>

            <p className="hero-bio">
              Computer Engineering graduate dari{' '}
              <strong>{personalInfo.university}</strong> yang berspesialisasi di
              hardware, networking, dan digital forensics. Berpengalaman dalam IT
              support, troubleshooting sistem, dan membangun web app untuk instansi
              pemerintahan dan rumah sakit.
            </p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn btn-primary">
                <span>Lihat Projects</span>
                <IconArrowUpRight width={16} height={16} strokeWidth={2.2} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <IconMail width={16} height={16} />
                <span>Hubungi Saya</span>
              </a>
            </div>

            <dl className="hero-stats">
              {stats.map((item) => (
                <div className="stat-box" key={item.label}>
                  <dd className="stat-value">
                    {item.decimals ? item.value.toFixed(item.decimals) : item.value}
                    <span>{item.suffix}</span>
                  </dd>
                  <dt className="stat-label">{item.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="profile-showcase">
            <div className="profile-visual">
              {!imgError ? (
                <img
                  src={personalInfo.photo}
                  alt={`${personalInfo.name} Portrait`}
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="avatar-fallback">
                  <div className="avatar-ring">
                    <div className="avatar-ring-inner">{personalInfo.initials}</div>
                  </div>
                  <div className="avatar-fallback-title">{personalInfo.name}</div>
                  <div className="avatar-fallback-sub">{education.degree}</div>
                </div>
              )}
            </div>

            <div className="profile-meta-bar">
              <div className="profile-meta-left">
                <span>
                  GPA {personalInfo.gpa} / {personalInfo.maxGpa} &bull; {personalInfo.university}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
