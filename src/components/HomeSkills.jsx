import { Link } from 'react-router-dom';
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react';
import { skills } from './data/skills';
import './HomeSkills.css';

export default function HomeSkills() {
  return (
    <section id="skills" className="section home-skills">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow eyebrow-dark">What I do</span>
            <h2>From messy processes to systems that run on their own</h2>
          </div>
          <Link to="/skills" className="link-arrow link-arrow-dark">
            All skills <IconArrowRight size={18} />
          </Link>
        </div>

        <div className="skills-bento">
          {skills.map((skill, i) => (
            <Link
              key={skill.id}
              to={`/projects?skill=${encodeURIComponent(skill.filterTech.join(','))}`}
              className={`bento-card ${i < 2 ? 'bento-lg' : ''}`}
            >
              <div className="bento-thumb">
                <img src={skill.image} alt="" loading="lazy" />
              </div>
              <div className="bento-body">
                <span className="bento-index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <span className="bento-link">
                  Related projects <IconArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
