import { useParams, Link } from 'react-router-dom';
import { IconArrowLeft, IconArrowRight, IconTarget } from '@tabler/icons-react';
import { projects } from './data/projects';
import StepAnimation from './StepAnimation';
import ProjectCover from './ProjectCover';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  if (!project) {
    return (
      <section className="section container project-missing">
        <h1>Project not found</h1>
        <p>That project may have been moved or renamed.</p>
        <Link to="/projects" className="btn btn-outline">
          <IconArrowLeft size={18} /> Back to Projects
        </Link>
      </section>
    );
  }

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="project-detail">
      <div className="project-banner">
        <ProjectCover project={project} src={project.banner} size="banner" />
      </div>

      <header className="project-intro">
        <div className="container">
          <Link to="/projects" className="back-link">
            <IconArrowLeft size={16} /> All projects
          </Link>

          <h1>{project.title}</h1>

          <div className="project-tags centered">
            {project.techStack.map((tech) => (
              <span className="tag pill" key={tech}>
                {tech}
              </span>
            ))}
          </div>

          <p className="project-description">{project.description}</p>
        </div>
      </header>

      {project.type === 'gallery' ? (
        <div className="project-gallery-section">
          <div className="container">
            <div className="project-gallery-grid">
              {project.images.map((image, i) => {
                const src = typeof image === 'string' ? image : image.src;
                const label = typeof image === 'string' ? null : image.label;
                return (
                  <div className="browser-frame" key={i}>
                    <div className="browser-frame-bar">
                      <span className="browser-dot browser-dot-red" />
                      <span className="browser-dot browser-dot-yellow" />
                      <span className="browser-dot browser-dot-green" />
                      <span className="browser-frame-url">
                        {label || project.title}
                      </span>
                    </div>
                    <div className="browser-frame-viewport">
                      <a href={src} target="_blank" rel="noopener noreferrer">
                        <img src={src} alt={`${project.title} screenshot ${i + 1}`} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="project-disclaimer">
              Shown for portfolio and demonstration purposes only. Client-identifying details have been altered or removed, and all trademarks, brand names, and content belong to their respective owners.
            </p>
          </div>
        </div>
      ) : (
        <>
          <section className="project-steps">
            <div className="container">
              <span className="eyebrow">Process</span>
              <h2 className="detail-heading">How the workflow works</h2>

              <ol className="steps-list">
                {project.steps.map((step, i) => (
                  <li className="step-row" key={i}>
                    <div className="step-image">
                      {step.anim ? (
                        <StepAnimation
                          variant={step.anim.variant}
                          nodes={step.anim.nodes}
                        />
                      ) : (
                        <img src={step.image} alt={step.title} />
                      )}
                    </div>
                    <div className="step-description">
                      <span className="step-number">
                        Step {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="project-results-section">
            <div className="container">
              <span className="eyebrow">Impact</span>
              <h2 className="detail-heading">Results</h2>

              <div className="results-grid">
                {project.results.map((result) => (
                  <div className="result-card" key={result.title}>
                    <span className="result-icon">
                      <IconTarget size={22} stroke={1.8} />
                    </span>
                    <h3>{result.title}</h3>
                    <p>{result.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <nav className="project-pager container" aria-label="More projects">
        <Link to={`/projects/${prev.id}`} className="pager-link">
          <span className="pager-label">
            <IconArrowLeft size={16} /> Previous
          </span>
          <span className="pager-title">{prev.title}</span>
        </Link>
        <Link to={`/projects/${next.id}`} className="pager-link pager-next">
          <span className="pager-label">
            Next <IconArrowRight size={16} />
          </span>
          <span className="pager-title">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
