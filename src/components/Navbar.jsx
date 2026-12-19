import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { IconArrowRight } from '@tabler/icons-react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the page changes
  useEffect(() => setIsOpen(false), [pathname]);

  // Solid background once the page has scrolled a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar-wrapper ${scrolled || isOpen ? 'is-scrolled' : ''}`}>
      <nav className="navbar container" aria-label="Main">
        <Link to="/" className="navbar-logo">
          <span className="logo-badge">KL</span>
          <span className="logo-text">
            Keisha Lorejo
            <small>Automation &amp; AI Systems</small>
          </span>
        </Link>

        <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === '/'}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li className="nav-cta-mobile">
            <Link to="/#contact" className="btn btn-primary btn-sm">
              Let&apos;s talk <IconArrowRight size={16} />
            </Link>
          </li>
        </ul>

        <Link to="/#contact" className="btn btn-primary btn-sm navbar-cta">
          Let&apos;s talk <IconArrowRight size={16} />
        </Link>

        <button
          className={`navbar-toggle ${isOpen ? 'open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}
