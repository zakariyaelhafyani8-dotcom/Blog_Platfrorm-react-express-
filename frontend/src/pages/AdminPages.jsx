import { useState, useEffect } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { getStats, getAdminPosts, getAdminComments, getAdminUsers, deletePost, deleteComment, updateUserRole } from '../services/api';
import { Spinner, Pagination, Flash } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import {Button,Card} from '../design/style-components'
import {
  FileText,     // posts
  MessageCircle, // comments
  Tag,          // categories
  Image,        // media
  Pencil,       // edit
  Trash,        // delete
  Plus,         // add
  Eye,           // view
  User2Icon,
  Tags,
  LogOut,
  User,
  Check
} from "lucide-react";

/* ── Sidebar ──────────────────────────────────────────── */
function Sidebar() {
  const location = useLocation();
  const { logoutUser } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: '/admin', icon: <Tag size={18}/>,label: ' Dashboard', exact: true },
    { to: '/admin/posts',icon: <FileText size={18}/>,label: ' Posts' },
    { to: '/admin/posts/new', icon: <Pencil size={18}/>, label: ' New Post' },
    { to: '/admin/comments', icon: <MessageCircle size={18}/>, label: ' Comments' },
    { to: '/admin/users', icon: <User2Icon size={18}/>, label: ' Users' },
    { to: '/admin/categories', icon: <Tags size={18}/>, label: ' Categories' },
  ];

  const isActive = (to, exact) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <aside style={{
      width: 220, background: 'var(--ink)', color: '#fff',
      padding: '1.5rem 0.75rem', flexShrink: 0, minHeight: '100vh',
    }}>
      <Link to="/" style={{
        fontFamily: 'var(--serif)', fontSize: '1.2rem',
        fontWeight: 700, color: '#fff', display: 'block',
        padding: '0.25rem 0.75rem', marginBottom: '1.5rem',
      }}>✦ Vebra</Link>

      {links.map(l => (
        <Link key={l.to} to={l.to} style={{
          display: 'block', padding: '0.55rem 0.9rem',
          borderRadius: 8, fontSize: '0.88rem', marginBottom: '0.2rem',
          color: isActive(l.to, l.exact) ? '#fff' : 'rgba(255,255,255,0.62)',
          background: isActive(l.to, l.exact) ? 'rgba(255,255,255,0.14)' : 'transparent',
          transition: 'all .18s',
          textDecoration: 'none',
        }}>{l.icon}
          {l.label}
        </Link>
      ))}

      <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '1rem 0' }} />
      <Button onClick={() => { logoutUser(); navigate('/'); }} style={{
        display: 'block', width: '100%', padding: '0.55rem 0.9rem',
        background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)',
        fontSize: '0.88rem', textAlign: 'left', cursor: 'pointer', borderRadius: 8,
      }}><LogOut/> Logout</Button>
    </aside>
  );
}

/* ── Admin layout wrapper ─────────────────────────────── */
export function AdminLayout() {
  const { isAdmin, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAdmin) navigate('/login');
  }, [isAdmin, loading]);

  if (loading) return <Spinner center />;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '2.5rem', overflowY: 'auto', background: 'var(--paper)' }}>
        <Outlet />
      </main>
    </div>
  );
}

