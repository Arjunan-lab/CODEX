import { useEffect, useRef, type ReactElement } from 'react';
import { useLenis } from './SmoothScrollContext';
export function Magnetic({
  children,
  strength = 0.15,
  className = '',
}: {
  children: ReactElement;
  strength?: number;
  className?: string;
}) {
  const el = useRef<HTMLDivElement>(null);
  const { isReducedMotion } = useLenis();
  useEffect(() => {
    const node = el.current;
    if (
      !node ||
      isReducedMotion ||
      !matchMedia('(hover:hover) and (pointer:fine)').matches
    )
      return;
    const move = (event: PointerEvent) => {
      const r = node.getBoundingClientRect();
      node.style.transform =
        'translate(' +
        (event.clientX - r.left - r.width / 2) * strength +
        'px,' +
        (event.clientY - r.top - r.height / 2) * strength +
        'px)';
    };
    const reset = () => {
      node.style.transform = '';
    };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', reset);
    return () => {
      reset();
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', reset);
    };
  }, [isReducedMotion, strength]);
  return (
    <div ref={el} className={'inline-block magnetic ' + className}>
      {children}
    </div>
  );
}
