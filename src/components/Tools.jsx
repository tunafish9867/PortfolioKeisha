import { tools } from './data/tools';
import './Tools.css';

export default function Tools() {
  return (
    <section className="section tools-section" id="tools">
      <div className="container tools-layout">
        <div className="tools-intro">
          <span className="eyebrow">Stack</span>
          <h2>Tools I work with</h2>
          <p>
            The platforms behind the automations: no-code builders, CRMs,
            accounting and commerce tools, plus Python and R for analysis.
          </p>
        </div>

        <ul className="tools-grid">
          {tools.map((tool) => (
            <li className="tool-tile" key={tool.name}>
              <span className="tool-logo-wrap">
                <img src={`/${tool.logo.replace(/^\//, '')}`} alt="" className="tool-logo" loading="lazy" />
              </span>
              <span>{tool.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
