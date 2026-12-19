import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link to="/" className="footer-logo">
          <span className="logo-badge">KL</span>
          <span>
            Keisha Lorejo
            <small>Automation &amp; AI Systems Specialist</small>
          </span>
        </Link>

        <nav className="footer-nav" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
