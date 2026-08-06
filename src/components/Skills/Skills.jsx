import { useScrollReveal, useSkillBarReveal } from '../../hooks/useScrollReveal';
import { skillCategories } from '../../data/portfolio';
import './Skills.css';

function SkillCategory({ category, delay }) {
  const cardRef = useScrollReveal({ threshold: 0.15 });
  const barRef = useSkillBarReveal();

  return (
    <div
      className="skill-category reveal"
      ref={cardRef}
      style={{ transitionDelay: `${delay * 100}ms` }}
    >
      <div className="skill-cat-title">
        <span className="skill-cat-icon">{category.icon}</span>
        {category.title}
      </div>

      {category.skills ? (
        <div className="skill-list" ref={barRef}>
          {category.skills.map((skill) => (
            <div className="skill-item" key={skill.name}>
              <div className="skill-item-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-level">{skill.level}</span>
              </div>
              <div className="skill-bar">
                <div className="skill-bar-fill" data-width={skill.width} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="tech-tags">
          {category.tags.map((tag) => (
            <span className="tech-tag" key={tag}>{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Skills() {
  const headerRef = useScrollReveal();

  return (
    <section id="skills" aria-label="Skills" className="skills-section">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="section-label">Tech Stack</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">Teknologi dan tools yang saya kuasai dalam proses development.</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <SkillCategory key={cat.id} category={cat} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
