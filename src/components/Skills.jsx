import { skills } from './data/skills';
import SkillRow from './SkillRow';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="skills-page section">
      <div className="container">
        <header className="page-header">
          <span className="eyebrow">What I Do</span>
          <h1>Skills</h1>
          <p>
            The areas I work in, from workflow automation to statistical
            modeling. Each one links to the projects that use it.
          </p>
        </header>

        <div className="skills-list">
          {skills.map((skill) => (
            <SkillRow skill={skill} key={skill.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
