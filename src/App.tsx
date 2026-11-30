import { lazy, Suspense, useEffect } from 'react';
import {
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { JourneyTimeline } from './components/JourneyTimeline';
import { ProjectsSection } from './components/Projects/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { SmoothScrollProvider } from './motion/SmoothScrollProvider';
import { RouteTransitionWrapper } from './components/RouteCurtain';
import { DesktopMotion } from './components/motion/DesktopMotion';
import { chapters } from './data/reel';
const CasePage = lazy(() =>
  import('./pages/CasePage').then((m) => ({ default: m.CasePage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
function Home() {
  return (
    <>
      <div className="pinned-opening">
        <Hero />
      </div>
      <About />
      <JourneyTimeline />
      <ProjectsSection />
      <SkillsSection />
    </>
  );
}
function Shell() {
  const loc = useLocation();
  const nav = useNavigationType();
  useEffect(() => {
    const c = chapters.find((x) => loc.pathname === '/work/' + x.slug);
    const title =
      c?.title ??
      {
        '/work': 'Selected work',
        '/about': 'About',
        '/experience': 'Experience',
        '/contact': 'Contact',
      }[loc.pathname] ??
      'AI/ML Engineer & Full-Stack Developer';
    document.title = 'Arjunan V | ' + title;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const url = new URL(loc.pathname, canonical?.href || window.location.href).href;
    canonical?.setAttribute('href', url);
    for (const attr of ['property', 'name']) {
      const prefix = attr === 'property' ? 'og' : 'twitter';
      for (const [k, v] of Object.entries({
        url,
        title: document.title,
        description:
          c?.summary ??
          'Arjunan V’s engineering portfolio in applied machine learning, full-stack systems and intelligent automation.',
      }))
        document
          .querySelector('meta[' + attr + '="' + prefix + ':' + k + '"]')
          ?.setAttribute('content', v);
    }
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        c?.summary ??
          'Arjunan V’s engineering portfolio in applied machine learning, full-stack systems and intelligent automation.',
      );
    const id = loc.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      const target = id ? document.getElementById(id) : null;
      if (target) {
        target.scrollIntoView({ behavior: 'instant' });
        if (id.startsWith('chapter-')) target.focus({ preventScroll: true });
      } else if (nav !== 'POP') {
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.getElementById('content')?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [loc, nav]);
  const home = loc.pathname === '/';
  return (
    <>
      <Navbar />
      <main id="content" tabIndex={-1} className={home ? '' : 'inner-route'}>
        <RouteTransitionWrapper>
          <Suspense
            fallback={<p className="frame loading">Opening project…</p>}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/experience" element={<JourneyTimeline />} />
              <Route path="/work" element={<ProjectsSection />} />
              <Route path="/work/:slug" element={<CasePage />} />
              <Route path="/contact" element={<ContactSection />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </RouteTransitionWrapper>
      </main>
      {loc.pathname !== '/contact' && <ContactSection />}
      <DesktopMotion />
    </>
  );
}
export default function App() {
  return (
    <SmoothScrollProvider>
      <Shell />
    </SmoothScrollProvider>
  );
}
