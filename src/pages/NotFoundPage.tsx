import { Link } from 'react-router-dom';
export function NotFoundPage() {
  return (
    <section className="paper-block frame">
      <div className="section-tag">404</div>
      <h1>Page not found.</h1>
      <Link className="text-link" to="/work">
        Browse the projects
      </Link>
    </section>
  );
}
