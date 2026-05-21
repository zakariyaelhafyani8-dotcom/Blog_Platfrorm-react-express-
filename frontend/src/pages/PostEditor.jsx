import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPost, updatePost, getCategories } from '../services/api';
import api from '../services/api';
import { Flash, Spinner } from '../components/ui';
import {Button, Input} from '../design/style-components';
export default function PostEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: '', excerpt: '', body: '',
    category_id: '', status: 'draft',
    featured: false, tags: [],
  });
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState('');
  const [categories, setCategories] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEdit);
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    getCategories().then(r => setCategories(r.data));
    if (isEdit) {
      api.get(`/posts/admin/all`).then(r => {
        // Fetch single post for edit
        api.get(`/posts/${id}/edit-data`).catch(() => {
          // fallback: fetch via admin list is impractical; fetch by id directly
        });
      });
      // Load post data for editing
      api.get(`/posts/admin/all`).then(r => {
        // We need a dedicated endpoint; use workaround via the posts list
        // Better: fetch all admin posts and find by ID
        const post = r.data?.posts?.find(p => p.id === Number(id));
        if (post) {
          // Limited data from list — for full body, we'll need a GET /posts/:slug
          // The editor will need the full body, fetch it:
          api.get(`/posts/${post.slug}`)
            .then(res => {
              const p = res.data;
              setForm({
                title: p.title, excerpt: p.excerpt || '', body: p.body || '',
                category_id: p.category_id || '', status: p.status || 'draft',
                featured: Boolean(p.featured),
                tags: p.tags?.map(t => t.name) || [],
              });
              if (p.cover_image) setCoverPreview(`/uploads/${p.cover_image}`);
            })
            .finally(() => setFetchLoading(false));
        } else {
          setFetchLoading(false);
        }
      });
    }
  }, [id]);

  const handle = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const addTag = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const t = tagInput.trim().replace(/,$/, '');
      if (t && !form.tags.includes(t)) {
        setForm(f => ({ ...f, tags: [...f.tags, t] }));
      }
      setTagInput('');
    }
  };

  const removeTag = (t) => setForm(f => ({ ...f, tags: f.tags.filter(x => x !== t) }));

  const handleCover = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.body) return setFlash({ type: 'error', message: 'Title and body are required.' });

    setLoading(true); setFlash(null);

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (k === 'tags') v.forEach(t => fd.append('tags[]', t));
      else fd.append(k, v);
    });
    if (coverFile) fd.append('cover_image', coverFile);

    try {
      if (isEdit) {
        await updatePost(id, fd);
        setFlash({ type: 'success', message: 'Post updated!' });
      } else {
        const r = await createPost(fd);
        setFlash({ type: 'success', message: 'Post created!' });
        setTimeout(() => navigate(`/posts/${r.data.slug}`), 1200);
      }
    } catch (err) {
      setFlash({ type: 'error', message: err.response?.data?.message || 'Save failed.' });
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) return <Spinner center />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2rem' }}>
          {isEdit ? 'Edit Post' : 'New Post'}
        </h2>
        <Button className="btn btn-primary" onClick={submit} disabled={loading}>
          {loading ? 'Saving…' : isEdit ? '💾 Update' : '🚀 Publish'}
        </Button>
      </div>

      <Flash type={flash?.type} message={flash?.message} />

      <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', alignItems: 'start' }}>

        {/* Main */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <Input name="title" className="form-input" value={form.title}
                onChange={handle} placeholder="Enter post title…" required />
            </div>
            <div className="form-group">
              <label className="form-label">Excerpt</label>
              <Input name="excerpt" className="form-input" rows={3}
                value={form.excerpt} onChange={handle}
                placeholder="Short summary shown in listings…" />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Body *</label>
              <Input name="body" className="form-input" rows={20}
                value={form.body} onChange={handle}
                placeholder="Write your article here…" required />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Publish */}
          <div className="card" style={{ padding: '1.25rem' }}>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Publish</h4>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select name="status" className="form-input" value={form.status} onChange={handle}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <input type="checkbox" id="featured" name="featured"
                checked={form.featured} onChange={handle} />
              <label htmlFor="featured" style={{ fontSize: '0.88rem', cursor: 'pointer' }}>
                ⭐ Mark as Featured
              </label>
            </div>
            <Button type="submit" className="btn btn-primary"
              disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? 'Saving…' : isEdit ? '💾 Update Post' : '🚀 Publish Post'}
            </Button>
          </div>

          {/* Category */}
          <div className="card" style={{ padding: '1.25rem' }}>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Category</h4>
            <select name="category_id" className="form-input" value={form.category_id} onChange={handle}>
              <option value="">— None —</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          {/* Tags */}
          <div className="card" style={{ padding: '1.25rem' }}>
            <h4 style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Tags</h4>
            <Input
              className="form-input" placeholder="Type tag + Enter"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={addTag}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.75rem' }}>
              {form.tags.map(t => (
                <span key={t} onClick={() => removeTag(t)} style={{
                  background: 'var(--warm)', padding: '0.2rem 0.65rem',
                  borderRadius: 20, fontSize: '0.78rem', cursor: 'pointer',
                  border: '1px solid var(--border)',
                }}>#{t} ×</span>
              ))}
            </div>
          </div>

          {/* Cover image */}
          <div className="card" style={{ padding: '1.25rem' }}>
            <h4 style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Cover Image</h4>
            {coverPreview && (
              <img src={coverPreview} alt="Preview"
                style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8, marginBottom: '0.75rem' }} />
            )}
            <Input type="file" accept="image/*" onChange={handleCover}
              style={{ fontSize: '0.82rem' }} />
          </div>
        </div>
      </form>
    </div>
  );
}