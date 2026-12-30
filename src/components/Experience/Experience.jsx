import { experiences } from '../../data/portfolio';
import { stripLeadingEmoji } from '../../utils/text';
import './Experience.css';

function ExperienceRow({ exp }) {
  return (
    <article className="exp-row">
      <div className="exp-meta">
        <span className="exp-period">{exp.period}</span>
        <span className="exp-org">{stripLeadingEmoji(exp.org)}</span>
      </div>

      <div className="exp-body">
        <h3 className="exp-role">{exp.role}</h3>
        <p className="exp-desc">{exp.description}</p>

        {exp.items.length > 0 && (
          <ul className="exp-items">
            {exp.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}

        {exp.achievements.length > 0 && (
          <ul className="achievement-tags" aria-label={`Achievements for ${exp.role}`}>
            {exp.achievements.map((ach, index) => (
              <li className="achievement-tag" key={index}>
                {stripLeadingEmoji(ach)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="experience-section">
      <div className="container">
        <div className="section-header">
          <h2 id="experience-heading" className="section-title">Experience</h2>
          <p className="section-subtitle">
            Pengalaman kerja, organisasi, dan pencapaian profesional saya.
          </p>
        </div>

        <div className="exp-ledger">
          {experiences.map((exp) => (
            <ExperienceRow key={exp.id} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}
