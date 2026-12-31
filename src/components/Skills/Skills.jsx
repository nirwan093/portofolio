import { useState } from 'react';
import { skillCategories } from '../../data/portfolio';
import { stripLeadingEmoji } from '../../utils/text';
import Reveal from '../Reveal/Reveal';
import GlassCard from '../GlassCard/GlassCard';
import {
  IconCpu,
  IconGlobe,
  IconSearchPlus,
  IconCode,
  IconDatabase,
  IconWrench,
} from '../Icons/Icons';
import './Skills.css';

const SKILL_META = {
  'it-support': { group: 'infra', Icon: IconCpu, tone: 'primary' },
  networking: { group: 'infra', Icon: IconGlobe, tone: 'secondary' },
  'digital-forensics': { group: 'forensics', Icon: IconSearchPlus, tone: 'emerald' },
  webdev: { group: 'web', Icon: IconCode, tone: 'amber' },
  'database-devops': { group: 'web', Icon: IconDatabase, tone: 'rose' },
  'tools-languages': { group: 'tools', Icon: IconWrench, tone: 'primary' },
};

const SKILL_FILTERS = [
  { id: 'all', label: `Semua (${skillCategories.length})` },
  { id: 'infra', label: 'IT Support & Network' },
  { id: 'forensics', label: 'Digital Forensics' },
  { id: 'web', label: 'Web & DevOps' },
  { id: 'tools', label: 'Tools & Soft Skills' },
];

const LEVEL_SEGMENTS = {
  advanced: { count: 3, fillClass: 'fill-adv', tagClass: 'level-advanced' },
  intermediate: { count: 2, fillClass: 'fill-int', tagClass: 'level-intermediate' },
  basic: { count: 1, fillClass: 'fill-bas', tagClass: 'level-basic' },
};

function SkillCategoryCard({ category }) {
  const meta = SKILL_META[category.id] || { group: 'other', Icon: IconCode, tone: 'primary' };
  const Icon = meta.Icon;
  const iconToneClass =
    meta.tone === 'primary' ? 'skill-icon-box' : `skill-icon-box skill-icon-box--${meta.tone}`;

  return (
    <GlassCard as="article" className="skill-card">
      <div className="skill-card-head">
        <div className={iconToneClass} aria-hidden="true">
          <Icon width={20} height={20} />
        </div>
        <h3 className="skill-card-title">{category.title}</h3>
      </div>

      {category.skills ? (
        <ul className="skill-list">
          {category.skills.map((skill) => {
            const key = skill.level.toLowerCase();
            const meter = LEVEL_SEGMENTS[key] || LEVEL_SEGMENTS.basic;
            return (
              <li className="skill-item" key={skill.name}>
                <div className="skill-item-top">
                  <span className="skill-name">{skill.name}</span>
                  <span className={`level-tag ${meter.tagClass}`}>{skill.level}</span>
                </div>
                <div className="segment-meter" aria-hidden="true">
                  {[0, 1, 2].map((index) => (
                    <span
                      key={index}
                      className={`segment${index < meter.count ? ` ${meter.fillClass}` : ''}`}
                    />
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="tag-cloud">
          {category.tags.map((tag) => (
            <li className="soft-pill" key={tag}>
              {stripLeadingEmoji(tag)}
            </li>
          ))}
        </ul>
      )}
    </GlassCard>
  );
}

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => SKILL_META[cat.id]?.group === activeFilter);

  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="section-eyebrow">02 / Capabilities</div>
            <h2 id="skills-heading" className="section-title">Skills &amp; Technologies</h2>
            <p className="section-subtitle">
              Teknologi dan tools yang saya kuasai dalam proses development.
            </p>
          </div>
        </Reveal>

        <Reveal className="filter-bar" role="group" aria-label="Filter kategori skill">
          {SKILL_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-pill${activeFilter === filter.id ? ' active' : ''}`}
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </Reveal>

        <div className="skills-grid">
          {visibleCategories.map((category) => (
            <SkillCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
