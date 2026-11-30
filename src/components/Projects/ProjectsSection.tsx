import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { chapters } from '../../data/reel';
import { useLenis } from '../../motion/SmoothScrollContext';
export function ProjectsSection() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  const { isReducedMotion } = useLenis();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.chapter));
      },
      { rootMargin: '-18% 0px -48%' },
    );
    root.current
      ?.querySelectorAll('[data-chapter]')
      .forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);
  return (
    <section id="projects" ref={root} className="night frame work-block">
      <div className="section-tag">Selected work</div>
      <div className="work-heading">
        <h2>Project reel.</h2>
        <span className="mono">Four chapters</span>
      </div>
      <div className="chapter-layout">
        <nav className="chapter-index" aria-label="Project chapters">
          {chapters.map((c, i) => (
            <a
              aria-current={active === i ? 'location' : undefined}
              key={c.slug}
              href={'#chapter-' + c.slug}
              onClick={(e) => {
                const target = document.getElementById('chapter-' + c.slug);
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({
                    behavior: isReducedMotion ? 'instant' : 'smooth',
                  });
                  target.focus({ preventScroll: true });
                }
              }}
            >
              <small>0{i + 1}</small>
              {c.title}
            </a>
          ))}
        </nav>
        <div>
          {chapters.map((c, i) => (
            <article
              className="chapter"
              id={'chapter-' + c.slug}
              key={c.slug}
              data-chapter={i}
              tabIndex={-1}
            >
              <Link
                className="chapter-art"
                onPointerMove={(e) => {
                  if (isReducedMotion || e.pointerType !== 'mouse') return;
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    '--pointer-x',
                    e.clientX - r.left + 'px',
                  );
                  e.currentTarget.style.setProperty(
                    '--pointer-y',
                    e.clientY - r.top + 'px',
                  );
                }}
                to={'/work/' + c.slug}
                aria-label={'View ' + c.title}
              >
                <img src={'/assets/' + c.image} alt={c.alt} loading="lazy" />
                <span className="view-cursor">View</span>
              </Link>
              <div className="chapter-title">
                <div>
                  <p className="mono">{c.discipline}</p>
                  <h3>
                    <Link to={'/work/' + c.slug}>{c.title}</Link>
                  </h3>
                </div>
                <Link
                  className="round-link"
                  to={'/work/' + c.slug}
                  aria-label={'Open case study for ' + c.title}
                >
                  ↗
                </Link>
              </div>
              <p>{c.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
