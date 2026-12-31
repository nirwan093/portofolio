import { useState, useEffect, useRef } from 'react';
import { IconSun, IconMoon, IconMenu, IconClose } from '../Icons/Icons';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
];

const SPY_SECTION_IDS = [...NAV_ITEMS.map((item) => item.id), 'contact'];

export default function Navbar({ theme, onToggleTheme }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const updateOnScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const nearBottom = window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      let currentId = '';
      for (const id of SPY_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && scrollTop >= el.offsetTop - 160) {
          currentId = id;
        }
      }
      setActiveSection(currentId);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <header className="navbar-wrap">
        <nav ref={navRef} className="navbar" aria-label="Main Navigation">
          <a href="#top" className="nav-logo" onClick={closeMenu}>
            ND<span>.</span>
          </a>

          <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'active' : undefined}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav-mobile-contact">
              <a
                href="#contact"
                className={activeSection === 'contact' ? 'active' : undefined}
                aria-current={activeSection === 'contact' ? 'location' : undefined}
                onClick={closeMenu}
              >
                Contact
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              title="Ganti Tema Dark/Light"
              aria-label={theme === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'}
              aria-pressed={theme === 'light'}
            >
              {theme === 'dark' ? (
                <IconSun width={18} height={18} />
              ) : (
                <IconMoon width={18} height={18} />
              )}
            </button>

            <a
              href="#contact"
              className="btn btn-primary nav-cta"
              aria-current={activeSection === 'contact' ? 'location' : undefined}
            >
              Contact
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={menuOpen}
              aria-controls="navLinks"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <IconClose width={20} height={20} /> : <IconMenu width={20} height={20} />}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
