import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Flash } from '../components/ui';
import {Input, Button} from '../design/style-components'

export function LoginPage() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const r = await login(form);
      loginUser(r.data.token, r.data.user);
      navigate(r.data.user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="container" style={{ paddingTop: '5rem', maxWidth: 440 }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: '2.4rem' }}>Welcome back</h1>
        <p style={{ color: 'var(--ink-soft)', marginTop: '0.5rem' }}>
          Sign in to continue to Inkwell
        </p>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        <Flash type="error" message={error} />
        <form onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <Input name="email" type="email" className="form-input"
              value={form.email} onChange={handle} required autoFocus />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <Input name="password" type="password" className="form-input"
              value={form.password} onChange={handle} required />
          </div>
          <Button className="btn btn-primary" type="submit" disabled={loading}
            style={{ width: '100%', justifyContent: 'center', padding: '0.75rem', marginTop: '0.5rem' }}>
            {loading ? 'Signing in…' : 'Sign In'}
          </Button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
          No account? <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 500 }}>Sign up</Link>
        </p>
      </div>

      {/* Demo hint */}
      <div style={{
        marginTop: '1rem', padding: '0.75rem 1rem',
        background: '#dbeafe', borderRadius: 8, fontSize: '0.82rem', color: '#1e40af',
      }}>
        <strong>Demo admin:</strong> admin@blog.com / password123
      </div>
    </div>
  );
}

/* ── Register ───────────────────────────────────────────── */
import { register } from '../services/api';

export function RegisterPage() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.password_confirmation) {
      return setError('Passwords do not match');
    }
    setError(''); setLoading(true);
    try {
      const r = await register(form);
      loginUser(r.data.token, r.data.user);
      navigate('/');
    } catch (err) {
      const msgs = err.response?.data?.errors;
      setError(msgs ? msgs.map(e => e.msg).join(', ') : err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="container" style={{ paddingTop: '5rem', maxWidth: 440 }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: '2.4rem' }}>Create account</h1>
        <p style={{ color: 'var(--ink-soft)', marginTop: '0.5rem' }}>Join the Inkwell community</p>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        <Flash type="error" message={error} />
        <form onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <Input name="name" className="form-input"
              value={form.name} onChange={handle} required autoFocus />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <Input name="email" type="email" className="form-input"
              value={form.email} onChange={handle} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <Input name="password" type="password" className="form-input"
              value={form.password} onChange={handle} required minLength={8} />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <Input name="password_confirmation" type="password" className="form-input"
              value={form.password_confirmation} onChange={handle} required />
          </div>
          <Button className="btn btn-primary" type="submit" disabled={loading}
            style={{ width: '100%', justifyContent: 'center', padding: '0.75rem', marginTop: '0.5rem' }}>
            {loading ? 'Creating…' : 'Create Account'}
          </Button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 500 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}