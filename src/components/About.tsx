import { PERSONAL_INFO } from '../data/portfolioData';
export function About() {
  return (
    <section id="about" className="paper-block about-block frame">
      <div className="section-tag">About</div>
      <div className="about-layout">
        <div>
          <h2>
            From model
            <br />
            to interface.
          </h2>
          <p className="lead">
            I’m Arjunan, a software engineer working across machine learning,
            backend services and the interfaces that bring them together.
          </p>
          <p>
            I study Information Technology at KPR Institute of Engineering and
            Technology. My work explores how intelligent products can help
            people make practical decisions.
          </p>
          <dl className="facts">
            <div>
              <dt>Education</dt>
              <dd>B.Tech IT</dd>
            </div>
            <div>
              <dt>Study</dt>
              <dd>Year 3 · Semester 5</dd>
            </div>
            <div>
              <dt>CGPA</dt>
              <dd>{PERSONAL_INFO.education.cgpa}</dd>
            </div>
          </dl>
        </div>
        <img
          className="portrait"
          src="/assets/about/arjun-portrait.webp"
          alt="Arjunan V"
          width="480"
          height="580"
          loading="lazy"
        />
      </div>
    </section>
  );
}
