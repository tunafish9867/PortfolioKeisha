import { Link } from 'react-router-dom';
import { IconArrowRight } from '@tabler/icons-react';
import { projects } from './data/projects';
import ProjectCard from './ProjectCard';
import ProjectCover from './ProjectCover';
import './HomeProjects.css';

const GRID_COUNT = 3;

export default function HomeProjects() {
  const featured = projects.find((p) => p.featured) || projects[0];
  const rest = projects.filter((p) => p !== featured).slice(0, GRID_COUNT);

  return (
    <section id="work" className="section home-projects">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2>Automations and tools built for real businesses</h2>
          </div>
          <Link to="/projects" className="link-arrow">
            View all {projects.length} projects <IconArrowRight size={18} />
          </Link>
        </div>

        <Link to={`/projects/${featured.id}`} className="featured-card">
          <div className="featured-media">
            <ProjectCover project={featured} src={featured.image} size="banner" />
          </div>

          <div className="featured-body">
            <div className="featured-meta">
              <span className="featured-label">Featured</span>
              {featured.status && (
                <span className="featured-status">
                  <span className="status-dot" /> {featured.status}
                </span>
              )}
            </div>

            <h3>{featured.title}</h3>
            <p>{featured.description}</p>

            {featured.steps && (
              <ol className="featured-steps">
                {featured.steps.slice(0, 3).map((step, i) => (
                  <li key={step.title}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {step.title}
                  </li>
                ))}
              </ol>
            )}

            <div className="project-tags">
              {featured.techStack.map((tech) => (
                <span className="tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>

            <span className="project-link">
              Read the case study <IconArrowRight size={16} stroke={2} />
            </span>
          </div>
        </Link>

        <div className="home-projects-grid">
          {rest.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
