import { useSearchParams, Link } from 'react-router-dom';
import { projects } from './data/projects';
import { skills } from './data/skills';
import ProjectCard from './ProjectCard';
import './Projects.css';

export default function Projects() {
  const [searchParams] = useSearchParams();
  const skillFilter = searchParams.get('skill');
  const filterTerms = skillFilter
    ? skillFilter.split(',').map((term) => term.trim().toLowerCase())
    : [];

  const filteredProjects = filterTerms.length
    ? projects.filter((project) =>
        project.techStack?.some((tech) =>
          filterTerms.some((term) => tech.toLowerCase().includes(term))
        )
      )
    : projects;

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <header className="page-header">
          <span className="eyebrow">My Work</span>
          <h1>Projects</h1>
          <p>
            Automations, integrations, tools and research I've built for real
            businesses. Pick a skill to narrow the list.
          </p>
        </header>

        <nav className="projects-filters" aria-label="Filter projects by skill">
          <Link
            to="/projects"
            className={`filter-chip ${!skillFilter ? 'active' : ''}`}
          >
            All <span className="filter-count">{projects.length}</span>
          </Link>
          {skills.map((skill) => {
            const value = skill.filterTech.join(',');
            return (
              <Link
                key={skill.id}
                to={`/projects?skill=${encodeURIComponent(value)}`}
                className={`filter-chip ${skillFilter === value ? 'active' : ''}`}
              >
                {skill.title}
              </Link>
            );
          })}
        </nav>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="projects-empty">
            No projects match this skill yet. <Link to="/projects">Show all projects</Link>
          </p>
        )}
      </div>
    </section>
  );
}
