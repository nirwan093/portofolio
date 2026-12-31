import { personalInfo } from '../../data/portfolio';
import Reveal from '../Reveal/Reveal';
import GlassCard from '../GlassCard/GlassCard';
import { IconArrowUpRight, IconCopy, IconTrophy } from '../Icons/Icons';
import './About.css';

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below when clipboard permission is restricted
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export default function About({ onToast }) {
  const handleCopy = async (text) => {
    const copied = await copyText(text);
    if (onToast) {
      onToast(copied ? `Disalin: ${text}` : `Salin manual: ${text}`);
    }
  };

  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="section-eyebrow">01 / Profile</div>
            <h2 id="about-heading" className="section-title">Who Am I?</h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <GlassCard className="about-story">
            <div>
              <p>
                <strong>Computer Engineering graduate</strong> dari{' '}
                {personalInfo.university} (GPA {personalInfo.gpa}/{personalInfo.maxGpa})
                {' '}yang berspesialisasi di computer hardware, networking, dan digital
                forensics. Berpengalaman dalam troubleshooting sistem, IT support, serta
                membangun dan men-deploy web application untuk instansi pemerintahan dan
                rumah sakit.
              </p>
              <p>
                Combines technical support skills with web development ability to build
                reliable internal tools. Terbiasa bekerja di lingkungan yang menuntut
                ketelitian, kolaborasi tim, dan kemampuan problem-solving yang kuat.
              </p>

              <div className="esports-callout">
                <div className="esports-icon" aria-hidden="true">
                  <IconTrophy width={20} height={20} />
                </div>
                <p>
                  Di luar itu, saya pernah menjadi <strong>atlet esports profesional</strong>{' '}
                  tingkat nasional (PUBG Mobile), yang mengajarkan saya{' '}
                  <em>strategic thinking</em>, kepemimpinan, dan mentalitas juara.
                </p>
              </div>
            </div>

            <div>
              <a href="#contact" className="btn btn-primary">
                <span>Let&apos;s Talk</span>
                <IconArrowUpRight width={15} height={15} strokeWidth={2.2} />
              </a>
            </div>
          </GlassCard>

          <GlassCard as="aside" className="dossier-card" aria-label="Profile details">
            <div className="dossier-header">
              <span className="dossier-title">System.Profile_Info</span>
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <dl className="dossier-list">
              <div className="dossier-row">
                <dt className="dossier-label">Lokasi</dt>
                <dd className="dossier-value">{personalInfo.location}</dd>
              </div>

              <div className="dossier-row">
                <dt className="dossier-label">Universitas</dt>
                <dd className="dossier-value">{personalInfo.university}</dd>
              </div>

              <div className="dossier-row">
                <dt className="dossier-label">Kelulusan</dt>
                <dd className="dossier-value">{personalInfo.graduationYear}</dd>
              </div>

              <div className="dossier-row">
                <dt className="dossier-label">Status</dt>
                <dd className="dossier-value">
                  <span className="status-badge-inline">
                    <span className="pulse-dot status-dot-sm" aria-hidden="true" />
                    <span>{personalInfo.status}</span>
                  </span>
                </dd>
              </div>

              <div className="dossier-row">
                <dt className="dossier-label">Email</dt>
                <dd className="dossier-value">
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                  <button
                    type="button"
                    className="copy-mini-btn"
                    title="Salin Email"
                    aria-label="Salin Email"
                    onClick={() => handleCopy(personalInfo.email)}
                  >
                    <IconCopy width={13} height={13} />
                  </button>
                </dd>
              </div>

              <div className="dossier-row">
                <dt className="dossier-label">Phone</dt>
                <dd className="dossier-value">
                  <a
                    href={personalInfo.phone}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {personalInfo.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    className="copy-mini-btn"
                    title="Salin Nomor"
                    aria-label="Salin Nomor"
                    onClick={() => handleCopy(personalInfo.phoneDisplay)}
                  >
                    <IconCopy width={13} height={13} />
                  </button>
                </dd>
              </div>
            </dl>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
