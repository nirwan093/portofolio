import { experiences } from '../../data/portfolio';
import { stripLeadingEmoji } from '../../utils/text';
import Reveal from '../Reveal/Reveal';
import GlassCard from '../GlassCard/GlassCard';
import { IconTrophy } from '../Icons/Icons';
import './Experience.css';

function ExperienceItem({ exp }) {
  const isEsports = exp.id === 'esports';
  const hasExtras = exp.items.length > 0 || exp.achievements.length > 0;

  return (
    <div className="timeline-entry">
      <span
        className={`timeline-dot${isEsports ? ' timeline-dot--amber' : ''}`}
        aria-hidden="true"
      />
      <GlassCard as="article" className="timeline-item">
        <div className="timeline-grid">
          <div>
            <span className={`timeline-date${isEsports ? ' timeline-date--amber' : ''}`}>
              {exp.period}
            </span>
            <div className="timeline-org">{stripLeadingEmoji(exp.org)}</div>
          </div>

          <div>
            <h3 className="timeline-role">{exp.role}</h3>
            <p className={`timeline-summary${hasExtras ? '' : ' timeline-summary--last'}`}>
              {exp.description}
            </p>

            {exp.items.length > 0 && (
              <ul className="timeline-bullets">
                {exp.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}

            {exp.achievements.length > 0 && (
              <ul className="trophy-tags" aria-label={`Pencapaian untuk ${exp.role}`}>
                {exp.achievements.map((ach, index) => (
                  <li className="trophy-pill" key={index}>
                    <IconTrophy width={13} height={13} />
                    <span>{stripLeadingEmoji(ach)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="section-eyebrow">04 / Journey</div>
            <h2 id="experience-heading" className="section-title">Experience</h2>
            <p className="section-subtitle">
              Pengalaman kerja, organisasi, dan pencapaian profesional saya.
            </p>
          </div>
        </Reveal>

        <div className="timeline">
          {experiences.map((exp) => (
            <ExperienceItem key={exp.id} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}
