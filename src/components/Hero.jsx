import { Link } from 'react-router-dom';
import portrait from '../assets/keisha-portrait.jpg';
import './Hero.css';

const WORKS_WITH = ['Make.com', 'GoHighLevel', 'ClickUp', 'QuickBooks', 'OrderTime', 'Shopify'];
const INDUSTRIES = ['Real estate', 'Mortgage', 'Manufacturing', 'E-commerce'];

export default function Hero() {
  return (
    <section id="about" className="hero">
      <div className="container">
        <div className="hero-masthead">
          <span>Portfolio</span>
          <span>Davao City, Philippines</span>
        </div>

        <div className="hero-main">
          <h1>
            I turn broken workflows into systems that just run themselves<span className="hero-period">.</span>
          </h1>

          <figure className="hero-figure">
            <img
              src={portrait}
              alt="Portrait of Keisha Lorejo"
              width="960"
              height="1200"
              fetchPriority="high"
            />
            <figcaption>Keisha Lorejo, BS Applied Mathematics</figcaption>
          </figure>
        </div>

        <div className="hero-index">
          <p className="hero-lead">
            I design and build integrations that move data between the tools a
            business already uses, with REST APIs, webhooks and AI parsing, so
            nobody has to copy it by hand.
          </p>

          <dl className="hero-facts">
            <div>
              <dt>Works with</dt>
              <dd>{WORKS_WITH.join(', ')}</dd>
            </div>
            <div>
              <dt>Built for</dt>
              <dd>{INDUSTRIES.join(', ')}</dd>
            </div>
          </dl>

          <div className="hero-links">
            <Link to="/projects" className="hero-link hero-link-primary">
              See the work <span aria-hidden="true">→</span>
            </Link>
            <a
              href="/Keisha_Lorejo_Resume.pdf"
              download="Keisha_Lorejo_Resume.pdf"
              className="hero-link"
            >
              Résumé (PDF) <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
