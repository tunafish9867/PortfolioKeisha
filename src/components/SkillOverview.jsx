import { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { skills } from './data/skills';
import './SkillsOverview.css';

export default function SkillsOverview() {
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
    /* Scroll by roughly one card + gap so it lands on a card edge. */
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <section className="section skills-overview" id="skills">
      <div className="container">
        <h2 className="skills-overview-heading">What I Do</h2>
        <p className="skills-overview-intro">
          A quick look at the areas I work in — click through to see the
          projects behind each one.
        </p>

        <div className="skills-scroller">
          <button
            type="button"
            className="skills-arrow skills-arrow-left"
            onClick={() => scrollBy(-1)}
            disabled={atStart}
            aria-label="Scroll skills left"
          >
            <IconChevronLeft size={20} />
          </button>

          <div
            className="skills-track"
            ref={trackRef}
            onScroll={updateEdges}
          >
            {skills.map((skill) => (
              <Link
                to={`/projects?skill=${skill.filterTech.join(',')}`}
                className="skills-overview-card"
                key={skill.id}
              >
                <div className="skills-overview-thumb">
                  <img src={skill.image} alt="" />
                </div>
                <h3>{skill.title}</h3>
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="skills-arrow skills-arrow-right"
            onClick={() => scrollBy(1)}
            disabled={atEnd}
            aria-label="Scroll skills right"
          >
            <IconChevronRight size={20} />
          </button>
        </div>

        <div className="skills-overview-cta">
          <Link to="/skills" className="btn btn-outline">
            View All Skills
          </Link>
        </div>
      </div>
    </section>
  );
}