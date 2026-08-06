import { useScrollReveal } from '../../hooks/useScrollReveal';
import { education } from '../../data/portfolio';
import './Education.css';

export default function Education() {
  const headerRef = useScrollReveal();
  const cardRef = useScrollReveal();

  return (
    <section id="education" aria-label="Education" className="education-section">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="section-label">Background</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">Latar belakang pendidikan formal saya.</p>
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
      </div>
    </section>
  );
}
