import { useState } from 'react';
import { projects } from '../../data/portfolio';
import { stripLeadingEmoji } from '../../utils/text';
import { IconChevronDown, IconFileText, IconArrowUpRight } from '../Icons/Icons';
import './Projects.css';

function ProjectRow({ project, isOpen, onToggle }) {
  const panelId = `project-panel-${project.id}`;
  const cleanType = stripLeadingEmoji(project.type);

  return (
    <article className={`project-row${isOpen ? ' is-open' : ''}`}>
      <div className="project-row-summary">
        <div className="project-meta-rail">
          <span className="project-type">{cleanType}</span>
          <span className="project-points-count">{project.features.length} poin detail</span>
        </div>

        <div className="project-main">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-role">{project.role}</p>
          <ul className="project-tech" aria-label={`Tech stack for ${project.title}`}>
            {project.techStack.map((tech) => (
              <li className="project-tech-tag" key={tech}>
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
              className="project-cert-link"
            >
              <IconFileText width={16} height={16} />
              <span>Lihat Hak Cipta</span>
              <IconArrowUpRight width={15} height={15} />
            </a>
          )}

          <button
            type="button"
            className="project-toggle"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={onToggle}
          >
            <span>{isOpen ? 'Tutup detail' : 'Lihat detail'}</span>
            <span className="sr-only"> {project.title}</span>
            <IconChevronDown className="project-toggle-icon" width={16} height={16} />
          </button>
        </div>
      </div>

      <div
        id={panelId}
        className="project-details"
        hidden={!isOpen}
      >
        <div className="project-details-inner">
          {project.description && (
            <p className="project-desc">{project.description}</p>
          )}
          <ul className="project-features">
            {project.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [openIds, setOpenIds] = useState(() => new Set());

  const allOpen = openIds.size === projects.length;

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

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(projects.map((p) => p.id)));
    }
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="projects-section">
      <div className="container">
        <div className="section-header">
          <div className="section-header-row">
            <div>
              <h2 id="projects-heading" className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Project-project yang telah saya kerjakan dalam pengalaman nyata.
              </p>
            </div>

            <button
              type="button"
              className="projects-toggle-all"
              aria-expanded={allOpen}
              onClick={toggleAll}
            >
              {allOpen ? 'Tutup semua detail' : 'Buka semua detail'}
            </button>
          </div>
        </div>

        <div className="projects-dossier">
          {projects.map((project) => (
            <ProjectRow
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
