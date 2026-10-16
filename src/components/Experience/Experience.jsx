import { useScrollReveal } from '../../hooks/useScrollReveal';
import { experiences } from '../../data/portfolio';
import './Experience.css';

function TimelineItem({ exp, delay }) {
  const ref = useScrollReveal();

  return (
    <div
      className="timeline-item reveal"
      ref={ref}
      style={{ transitionDelay: `${delay * 120}ms` }}
    >
      <div className="timeline-dot" aria-hidden="true" />
      <div className="timeline-card">
        <div className="timeline-header">
          <span className="timeline-role">{exp.role}</span>
          <span className="timeline-period">{exp.period}</span>
        </div>
        <div className="timeline-org">{exp.org}</div>
        <div className="timeline-desc">
          {exp.description}
          {exp.items.length > 0 && (
            <ul>
              {exp.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </div>
        {exp.achievements.length > 0 && (
          <div className="achievement-tags">
            {exp.achievements.map((ach, i) => (
              <span className="achievement-tag" key={i}>{ach}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const headerRef = useScrollReveal();

  return (
    <section id="experience" aria-label="Experience" className="experience-section">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="section-label">Journey</span>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">Pengalaman kerja, organisasi, dan pencapaian profesional saya.</p>
        </div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.id} exp={exp} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
