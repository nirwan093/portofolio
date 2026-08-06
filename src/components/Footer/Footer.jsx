import { personalInfo } from '../../data/portfolio';
import './Footer.css';

const SOCIAL_LINKS = [
  { id: 'email', href: `mailto:${personalInfo.email}`, icon: '✉️', label: 'Email' },
  { id: 'linkedin', href: personalInfo.linkedin, icon: '💼', label: 'LinkedIn', external: true },
  { id: 'github', href: personalInfo.github, icon: '🐙', label: 'GitHub', external: true },
];

export default function Footer() {
  return (
    <footer role="contentinfo" className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo">ND.</div>

          <p className="footer-text">
            &copy; 2026 <span>{personalInfo.name}</span>. Built with ❤️ using React &amp; Vite
          </p>

          <div className="footer-socials">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                id={`footer-${link.id}`}
                className="footer-social-link"
                title={link.label}
                aria-label={link.label}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
