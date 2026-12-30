import { skillCategories } from '../../data/portfolio';
import { stripLeadingEmoji } from '../../utils/text';
import {
  IconCpu,
  IconGlobe,
  IconSearch,
  IconCode,
  IconDatabase,
  IconWrench,
} from '../Icons/Icons';
import './Skills.css';

const CATEGORY_ICONS = {
  'it-support': IconCpu,
  networking: IconGlobe,
  'digital-forensics': IconSearch,
  webdev: IconCode,
  'database-devops': IconDatabase,
  'tools-languages': IconWrench,
};

function SkillCategory({ category }) {
  const Icon = CATEGORY_ICONS[category.id] || IconCode;

  return (
    <article className="skill-category">
      <div className="skill-cat-header">
        <span className="skill-cat-icon" aria-hidden="true">
          <Icon width={18} height={18} />
        </span>
        <h3 className="skill-cat-title">{category.title}</h3>
      </div>

      {category.skills ? (
        <ul className="skill-list">
          {category.skills.map((skill) => {
            const levelKey = skill.level.toLowerCase();
            return (
              <li className="skill-item" key={skill.name}>
                <div className="skill-item-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className={`skill-level skill-level--${levelKey}`}>
                    {skill.level}
                  </span>
                </div>
                <div className="skill-bar" aria-hidden="true">
                  <div
                    className={`skill-bar-fill skill-bar-fill--${levelKey}`}
                    style={{ width: `${skill.width}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="tech-tags">
          {category.tags.map((tag) => (
            <li className="tech-tag" key={tag}>
              {stripLeadingEmoji(tag)}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2 id="skills-heading" className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Teknologi dan tools yang saya kuasai dalam proses development.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <SkillCategory key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
