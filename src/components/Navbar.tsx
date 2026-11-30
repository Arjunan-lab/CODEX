import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from '../motion/SmoothScrollContext';
const destinations = [
  ['Opening', '/'],
  ['About', '/about'],
  ['Experience', '/experience'],
  ['Projects', '/work'],
  ['Contact', '/contact'],
];
export function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { stop, start } = useLenis();
  const location = useLocation();
  useEffect(() => {
    dialog.current?.close();
  }, [location.key]);
  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      if (Math.abs(y - last) > 8) {
        setHidden(y > 150 && y > last);
        last = y;
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (!open) return;
    stop();
    return start;
  }, [open, stop, start]);
  return (
    <>
      <a href="#content" className="skip-nav">
        Skip to content
      </a>
      <header
        className={
          'nav-shell ' +
          (scrolled ? 'tinted ' : '') +
          (hidden && !open ? 'away' : '')
        }
      >
        <Link className="brand" to="/" aria-label="Arjunan V home">
          <span className="brand-sign" aria-hidden="true">
            ΛV
          </span>
          Arjunan V
        </Link>
        <div className="nav-actions">
          <Link to="/work">Selected work</Link>
          <button
            className="glass-button"
            ref={opener}
            onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
            }}
            aria-haspopup="dialog"
            aria-expanded={open}
          >
            Menu <i aria-hidden="true" />
          </button>
        </div>
      </header>
      <dialog
        className="reel-menu"
        ref={dialog}
        onClose={() => {
          setOpen(false);
          opener.current?.focus({ preventScroll: true });
        }}
        aria-label="Portfolio navigation"
      >
        <div className="menu-top">
          <span className="brand">Arjunan V</span>
          <button
            className="glass-button"
            onClick={() => dialog.current?.close()}
          >
            Close ×
          </button>
        </div>
        <nav>
          {destinations.map(([name, url]) => (
            <Link key={url} to={url} onClick={() => dialog.current?.close()}>
              {name}
            </Link>
          ))}
        </nav>
      </dialog>
    </>
  );
}
