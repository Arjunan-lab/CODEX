import { ContactForm } from './ContactForm';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLenis } from '../motion/SmoothScrollContext';
export function ContactSection() {
  const { isReducedMotion, toggleReducedMotion } = useLenis();
  const c = PERSONAL_INFO.contact;
  return (
    <footer className="night frame contact-block" id="contact">
      <div className="section-tag">Contact</div>
      <div className="contact-grid">
        <div>
          <h2>Get in touch.</h2>
          <a className="email-link" href={'mailto:' + c.email}>
            {c.email}
          </a>
          <div className="socials">
            <a href={c.github}>GitHub ↗</a>
            <a href={c.linkedin}>LinkedIn ↗</a>
          </div>
        </div>
        <ContactForm />
      </div>
      <div className="footer-end">
        <span>Arjunan V</span>
        <button onClick={toggleReducedMotion} aria-pressed={isReducedMotion}>
          Reduce motion
        </button>
        <a href="#content">Back to top ↑</a>
      </div>
    </footer>
  );
}
