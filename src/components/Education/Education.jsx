import { useScrollReveal } from '../../hooks/useScrollReveal';
import { education, forensicsCourse } from '../../data/portfolio';
import './Education.css';

export default function Education() {
  const headerRef = useScrollReveal();
  const cardRef = useScrollReveal();
  const forensicsRef = useScrollReveal();

  return (
    <section id="education" aria-label="Education" className="education-section">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="section-label">Background</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">Latar belakang pendidikan formal dan pencapaian akademik saya.</p>
        </div>

        <div className="edu-card reveal" ref={cardRef}>
          <div className="edu-icon">{education.icon}</div>
          <div>
            <div className="edu-university">{education.university}</div>
            <div className="edu-degree">{education.degree}</div>
            <div className="edu-period">{education.period}</div>
            <div className="edu-details">
              {education.details.map((d) => (
                <span className="edu-detail-chip" key={d.label}>
                  {d.label}: <strong>{d.value}</strong>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Digital Forensics Coursework Card */}
        <div className="forensics-card reveal" ref={forensicsRef}>
          <div className="forensics-card-header">
            <div className="forensics-card-title-wrap">
              <span className="forensics-icon">🔍</span>
              <div>
                <div className="forensics-title">{forensicsCourse.title}</div>
                <div className="forensics-meta">{forensicsCourse.institution} &nbsp;·&nbsp; {forensicsCourse.period}</div>
              </div>
            </div>
            <span className="forensics-grade-badge">{forensicsCourse.grade}</span>
          </div>
          <ul className="forensics-highlights">
            {forensicsCourse.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
