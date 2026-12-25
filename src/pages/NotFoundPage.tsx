import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page-content page-hero">
      <h1>Page not found</h1>
      <p className="page-hero-copy">The page may have moved or is no longer available.</p>
      <Link to="/" className="button button--blue">Return to Home</Link>
    </section>
  );
}
