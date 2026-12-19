import { Link } from 'react-router-dom';
import { IconArrowRight, IconDownload, IconMapPin, IconSchool } from '@tabler/icons-react';
import portrait from '../assets/keisha-portrait.jpg';
import { ICONS } from './icons';
import './Hero.css';

const FLOW = ['ghl', 'webhook', 'ordertime'];

export default function Hero() {
  return (
    <section id="about" className="hero">
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> Automation &amp; AI Systems Specialist
          </span>

          <h1>
            I turn broken workflows into systems that{' '}
            <span className="text-gradient">just run themselves.</span>
          </h1>

          <p className="hero-lead">
            I design and deploy integrations across Make.com, GoHighLevel,
            ClickUp, Shopify and OrderTime, combining REST APIs, webhooks and
            AI-driven data parsing to remove manual work for real estate,
            mortgage, manufacturing and e-commerce teams.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">
              View my work <IconArrowRight size={18} />
            </Link>
            <a
              href="/Keisha_Lorejo_Resume.pdf"
              download="Keisha_Lorejo_Resume.pdf"
              className="btn btn-outline"
            >
              <IconDownload size={18} /> Download resume
            </a>
          </div>

        </div>

        <div className="hero-visual">
          <div className="hero-photo">
            <img
              src={portrait}
              alt="Portrait of Keisha Lorejo"
              width="960"
              height="1200"
              fetchPriority="high"
            />
          </div>

          <div className="hero-float hero-float-top">
            <IconSchool size={18} />
            <span>
              <strong>BS Applied Mathematics</strong>
              <small>Data-minded automation</small>
            </span>
          </div>

          <div className="hero-float hero-float-bottom">
            <div className="hero-flow" aria-hidden="true">
              {FLOW.map((name, i) => {
                const Icon = ICONS[name];
                return (
                  <span key={name} className="hero-flow-step">
                    <span className="hero-flow-node" style={{ animationDelay: `${i * 0.4}s` }}>
                      <Icon size={16} stroke={1.8} />
                    </span>
                    {i < FLOW.length - 1 && <span className="hero-flow-wire" />}
                  </span>
                );
              })}
            </div>
            <span className="hero-float-label">
              <IconMapPin size={14} /> Davao City, Philippines
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
