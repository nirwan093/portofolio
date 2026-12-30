import { education, forensicsCourse } from '../../data/portfolio';
import { IconGraduation, IconSearch } from '../Icons/Icons';
import './Education.css';

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="education-section">
      <div className="container">
        <div className="section-header">
          <h2 id="education-heading" className="section-title">Education</h2>
          <p className="section-subtitle">
            Latar belakang pendidikan formal dan pencapaian akademik saya.
          </p>
        </div>

        <div className="education-grid">
          <article className="edu-card">
            <div className="edu-card-top">
              <div className="edu-heading-row">
                <span className="edu-icon-badge" aria-hidden="true">
                  <IconGraduation width={18} height={18} />
                </span>
                <h3 className="edu-university">{education.university}</h3>
              </div>
              <p className="edu-degree">{education.degree}</p>
              <p className="edu-period">{education.period}</p>
            </div>

            <dl className="edu-details">
              {education.details.map((d) => (
                <div className="edu-detail-row" key={d.label}>
                  <dt className="edu-detail-label">{d.label}</dt>
                  <dd className="edu-detail-value">{d.value}</dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="forensics-card">
            <div className="forensics-card-header">
              <div className="forensics-heading-group">
                <div className="edu-heading-row">
                  <span className="edu-icon-badge" aria-hidden="true">
                    <IconSearch width={18} height={18} />
                  </span>
                  <h3 className="forensics-title">{forensicsCourse.title}</h3>
                </div>
                <p className="forensics-meta">
                  <span>{forensicsCourse.institution}</span>
                  <span aria-hidden="true">/</span>
                  <span>{forensicsCourse.period}</span>
                </p>
              </div>

              <span className="forensics-grade-badge">{forensicsCourse.grade}</span>
            </div>

            <ul className="forensics-highlights">
              {forensicsCourse.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
