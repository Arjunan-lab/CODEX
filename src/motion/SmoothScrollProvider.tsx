import { useState, useEffect, useMemo, useRef, type ReactNode } from 'react';
import type Lenis from 'lenis';
import { SmoothScrollContext } from './SmoothScrollContext';
import { checkReducedMotion } from './tokens';
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(false);
  const instance = useRef<Lenis | null>(null);
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(checkReducedMotion());
    const frame = requestAnimationFrame(update);
    mq.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener('change', update);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduce' : 'full';
    if (
      reduced ||
      checkReducedMotion() ||
      !matchMedia('(hover:hover) and (pointer:fine)').matches
    )
      return;
    let active = true;
    let cleanup: (() => void) | undefined;
    import('../lib/smoothScroll').then(({ createSmoothScroll }) => {
      if (!active) return;
      const { scroll, dispose } = createSmoothScroll();
      instance.current = scroll;
      cleanup = dispose;
    });
    return () => {
      active = false;
      cleanup?.();
      instance.current = null;
    };
  }, [reduced]);
  const value = useMemo(
    () => ({
      get lenis() {
        return instance.current;
      },
      isReducedMotion: reduced,
      isLite: false,
      toggleReducedMotion: () => {
        localStorage.setItem('arjun_reduce_motion', String(!reduced));
        setReduced(checkReducedMotion());
      },
      stop: () => instance.current?.stop(),
      start: () => instance.current?.start(),
      scrollTo: (
        target: string | number | HTMLElement,
        options?: { offset?: number; immediate?: boolean },
      ) => {
        if (instance.current) {
          instance.current.scrollTo(target, options);
          return;
        }
        const el =
          typeof target === 'string' ? document.querySelector(target) : target;
        const top =
          typeof el === 'number'
            ? el
            : el
              ? el.getBoundingClientRect().top + window.scrollY
              : 0;
        window.scrollTo({
          top: top + (options?.offset ?? 0),
          behavior: 'instant',
        });
      },
    }),
    [reduced],
  );
  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
