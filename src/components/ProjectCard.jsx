import { Link } from 'react-router-dom';
import { IconArrowRight } from '@tabler/icons-react';
import ProjectCover from './ProjectCover';
import './ProjectCard.css';

const MAX_TAGS = 2;

export default function ProjectCard({ project }) {
  const visibleTags = project.techStack.slice(0, MAX_TAGS);
  const hiddenCount = project.techStack.length - visibleTags.length;

  return (
    <Link to={`/projects/${project.id}`} className="project-card">
      <div className="project-media">
        <ProjectCover project={project} src={project.image} className="project-image" />
      </div>

      <div className="project-body">
        <div className="project-tags">
          {visibleTags.map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
          {hiddenCount > 0 && (
            <span className="tag tag-more" title={project.techStack.slice(MAX_TAGS).join(', ')}>
              +{hiddenCount}
            </span>
          )}
        </div>

        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <span className="project-link">
          View project <IconArrowRight size={16} stroke={2} />
        </span>
      </div>
    </Link>
  );
}
