import { useState, useEffect } from 'react';
import './Navbar.css';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          CA<span>.</span>
        </a>
        <div className={`nav-links${menuOpen ? ' open' : ''}`}>
          {LINKS.map(l => (
            <button key={l.href} className="nav-link" onClick={() => scrollTo(l.href)}>
              {l.label}
            </button>
          ))}
          <a href="mailto:caleb.akpan@email.com" className="nav-cta">Hire Me</a>
        </div>
        <button className="nav-hamburger" onClick={() => setMenuOpen(m => !m)} aria-label="Menu">
          <span className={menuOpen ? 'open' : ''} /><span className={menuOpen ? 'open' : ''} /><span className={menuOpen ? 'open' : ''} />
        </button>
      </div>
    </nav>
  );
}
