import { personalInfo } from '../../data/portfolio';
import './About.css';

const INFO_ITEMS = [
  { label: 'Lokasi', value: personalInfo.location },
  { label: 'Universitas', value: personalInfo.university },
  { label: 'Kelulusan', value: `${personalInfo.graduationYear} (Expected)` },
  { label: 'Status', value: personalInfo.status, status: true },
  {
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    external: false,
  },
  {
    label: 'Phone',
    value: personalInfo.phoneDisplay,
    href: personalInfo.phone,
    external: true,
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="about-section">
      <div className="container">
        <div className="section-header">
          <h2 id="about-heading" className="section-title">Who Am I?</h2>
        </div>

        <div className="about-layout">
          <div className="about-narrative">
            <div className="about-desc">
              <p>
                <span className="about-highlight">Computer Engineering graduate</span>{' '}
                dari {personalInfo.university} (GPA {personalInfo.gpa}/{personalInfo.maxGpa})
                {' '}yang berspesialisasi di computer hardware, networking, dan digital forensics.
                {' '}Berpengalaman dalam troubleshooting sistem, IT support, serta membangun
                dan men-deploy web application untuk instansi pemerintahan dan rumah sakit.
              </p>
              <p>
                Combines technical support skills with web development ability
                to build reliable internal tools. Terbiasa bekerja di lingkungan
                yang menuntut ketelitian, kolaborasi tim, dan kemampuan
                problem-solving yang kuat.
              </p>
              <p>
                Di luar itu, saya pernah menjadi{' '}
                <span className="about-highlight">atlet esports profesional</span>{' '}
                tingkat nasional (PUBG Mobile), yang mengajarkan saya strategic
                thinking, kepemimpinan, dan mentalitas juara.
              </p>
            </div>

            <div className="about-cta">
              <a href="#contact" className="btn-primary">
                <span>Let&apos;s Talk</span>
              </a>
            </div>
          </div>

          <aside className="about-dossier" aria-label="Profile details">
            <dl className="about-info-list">
              {INFO_ITEMS.map((item) => (
                <div className="info-row" key={item.label}>
                  <dt className="info-label">{item.label}</dt>
                  <dd className="info-value-wrap">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="info-link"
                        {...(item.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className={`info-value${item.status ? ' info-value--status' : ''}`}>
                        {item.value}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
