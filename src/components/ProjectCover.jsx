import { ICONS, FallbackIcon } from './icons';
import './ProjectCover.css';

/* Shows the project's image, or a generated cover built from its icons
   when no image exists yet. `size` is 'card' or 'banner'. */
export default function ProjectCover({ project, src, size = 'card', className = '' }) {
  if (src) {
    return <img src={src} alt={project.title} className={className} />;
  }

  const icons = project.coverIcons?.length ? project.coverIcons : ['system'];

  return (
    <div
      className={`project-cover project-cover-${size} ${className}`}
      role="img"
      aria-label={project.title}
    >
      <div className="project-cover-row">
        {icons.map((name, i) => {
          const Icon = ICONS[name] || FallbackIcon;
          const isConnector = name === 'sync' || name === 'push';
          return (
            <span
              key={i}
              className={`project-cover-icon ${isConnector ? 'is-connector' : ''}`}
            >
              <Icon size={isConnector ? 18 : 24} stroke={1.6} />
            </span>
          );
        })}
      </div>
    </div>
  );
}
