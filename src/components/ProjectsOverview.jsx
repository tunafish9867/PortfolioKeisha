import { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { projects } from './data/projects';
import ProjectCard from './ProjectCard';
import './ProjectsOverview.css';

export default function ProjectsOverview() {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <section className="section projects-overview" id="projects">
      <div className="container">
        <h2 className="projects-overview-heading">Selected Work</h2>
        <p className="projects-overview-intro">
          Automations, dashboards, and tools I've built for real businesses.
        </p>

        <div className="projects-scroller">
          <button
            type="button"
            className="projects-arrow projects-arrow-left"
            onClick={() => scrollBy(-1)}
            disabled={atStart}
            aria-label="Scroll projects left"
          >
            <IconChevronLeft size={20} />
          </button>

          <div className="projects-track" ref={trackRef} onScroll={updateEdges}>
            {projects.map((project) => (
              <ProjectCard project={project} key={project.id} />
            ))}
          </div>

          <button
            type="button"
            className="projects-arrow projects-arrow-right"
            onClick={() => scrollBy(1)}
            disabled={atEnd}
            aria-label="Scroll projects right"
          >
            <IconChevronRight size={20} />
          </button>
        </div>

        <div className="projects-overview-cta">
          <Link to="/projects" className="btn btn-outline">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}