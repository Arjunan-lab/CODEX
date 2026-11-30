import { useParams, Link } from 'react-router-dom';
import { chapters } from '../data/reel';
import { ArchitectureDiagram } from '../components/sections/ArchitectureDiagram';
import { NotFoundPage } from './NotFoundPage';
export function CasePage() {
  const { slug } = useParams();
  const i = chapters.findIndex((c) => c.slug === slug);
  const c = chapters[i];
  if (!c) return <NotFoundPage />;
  const next = chapters[(i + 1) % chapters.length];
  return (
    <article className="case-page">
      <header className="night frame case-cover">
        <div className="section-tag">
          Project {String(i + 1).padStart(2, '0')} / 04
        </div>
        <h1>{c.title}</h1>
        <p>{c.program}</p>
        <img src={'/assets/' + c.image} alt={c.alt} />
      </header>
      <div className="paper-block frame case-body">
        <Link className="text-link" to={'/#chapter-' + c.slug}>
          Back to project reel
        </Link>
        <h2>{c.fullTitle}</h2>
        <p className="lead">{c.summary}</p>
        {slug === 'soil-health' && (
          <>
            <h2>System architecture</h2>
            <div className="model-lanes" aria-label="Two model paths">
              <p>
                <b>Soil image</b>
                <span>EfficientNetB2</span>
                <strong>Soil class</strong>
              </p>
              <p>
                <b>Soil features</b>
                <span>Serialized model</span>
                <strong>Crop recommendation</strong>
              </p>
            </div>
            <ArchitectureDiagram />
          </>
        )}
        {c.features.length > 0 && (
          <>
            <h2>Capabilities</h2>
            <ul className="feature-list">
              {c.features.map((f) => (
                <li key={f.name}>
                  <span>{f.name}</span>
                  <strong>{f.status}</strong>
                </li>
              ))}
            </ul>
          </>
        )}
        <h2>{slug === 'jarvis' ? 'Proposed stack' : 'Areas of work'}</h2>
        <p>{c.stack.join(' · ')}</p>
        {c.source && (
          <a className="text-link" href={c.source.href}>
            {c.source.label} ↗
          </a>
        )}
        <div className="case-next">
          <span className="mono">Next project</span>
          <Link to={'/work/' + next.slug}>{next.title} ↗</Link>
        </div>
      </div>
    </article>
  );
}
