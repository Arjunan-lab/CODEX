import { competencies, honors } from '../data/reel';
import { ArchitectureDiagram } from './sections/ArchitectureDiagram';
export function SkillsSection() {
  return (
    <>
      <section className="paper-block stack frame" id="stack">
        <div className="section-tag">Engineering across the stack</div>
        <h2>How the pieces fit.</h2>
        <p className="lead">
          Follow the Soil Health project from input to recommendation.
        </p>
        <ArchitectureDiagram />
      </section>
      <section className="paper-block frame" id="skills">
        <div className="section-tag">Skills</div>
        <h2>Working toolkit.</h2>
        <div className="marquee" aria-hidden="true">
          <div>
            {[0, 1].map((n) => (
              <span key={n}>
                Python　/　FastAPI　/　React　/　MySQL　/　CatBoost　/　Docker　/　
              </span>
            ))}
          </div>
        </div>
        <dl className="competencies">
          {Object.entries(competencies).map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="frame honors">
        <div className="section-tag">Recognition</div>
        <h2>Achievements & certifications.</h2>
        <ul>
          {honors.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
