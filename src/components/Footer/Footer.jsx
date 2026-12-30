import { personalInfo } from '../../data/portfolio';
import { IconMail, IconLinkedin, IconGithub, IconPause, IconPlay } from '../Icons/Icons';
import './Footer.css';

const SOCIAL_LINKS = [
  { id: 'email', href: `mailto:${personalInfo.email}`, Icon: IconMail, label: 'Email' },
  { id: 'linkedin', href: personalInfo.linkedin, Icon: IconLinkedin, label: 'LinkedIn', external: true },
  { id: 'github', href: personalInfo.github, Icon: IconGithub, label: 'GitHub', external: true },
];

export default function Footer({ bgPaused = false, onToggleBg }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <a href="#hero" className="footer-logo">
              ND<span className="footer-logo-dot">.</span>
            </a>
            <p className="footer-text">
              &copy; 2026 <span>{personalInfo.name}</span>. Built with React &amp; Vite
            </p>
          </div>

          <div className="footer-controls">
            {onToggleBg && (
              <button
                type="button"
                className="footer-motion-btn"
                onClick={onToggleBg}
                aria-label={bgPaused ? 'Putar animasi latar' : 'Jeda animasi latar'}
              >
                {bgPaused ? <IconPlay width={15} height={15} /> : <IconPause width={15} height={15} />}
                <span>{bgPaused ? 'Putar latar' : 'Jeda latar'}</span>
              </button>
            )}

            <nav className="footer-socials" aria-label="Social links">
              {SOCIAL_LINKS.map((link) => {
                const Icon = link.Icon;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    id={`footer-${link.id}`}
                    className="footer-social-link"
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <Icon width={16} height={16} />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
