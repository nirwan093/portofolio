import { personalInfo } from '../../data/portfolio';
import './Footer.css';

const SOCIAL_LINKS = [
  { id: 'email', href: `mailto:${personalInfo.email}`, label: 'Email', external: false },
  { id: 'linkedin', href: personalInfo.linkedin, label: 'LinkedIn', external: true },
  { id: 'github', href: personalInfo.github, label: 'GitHub', external: true },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <a href="#top" className="nav-logo footer-logo">
            ND<span>.</span>
          </a>
          <span className="footer-copy">
            &copy; 2026 {personalInfo.name}. Built with React &amp; Vite
          </span>
        </div>

        <nav className="footer-links" aria-label="Social links">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              id={`footer-${link.id}`}
              className="btn btn-ghost-sm"
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
