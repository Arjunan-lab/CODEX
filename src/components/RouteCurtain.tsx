import { lazy, Suspense, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '../motion/SmoothScrollContext';
const Transition = lazy(() => import('./motion/PageTransition'));
export function RouteTransitionWrapper({ children }: { children: ReactNode }) {
  const { pathname } = useLocation(),
    [initial] = useState(pathname);
  const { isReducedMotion } = useLenis();
  return (
    <>
      {children}
      {!isReducedMotion && pathname !== initial && (
        <Suspense fallback={null}>
          <Transition key={pathname} />
        </Suspense>
      )}
    </>
  );
}
