import { tools } from './data/tools';
import './Tools.css';

export default function Tools() {
  return (
    <section className="section tools-section" id="tools">
      <div className="container">
        <h2 className="tools-heading">Tools I Work With</h2>

        <div className="tools-grid">
          {tools.map((tool) => (
            <div className="tool-chip" key={tool.name}>
              <img src={tool.logo} alt="" className="tool-logo" />
              <span>{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}