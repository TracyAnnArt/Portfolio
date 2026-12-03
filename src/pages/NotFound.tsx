import { Link } from 'react-router';
import { KineticText } from '../components/KineticText';
import { useMeta } from '../hooks/useMeta';
import { projects } from '../content/projects';

export default function NotFound() {
  useMeta('Page not found');
  return (
    <section className="container" style={{ minHeight: '80svh', display: 'grid', alignContent: 'center', gap: 'var(--space-m)', paddingTop: '8rem' }}>
      <p className="eyebrow">404</p>
      <KineticText text="Lost in the ruins." className="nf-title" />
      <p style={{ maxWidth: '48ch', color: 'var(--muted)', fontSize: 'var(--step-1)' }}>
        This page doesn’t exist—or it was excavated somewhere else. Try one of these instead:
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Link to="/" className="btn btn-primary">Back home</Link>
        {projects.map((p) => (
          <Link key={p.slug} to={`/work/${p.slug}`} className="btn btn-ghost">{p.title}</Link>
        ))}
      </div>
      <style>{`.nf-title{font-size:var(--step-5);font-weight:500;letter-spacing:-0.04em;line-height:.95}`}</style>
    </section>
  );
}
