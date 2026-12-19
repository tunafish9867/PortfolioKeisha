import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-badge">KL</span>
            Keisha Lorejo
          </div>
          <p>Data Analyst & Automation Specialist transforming complex data into actionable insights and scalable, efficient systems.</p>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/skills">Skills</Link></li>
            <li><a href="mailto:keishalorejo@gmail.com">Email me</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>09474878010</li>
            <li><a href="mailto:keishalorejo@gmail.com">keishalorejo@gmail.com</a></li>
            <li>Davao City, Philippines</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {year} Keisha Lorejo</span>
        <span>Automation &amp; AI Systems Specialist</span>
      </div>
    </footer>
  );
}

export default Footer;