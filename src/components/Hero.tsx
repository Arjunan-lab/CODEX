import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLenis } from '../motion/SmoothScrollContext';
import { Magnetic } from '../motion/Magnetic';
const Mesh = lazy(() => import('./three/Mesh'));
export function Hero() {
  const { isReducedMotion } = useLenis();
  const [ready, setReady] = useState(false),
    [intro, setIntro] = useState(false);
  useEffect(() => {
    if (isReducedMotion) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const enter = requestAnimationFrame(() => {
      if (!sessionStorage.getItem('reel-intro')) {
        setIntro(true);
        sessionStorage.setItem('reel-intro', '1');
      }
    });

    const end = setTimeout(() => setIntro(false), 950);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIntro(false);
    };
    window.addEventListener('keydown', key);
    const mq = matchMedia('(min-width: 800px) and (pointer:fine)');
    const enable = () => setReady(mq.matches);
    window.addEventListener('pointermove', enable, { once: true });
    mq.addEventListener('change', enable);
    return () => {
      window.removeEventListener('pointermove', enable);
      cancelAnimationFrame(enter);
      clearTimeout(end);
      mq.removeEventListener('change', enable);
      window.removeEventListener('keydown', key);
    };
  }, [isReducedMotion]);
  return (
    <section
      className={'opening ' + (intro ? 'intro-running' : '')}
      aria-labelledby="identity"
    >
      <picture>
        <source
          media="(max-width:650px)"
          srcSet="/assets/reel/mesh-small.webp"
        />
        <img
          className="hero-art"
          src="/assets/reel/mesh.webp"
          alt=""
          fetchPriority="high"
          width="1536"
          height="1024"
        />
      </picture>
      {ready && !isReducedMotion && (
        <Suspense fallback={null}>
          <Mesh />
        </Suspense>
      )}
      <div className="hero-type">
        <div className="eyeline">
          <i /> Engineering portfolio
        </div>
        <h1 id="identity">
          <span>Arjunan</span> <span>V.</span>
        </h1>
        <p className="role">
          AI/ML Engineer <span> / </span> Full-Stack Developer
        </p>
        <Magnetic strength={0.12}>
          <Link className="cta" to="/#projects">
            Explore projects <span aria-hidden="true">↗</span>
          </Link>
        </Magnetic>
      </div>
      {intro && (
        <button className="skip-intro" onClick={() => setIntro(false)}>
          Skip intro
        </button>
      )}
      <div className="opening-foot">
        <a href="#about">
          <i aria-hidden="true" /> Scroll to explore
        </a>
        <span>Coimbatore, India</span>
      </div>
    </section>
  );
}
