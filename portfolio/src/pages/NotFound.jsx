import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="hero">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Nothing at this address</h1>
        <p className="lead" style={{ margin: '16px 0 28px' }}>No route to host. The page may have moved.</p>
        <Link className="btn primary" to="/">Back to the home page</Link>
      </div>
    </section>
  );
}
