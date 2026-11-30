import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '../../motion/SmoothScrollContext';
export function SceneMotion() {
  const { pathname } = useLocation();
  const { isReducedMotion } = useLenis();
  useEffect(() => {
    if (isReducedMotion) return;
    const mm = gsap.matchMedia();
    mm.add(
      '(min-width: 900px) and (min-height: 600px) and (pointer:fine)',
      () => {
        const opening = document.querySelector('.opening');
        const line = document.querySelector('.experience ol');
        if (line)
          gsap.fromTo(
            line,
            { '--line-progress': 0 },
            {
              '--line-progress': 1,
              ease: 'none',
              scrollTrigger: {
                trigger: line,
                start: 'top 82%',
                end: 'bottom 65%',
                scrub: true,
              },
            },
          );
        document.querySelectorAll('.diagram-flow path').forEach((path) =>
          gsap.fromTo(
            path,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: path,
                start: 'top 90%',
                end: 'top 55%',
                scrub: true,
              },
            },
          ),
        );
        if (opening)
          gsap.to('.opening .hero-type', {
            y: 48,
            opacity: 0.48,
            ease: 'none',
            scrollTrigger: {
              trigger: opening,
              start: 'top top',
              end: 'bottom 25%',
              scrub: true,
            },
          });
        document
          .querySelectorAll<HTMLElement>(
            '.paper-block h2,.work-heading h2,.honors h2',
          )
          .forEach((el, i) =>
            gsap.from(el, {
              x: i % 2 ? 12 : -12,
              y: 15,
              rotation: i % 2 ? 0.5 : -0.5,
              opacity: 0.5,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 94%', once: true },
            }),
          );
      },
    );
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, [pathname, isReducedMotion]);
  return null;
}
