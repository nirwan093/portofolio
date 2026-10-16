import { useScrollReveal } from '../../hooks/useScrollReveal';
import { personalInfo } from '../../data/portfolio';
import './About.css';

const INFO_ITEMS = [
  { label: '📍 Lokasi', value: personalInfo.location },
  { label: '🎓 Universitas', value: personalInfo.university },
  { label: '📅 Kelulusan', value: `${personalInfo.graduationYear} (Expected)` },
  { label: '💼 Status', value: personalInfo.status, green: true },
  { label: '📧 Email', value: personalInfo.email, small: true },
  { label: '📱 Phone', value: personalInfo.phoneDisplay },
];

export default function About() {
  const contentRef = useScrollReveal();

  return (
    <section id="about" aria-label="About me" className="about-section">
      <div className="container">
        <div className="about-fullwidth reveal" ref={contentRef}>

          {/* Header */}
          <div className="about-header">
            <span className="section-label">About Me</span>
            <h2 className="section-title">Who Am I?</h2>
          </div>

          {/* Bio */}
          <div className="about-desc">
            {personalInfo.bio.map((paragraph, i) => (
              <p key={i}>
                {i === 0 && (
                  <>
                    <span className="about-highlight">Computer Engineering graduate</span>{' '}
                    dari {personalInfo.university} (GPA {personalInfo.gpa}/{personalInfo.maxGpa})
                    {' '}yang berspesialisasi di computer hardware, networking, dan digital forensics.
                    {' '}Berpengalaman dalam troubleshooting sistem, IT support, serta membangun
                    dan men-deploy web application untuk instansi pemerintahan dan rumah sakit.
                  </>
                )}
                {i === 1 && (
                  <>
                    Combines technical support skills with web development ability
                    to build reliable internal tools. Terbiasa bekerja di lingkungan
                    yang menuntut ketelitian, kolaborasi tim, dan kemampuan
                    problem-solving yang kuat.
                  </>
                )}
                {i === 2 && (
                  <>
                    Di luar itu, saya pernah menjadi{' '}
                    <span className="about-highlight">atlet esports profesional</span>{' '}
                    tingkat nasional (PUBG Mobile), yang mengajarkan saya strategic
                    thinking, kepemimpinan, dan mentalitas juara.
                  </>
                )}
              </p>
            ))}
          </div>

          {/* Info Grid */}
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
    </section>
  );
}
