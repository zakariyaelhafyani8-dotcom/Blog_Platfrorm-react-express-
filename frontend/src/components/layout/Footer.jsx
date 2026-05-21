import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      background: 'transparent',
      marginTop: '5rem',
      padding: '2.5rem 0',
    }}>
      <div className="container" style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
      }}>
        <div>
          <span style={{ fontFamily: 'var(--serif)', fontSize: '1.25rem', fontWeight: 700 }}>
            ✦ Vebra
          </span>
          <p style={{ fontSize: '0.82rem', color: 'var(--ink-soft)', marginTop: '0.25rem' }}>
            A place for ideas worth sharing.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <Link to="/" style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>Home</Link>
          <Link to="/login" style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>Login</Link>
          <Link to="/register" style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>Register</Link>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>
          © {new Date().getFullYear()} Inkwell. Built with React & Express.
        </p>
      </div>
    </footer>
  );
}