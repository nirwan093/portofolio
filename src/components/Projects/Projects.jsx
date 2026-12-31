import { useState } from 'react';
import { projects } from '../../data/portfolio';
import { stripLeadingEmoji } from '../../utils/text';
import Reveal from '../Reveal/Reveal';
import GlassCard from '../GlassCard/GlassCard';
import { IconArrowUpRight, IconChevronDown, IconFileText } from '../Icons/Icons';
import './Projects.css';

function getProjectCategory(type) {
  const clean = stripLeadingEmoji(type).toLowerCase();
  if (clean.includes('healthcare')) return 'healthcare';
  if (clean.includes('government')) return 'government';
  if (clean.includes('automotive')) return 'automotive';
  return 'other';
}

const PROJECTS_WITH_CATEGORY = projects.map((project) => ({
  ...project,
  category: getProjectCategory(project.type),
}));

const CATEGORY_COUNTS = PROJECTS_WITH_CATEGORY.reduce((acc, item) => {
  acc[item.category] = (acc[item.category] || 0) + 1;
  return acc;
}, {});

const PROJECT_FILTERS = [
  { id: 'all', label: `Semua (${projects.length})` },
  { id: 'healthcare', label: `Healthcare (${CATEGORY_COUNTS.healthcare || 0})` },
  { id: 'government', label: `Government (${CATEGORY_COUNTS.government || 0})` },
  { id: 'automotive', label: `Automotive (${CATEGORY_COUNTS.automotive || 0})` },
];

function ProjectCard({ project, isOpen, onToggle }) {
  const panelId = `project-panel-${project.id}`;
  const cleanType = stripLeadingEmoji(project.type);

  return (
    <GlassCard
      as="article"
      className={`project-card${isOpen ? ' open' : ''}`}
      data-category={project.category}
    >
      <div className="project-main">
        <div className="project-cat-col">
          <span className="project-cat-badge">{cleanType}</span>
          <span className="project-poin-count">{project.features.length} poin detail</span>
        </div>

        <div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-role">{project.role}</p>
          <ul className="tech-stack" aria-label={`Tech stack untuk ${project.title}`}>
            {project.techStack.map((tech) => (
              <li className="tech-chip" key={tech}>
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="project-actions">
          {project.certificate && (
            <a
              href={project.certificate}
              target="_blank"
              rel="noopener noreferrer"
              className="copyright-badge-btn"
            >
              <IconFileText width={14} height={14} />
              <span>Lihat Hak Cipta</span>
              <IconArrowUpRight width={13} height={13} />
            </a>
          )}

          <button
            type="button"
            className="detail-toggle-btn"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={onToggle}
          >
            <span>{isOpen ? 'Tutup detail' : 'Lihat detail'}</span>
            <span className="sr-only"> {project.title}</span>
            <IconChevronDown width={15} height={15} strokeWidth={2.2} />
          </button>
        </div>
      </div>

      <div id={panelId} className="project-drawer" aria-hidden={!isOpen}>
        <div className="project-drawer-inner">
          <div className="project-details-box">
            {project.description && <p className="project-desc">{project.description}</p>}
            <ul>
              {project.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openIds, setOpenIds] = useState(() => new Set());

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS_WITH_CATEGORY
      : PROJECTS_WITH_CATEGORY.filter((project) => project.category === activeFilter);

  const allVisibleOpen =
    visibleProjects.length > 0 && visibleProjects.every((project) => openIds.has(project.id));

  const toggleProject = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (allVisibleOpen) {
        visibleProjects.forEach((project) => next.delete(project.id));
      } else {
        visibleProjects.forEach((project) => next.add(project.id));
      }
      return next;
    });
  };

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="section-eyebrow">03 / Portfolio</div>
            <h2 id="projects-heading" className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Project-project yang telah saya kerjakan dalam pengalaman nyata.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary projects-toggle-all"
            aria-expanded={allVisibleOpen}
            onClick={handleToggleAll}
          >
            {allVisibleOpen ? 'Tutup semua detail' : 'Buka semua detail'}
          </button>
        </Reveal>

        <Reveal className="filter-bar" role="group" aria-label="Filter kategori proyek">
          {PROJECT_FILTERS.map((filter) => (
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

        <div className="projects-list">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isOpen={openIds.has(project.id)}
              onToggle={() => toggleProject(project.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
