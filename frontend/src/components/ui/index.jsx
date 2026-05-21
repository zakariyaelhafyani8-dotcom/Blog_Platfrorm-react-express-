import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import '../../design/style-components';
import {Button,Card} from '../../design/style-components'
/* ── PostCard ──────────────────────────────────────────── */
export function PostCard({ post, featured = false }) {
  const ago = post.published_at
    ? formatDistanceToNow(new Date(post.published_at), { addSuffix: true })
    : '';

  const readingTime = Math.max(1, Math.ceil((post.body?.split(' ')?.length || 200) / 200));

  if (featured) {
    return (
      <Card style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        background: '#05316f', border: '1px solid var(--border)',
        borderRadius: 'var(--radius)', overflow: 'hidden',
        marginBottom: '3rem', boxShadow: 'var(--shadow)',
      }} className="fade-up">
        <div style={{ overflow: 'hidden', minHeight: 360 }}>
          {post.cover_image
            ? <img src={`http://localhost:5000/uploads/${post.cover_image}`} alt={post.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <div style={{
                width: '100%', height: '100%', minHeight: 360,
                background: 'linear-gradient(135deg, var(--warm) 0%, #e8e0d0 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '5rem',
              }}>📰</div>
          }
        </div>
        <div style={{
          padding: '3rem', display: 'flex',
          flexDirection: 'column', justifyContent: 'center',
        }}>
          <div style={{
            fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem',
          }}>✦ Featured</div>

          {post.category_name && (
            <Link to={`/?category=${post.category_slug}`}>
              <span className="badge" style={{
                background: post.category_color + '20',
                color: post.category_color || 'var(--accent)',
                marginBottom: '0.75rem',
              }}>{post.category_name}</span>
            </Link>
          )}

          <h1 style={{
            fontFamily: 'var(--serif)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
            lineHeight: 1.2, color: 'var(--ink)', marginBottom: '1rem',
          }}>
            <Link to={`/posts/${post.slug}`} style={{ transition: 'color .2s' }}
              onMouseEnter={e => e.target.style.color = 'var(--accent)'}
              onMouseLeave={e => e.target.style.color = 'var(--ink)'}>
              {post.title}
            </Link>
          </h1>

          <p style={{ color: 'var(--ink-soft)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
            {post.excerpt}
          </p>

          <div style={{
            display: 'flex', gap: '1.25rem', flexWrap: 'wrap',
            fontSize: '0.8rem', color: 'var(--ink-soft)', marginBottom: '1.5rem',
          }}>
            <span>By <strong>{post.author_name}</strong></span>
            <span>{ago}</span>
            <span>{readingTime} min read</span>
            <span>{Number(post.views).toLocaleString()} views</span>
          </div>

          <Link to={`/posts/${post.slug}`} className="btn btn-primary"
            style={{ width: 'fit-content' }}>Read Article →</Link>
        </div>
      </Card>
    );
  }

  return (
    <article className="card fade-up" style={{
      transition: 'box-shadow .2s, transform .2s',
      cursor: 'pointer',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.transform = '';
      }}
    >
      <div style={{ height: 200, overflow: 'hidden' }}>
        {post.cover_image
          ? <img src={`http://localhost:5000/uploads/${post.cover_image}`} alt={post.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover',
                transition: 'transform .4s' }} />
          : <div style={{
              width: '100%', height: '100%',
              background: 'linear-gradient(135deg, var(--warm) 0%, #e8e0d0 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '3.5rem',
            }}>📄</div>
        }
      </div>

      <div style={{ padding: '1.4rem' }}>
        {post.category_name && (
          <Link to={`/?category=${post.category_slug}`}>
            <span className="badge" style={{
              background: (post.category_color || '#c8614f') + '18',
              color: post.category_color || 'var(--accent)',
              marginBottom: '0.6rem',
            }}>{post.category_name}</span>
          </Link>
        )}

        <h2 style={{
          fontFamily: 'var(--serif)', fontSize: '1.2rem',
          lineHeight: 1.3, marginBottom: '0.6rem',
        }}>
          <Link to={`/posts/${post.slug}`}
            style={{ color: 'var(--ink)', transition: 'color .2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--accent)'}
            onMouseLeave={e => e.target.style.color = 'var(--ink)'}>
            {post.title}
          </Link>
        </h2>

        <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
          {post.excerpt?.slice(0, 100)}{post.excerpt?.length > 100 ? '…' : ''}
        </p>

        <div style={{
          display: 'flex', gap: '1rem', fontSize: '0.78rem',
          color: 'var(--ink-soft)', marginTop: '1rem', flexWrap: 'wrap',
        }}>
          <span>{post.author_name}</span>
          <span>{ago}</span>
          <span>{readingTime} min read</span>
        </div>
      </div>
    </article>
  );
}

/* ── Spinner ──────────────────────────────────────────── */
export function Spinner({ size = 28, center = false }) {
  return (
    <div style={center ? { display: 'flex', justifyContent: 'center', padding: '3rem' } : {}}>
      <div style={{
        width: size, height: size,
        border: '2px solid var(--border)',
        borderTopColor: 'var(--ink)',
        borderRadius: '50%',
        animation: 'spin .7s linear infinite',
        display: 'inline-block',
      }} />
    </div>
  );
}

/* ── Pagination ──────────────────────────────────────── */
export function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.pages <= 1) return null;
  const { page, pages } = pagination;

  const pages_arr = [];
  for (let i = 1; i <= pages; i++) pages_arr.push(i);

  return (
    <div style={{
      display: 'flex', justifyContent: 'center',
      gap: '0.4rem', marginTop: '3rem', flexWrap: 'wrap',
    }}>
      <Button className="btn btn-outline btn-sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        style={{ opacity: page <= 1 ? 0.4 : 1 }}>← Prev</Button>

      {pages_arr.map(p => (
        <Button key={p}
          className="btn btn-sm"
          onClick={() => onPageChange(p)}
          style={{
            background: p === page ? 'var(--ink)' : 'transparent',
            color: p === page ? '#fff' : 'var(--ink)',
            border: '1.5px solid var(--border)',
          }}>{p}</Button>
      ))}

      <Button className="btn btn-outline btn-sm"
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        style={{ opacity: page >= pages ? 0.4 : 1 }}>Next →</Button>
    </div>
  );
}

/* ── Flash message ───────────────────────────────────── */
export function Flash({ type = 'success', message }) {
  if (!message) return null;
  const colors = {
    success: { bg: '#d1fae5', color: '#065f46' },
    error:   { bg: '#fee2e2', color: '#991b1b' },
    info:    { bg: '#dbeafe', color: '#1e40af' },
  };
  const c = colors[type] || colors.info;
  return (
    <div style={{
      background: c.bg, color: c.color,
      padding: '0.75rem 1.25rem', borderRadius: 8,
      fontSize: '0.88rem', marginBottom: '1.25rem',
    }}>{message}</div>
  );
}