/* ── Dashboard home ───────────────────────────────────── */
export function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStats().then(r => setStats(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner center />;

  const statCards = [
    { label: 'Total Posts',    value: stats.total_posts,    icon: <FileText size={30}/> },
    { label: 'Published',      value: stats.published,      icon: <Check size={30}/>},
    { label: 'Comments',       value: stats.total_comments, icon: <MessageCircle size={30}/> },
    { label: 'Users',          value: stats.total_users,    icon: <User size={40}/> },
    { label: 'Total Views',    value: Number(stats.total_views).toLocaleString(), icon: <Eye size={30}/> },
  ];

  return (
    <div>
      <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '1.75rem' }}>Dashboard</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {statCards.map(s => (
          <div key={s.label} className="card" style={{ padding: '1.5rem' }}>
            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{s.icon}</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-soft)', marginTop: '0.3rem' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', marginBottom: '1rem' }}>🔥 Top Posts by Views</h3>
        <table>
          <thead><tr><th>Title</th><th>Views</th></tr></thead>
          <tbody>
            {stats.topPosts?.map(p => (
              <tr key={p.slug}>
                <td><Link to={`/posts/${p.slug}`} style={{ color: 'var(--accent)' }}>{p.title}</Link></td>
                <td>{Number(p.views).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Posts list ───────────────────────────────────────── */
export function AdminPosts() {
  const [data, setData] = useState({ posts: [], pagination: null });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [flash, setFlash] = useState(null);

  const load = (p = 1) => {
    setLoading(true);
    getAdminPosts({ page: p }).then(r => setData(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(page); }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await deletePost(id);
    setFlash({ type: 'success', message: 'Post deleted.' });
    load(page);
  };

  const statusBadge = (s) => ({
    published: { bg: '#d1fae5', color: '#065f46' },
    draft:     { bg: '#fef3c7', color: '#92400e' },
    archived:  { bg: '#f3f4f6', color: '#6b7280' },
  })[s] || {};

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2rem' }}>All Posts</h2>
        <Link to="/admin/posts/new" className="btn btn-primary">+ New Post</Link>
      </div>

      <Flash type={flash?.type} message={flash?.message} />

      {loading ? <Spinner center /> : (
        <>
          <div className="card">
            <table>
              <thead>
                <tr>
                  <th>Title</th><th>Author</th><th>Category</th>
                  <th>Status</th><th>Views</th><th>Date</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.posts.map(p => {
                  const c = statusBadge(p.status);
                  return (
                    <tr key={p.id}>
                      <td style={{ maxWidth: 240, fontWeight: 500 }}>{p.title}</td>
                      <td>{p.author_name}</td>
                      <td>{p.category_name || '—'}</td>
                      <td>
                        <span className="badge" style={{ background: c.bg, color: c.color }}>
                          {p.status}
                        </span>
                      </td>
                      <td>{Number(p.views).toLocaleString()}</td>
                      <td style={{ whiteSpace: 'nowrap', fontSize: '0.8rem', color: 'var(--ink-soft)' }}>
                        {p.published_at ? formatDistanceToNow(new Date(p.published_at), { addSuffix: true }) : '—'}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <Link to={`/posts/${p.slug}`} className="btn btn-outline btn-sm"><Button><Eye size={16}/>View</Button></Link>
                          <Link to={`/admin/posts/${p.id}/edit`} className="btn btn-outline btn-sm"><Button><Pencil size={16}/>Edit</Button></Link>
                          <Button onClick={() => handleDelete(p.id)}><Trash size={16} color='red'/></Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination pagination={data.pagination} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}

/* ── Comments ─────────────────────────────────────────── */
export function AdminComments() {
  const [data, setData] = useState({ comments: [], pagination: null });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const load = (p = 1) => {
    setLoading(true);
    getAdminComments({ page: p }).then(r => setData(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(page); }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete comment?')) return;
    await deleteComment(id);
    load(page);
  };

  return (
    <div>
      <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '1.5rem' }}>Comments</h2>
      {loading ? <Spinner center /> : (
        <>
          <Card >
            <table>
              <thead><tr><th>User</th><th>Post</th><th>Comment</th><th>Date</th><th>Action</th></tr></thead>
              <tbody>
                {data.comments.map(c => (
                  <tr key={c.id}>
                    <td>{c.user_name}</td>
                    <td>
                      <Link to={`/posts/${c.post_slug}`} style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>
                        {c.post_title?.slice(0, 80)}…
                      </Link>
                    </td>
                    <td style={{ maxWidth: 300, fontSize: '0.85rem' }}>{c.body}</td>
                    <td style={{ fontSize: '0.78rem', color: 'var(--ink-soft)', whiteSpace: 'nowrap' }}>
                      {formatDistanceToNow(new Date(c.created_at), { addSuffix: true })}
                    </td>
                    <td>
                      <Button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}><Trash size={16} color='red'/></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <Pagination pagination={data.pagination} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}

/* ── Users ────────────────────────────────────────────── */
export function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    getAdminUsers().then(r => setUsers(r.data)).finally(() => setLoading(false));
  }, []);

  const handleRole = async (id, role) => {
    await updateUserRole(id, role);
    setUsers(prev => prev.map(u => u.id === id ? { ...u, role } : u));
  };

  return (
    <div>
      <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '1.5rem' }}>Users</h2>
      {loading ? <Spinner center /> : (
        <div className="card">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Posts</th><th>Comments</th><th>Joined</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 500 }}>{u.name}</td>
                  <td style={{ fontSize: '0.85rem' }}>{u.email}</td>
                  <td>
                    {u.id === currentUser?.id
                      ? <span className="badge" style={{ background: '#d1fae5', color: '#065f46' }}>{u.role}</span>
                      : (
                        <select value={u.role} onChange={e => handleRole(u.id, e.target.value)}
                          style={{ padding: '0.3rem 0.5rem', borderRadius: 6, border: '1px solid var(--border)', fontSize: '0.82rem' }}>
                          <option value="user">user</option>
                          <option value="author">author</option>
                          <option value="admin">admin</option>
                        </select>
                      )
                    }
                  </td>
                  <td>{u.post_count}</td>
                  <td>{u.comment_count}</td>
                  <td style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                    {formatDistanceToNow(new Date(u.created_at), { addSuffix: true })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}