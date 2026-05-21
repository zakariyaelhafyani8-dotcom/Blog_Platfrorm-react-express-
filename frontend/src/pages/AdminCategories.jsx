import { useState, useEffect } from 'react';
import { getCategories, createCategory, deleteCategory } from '../services/api';
import { Flash, Spinner } from '../components/ui';
import {Input, Button} from '../design/style-components'
export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', description: '', color: '#c8614f' });
  const [flash, setFlash] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    getCategories().then(r => setCategories(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createCategory(form);
      setFlash({ type: 'success', message: 'Category created!' });
      setForm({ name: '', description: '', color: '#c8614f' });
      load();
    } catch (err) {
      setFlash({ type: 'error', message: err.response?.data?.message || 'Failed.' });
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category? Posts will be unlinked.')) return;
    await deleteCategory(id);
    load();
  };

  return (
    <div>
      <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2rem', marginBottom: '1.5rem' }}>Categories</h2>

      <Flash type={flash?.type} message={flash?.message} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>

        {/* Create form */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', marginBottom: '1rem' }}>New Category</h3>
          <form onSubmit={submit}>
            <div className="form-group">
              <label className="form-label">Name *</label>
              <Input className="form-input" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Technology" required />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <Input className="form-input" rows={2} value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                placeholder="Short description…" />
            </div>
            <div className="form-group">
              <label className="form-label">Color</label>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Input type="color" value={form.color}
                  onChange={e => setForm(f => ({ ...f, color: e.target.value }))}
                  style={{ width: 48, height: 36, cursor: 'pointer', border: 'none', borderRadius: 6 }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>{form.color}</span>
              </div>
            </div>
            <Button className="btn btn-primary" type="submit" disabled={saving}>
              {saving ? 'Creating…' : '+ Create Category'}
            </Button>
          </form>
        </div>

        {/* List */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', marginBottom: '1rem' }}>
            All Categories ({categories.length})
          </h3>
          {loading ? <Spinner /> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {categories.map(c => (
                <div key={c.id} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '0.75rem 1rem', background: 'var(--warm)', borderRadius: 8,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: 14, height: 14, borderRadius: '50%',
                      background: c.color, flexShrink: 0,
                    }} />
                    <div>
                      <strong style={{ fontSize: '0.9rem' }}>{c.name}</strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-soft)', marginLeft: '0.5rem' }}>
                        ({c.post_count} posts)
                      </span>
                    </div>
                  </div>
                  <Button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>
                    Delete
                  </Button>
                </div>
              ))}
              {categories.length === 0 && (
                <p style={{ color: 'var(--ink-soft)', fontSize: '0.88rem' }}>No categories yet.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}