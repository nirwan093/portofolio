import { useScrollReveal } from '../../hooks/useScrollReveal';
import { projects } from '../../data/portfolio';
import './Projects.css';

function ProjectCard({ project, delay }) {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      className="project-card reveal"
      ref={ref}
      style={{ transitionDelay: `${delay * 120}ms` }}
    >
      <div className="project-card-header">
        <div className="project-type">{project.type}</div>
        <div className="project-title">{project.title}</div>
        <span className="project-role">{project.role}</span>
      </div>

      <div className="project-body">
        {project.description && (
          <p className="project-desc">{project.description}</p>
        )}
        <ul className="project-features">
          {project.features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
        {project.certificate && (
          <div className="project-certificate-link" style={{ marginTop: '16px' }}>
            <a href={project.certificate} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              <span>📜</span> Lihat Hak Cipta
            </a>
          </div>
        )}
      </div>

      <div className="project-card-footer">
        <div className="project-tech">
          {project.techStack.map((t) => (
            <span className="project-tech-tag" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const headerRef = useScrollReveal();

  return (
    <section id="projects" aria-label="Projects" className="projects-section">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="section-label">My Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Project-project yang telah saya kerjakan dalam pengalaman nyata.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
