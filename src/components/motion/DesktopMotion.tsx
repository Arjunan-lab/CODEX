import { lazy, Suspense, useEffect, useState } from 'react';
const SceneMotion = lazy(() =>
  import('./SceneMotion').then((m) => ({ default: m.SceneMotion })),
);
export function DesktopMotion() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const mq = matchMedia(
      '(pointer:fine) and (min-width:900px) and (prefers-reduced-motion:no-preference)',
    );
    const update = () => setEnabled(mq.matches);
    const frame = requestAnimationFrame(update);
    mq.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener('change', update);
    };
  }, []);
  return enabled ? (
    <Suspense fallback={null}>
      <SceneMotion />
    </Suspense>
  ) : null;
}
