import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function createSmoothScroll() {
  const scroll = new Lenis({ anchors: true, autoRaf: false, lerp: 0.12 });
  const tick = (seconds: number) => scroll.raf(seconds * 1000);
  scroll.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  return {
    scroll,
    dispose: () => {
      gsap.ticker.remove(tick);
      scroll.destroy();
    },
  };
}
