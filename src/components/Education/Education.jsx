import { education, forensicsCourse, personalInfo } from '../../data/portfolio';
import Reveal from '../Reveal/Reveal';
import GlassCard from '../GlassCard/GlassCard';
import { IconGraduation, IconSearch } from '../Icons/Icons';
import './Education.css';

const GPA_PERCENT = Math.min(
  100,
  Math.max(0, (Number(personalInfo.gpa) / Number(personalInfo.maxGpa)) * 100)
);

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="section-eyebrow">05 / Academic</div>
            <h2 id="education-heading" className="section-title">Education</h2>
            <p className="section-subtitle">
              Latar belakang pendidikan formal dan pencapaian akademik saya.
            </p>
          </div>
        </Reveal>

        <div className="edu-grid">
          <GlassCard as="article" className="edu-card">
            <div className="edu-top">
              <div className="edu-title-wrap">
                <div className="edu-icon" aria-hidden="true">
                  <IconGraduation width={22} height={22} />
                </div>
                <div>
                  <h3>{education.university}</h3>
                  <div className="edu-degree">{education.degree}</div>
                  <div className="edu-period">{education.period}</div>
                </div>
              </div>
            </div>

            <dl className="edu-meta-list">
              {education.details.map((detail) => (
                <div className="edu-meta-row" key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>
                    {detail.value}
                    {detail.label === 'GPA' && (
                      <div className="gpa-bar-wrap" aria-hidden="true">
                        <div
                          className="gpa-bar-fill"
                          style={{ width: `${GPA_PERCENT.toFixed(2)}%` }}
                        />
                      </div>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </GlassCard>

          <GlassCard as="article" className="edu-card">
            <div className="edu-top">
              <div className="edu-title-wrap">
                <div className="edu-icon edu-icon--emerald" aria-hidden="true">
                  <IconSearch width={22} height={22} />
                </div>
                <div>
                  <h3>{forensicsCourse.title}</h3>
                  <div className="edu-period">
                    {forensicsCourse.institution} / {forensicsCourse.period}
                  </div>
                </div>
              </div>
              <span className="grade-badge">{forensicsCourse.grade}</span>
            </div>

            <ul className="timeline-bullets">
              {forensicsCourse.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
