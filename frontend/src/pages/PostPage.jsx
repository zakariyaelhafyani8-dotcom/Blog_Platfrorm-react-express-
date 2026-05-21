import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { formatDistanceToNow, format } from 'date-fns';
import { getPost, getComments, createComment, deleteComment, deletePost } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Spinner, Flash } from '../components/ui';
import { Button,IconButton, Input, Card, Tag } from '../design/style-components';
import {Pencil, Trash} from 'lucide-react'
function CommentItem({ comment, onDelete }) {
  const { user, isAdmin } = useAuth();
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const canDelete = user && (user.id === comment.user_id || isAdmin);

  return (
    <div style={{ borderBottom: '1px solid var(--border)', padding: '1.25rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'var(--ink)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.8rem', fontWeight: 600, flexShrink: 0,
          }}>
            {comment.user_name?.[0]?.toUpperCase()}
          </div>
          <div>
            <strong style={{ fontSize: '0.9rem' }}>{comment.user_name}</strong>
            <span style={{ fontSize: '0.78rem', color: 'var(--ink-soft)', marginLeft: '0.6rem' }}>
              {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
            </span>
          </div>
        </div>
        {canDelete && (
          <Button onClick={() => onDelete(comment.id)}
            style={{ fontSize: '0.78rem', color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}>
            Delete
          </Button>
        )}
      </div>

      <p style={{ marginTop: '0.75rem', marginLeft: '3rem', color: 'var(--ink-soft)' }}>
        {comment.body}
      </p>

      {/* Replies */}
      {comment.replies?.length > 0 && (
        <div style={{ marginLeft: '3rem', marginTop: '1rem' }}>
          {comment.replies.map(r => (
            <div key={r.id} style={{
              background: 'var(--warm)', borderRadius: 8,
              padding: '0.85rem 1rem', marginBottom: '0.5rem',
            }}>
              <strong style={{ fontSize: '0.85rem' }}>{r.user_name}</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--ink-soft)', marginLeft: '0.5rem' }}>
                {formatDistanceToNow(new Date(r.created_at), { addSuffix: true })}
              </span>
              <p style={{ fontSize: '0.88rem', marginTop: '0.35rem' }}>{r.body}</p>
            </div>
          ))}
        </div>
      )}

      {/* Reply form */}
      {user && (
        <div style={{ marginLeft: '3rem', marginTop: '0.75rem' }}>
          {replyOpen ? (
            <div>
              <textarea
                className="form-input" rows={2} value={replyText}
                onChange={e => setReplyText(e.target.value)}
                placeholder="Write a reply…"
                style={{ fontSize: '0.88rem' }}
              />
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem' }}>
                <button className="btn btn-outline btn-sm"
                  disabled={submitting || !replyText.trim()}
                  onClick={async () => {
                    setSubmitting(true);
                    await onDelete('__reply__', comment.id, replyText);
                    setReplyText('');
                    setReplyOpen(false);
                    setSubmitting(false);
                  }}>
                  {submitting ? '…' : 'Reply'}
                </button>
                <button className="btn btn-sm" onClick={() => setReplyOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-soft)' }}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <Button onClick={() => setReplyOpen(true)}
              style={{ fontSize: '0.8rem', color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer' }}>
              ↩ Reply
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export default function PostPage() {
  const { slug } = useParams();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    setLoading(true);
    getPost(slug)
      .then(r => {
        setPost(r.data);
        return getComments(r.data.id);
      })
      .then(r => setComments(r.data))
      .catch(() => navigate('/404'))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    try {
      const r = await createComment(post.id, { body: commentText });
      setComments(prev => [r.data, ...prev]);
      setCommentText('');
      setFlash({ type: 'success', message: 'Comment posted!' });
    } catch {
      setFlash({ type: 'error', message: 'Failed to post comment.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (id, parentId, replyBody) => {
    if (id === '__reply__') {
      try {
        const r = await createComment(post.id, { body: replyBody, parent_id: parentId });
        setComments(prev => prev.map(c =>
          c.id === parentId ? { ...c, replies: [...(c.replies || []), r.data] } : c
        ));
      } catch { setFlash({ type: 'error', message: 'Failed to reply.' }); }
      return;
    }
    if (!window.confirm('Delete this comment?')) return;
    try {
      await deleteComment(id);
      setComments(prev => prev
        .filter(c => c.id !== id)
        .map(c => ({ ...c, replies: c.replies?.filter(r => r.id !== id) || [] }))
      );
    } catch { alert('Failed to delete.'); }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Permanently delete this post?')) return;
    await deletePost(post.id);
    navigate('/');
  };

  if (loading) return <Spinner center />;
  if (!post) return null;

  const readingTime = Math.max(1, Math.ceil(post.body?.split(' ')?.length / 200));

  return (
    <div className="container" style={{ paddingTop: '2.5rem' }}>

      {/* Admin bar */}
      {isAdmin && (
        <div style={{
          display: 'flex', gap: '0.75rem', marginBottom: '2rem',
          padding: '0.75rem 1rem', background: 'var(--warm)',
          borderRadius: 8, border: '1px solid var(--border)',
        }}>
          <Link to={`/admin/posts/${post.id}/edit`} ><Button><Pencil size={16}/> Edit</Button></Link>
          <Button  className="btn btn-danger btn-sm" onClick={handleDeletePost}><Trash size={16}/> Delete</Button>
        </div>
      )}

      {/* Article header */}
      <header style={{ maxWidth: 760, margin: '0 auto 2rem', textAlign: 'center' }}>
        {post.category_name && (
          <Link to={`/?category=${post.category_slug}`}>
            <span className="badge" style={{
              background: (post.category_color || '#c8614f') + '20',
              color: post.category_color || 'var(--accent)',
              marginBottom: '1rem', display: 'inline-block',
            }}>{post.category_name}</span>
          </Link>
        )}

        <h1 style={{
          fontFamily: 'var(--serif)',
          fontSize: 'clamp(2rem, 5vw, 3.2rem)',
          lineHeight: 1.15, color: 'var(--ink)', margin: '0.75rem 0',
        }}>{post.title}</h1>

        {post.excerpt && (
          <p style={{ fontSize: '1.1rem', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            {post.excerpt}
          </p>
        )}

        <div style={{
          display: 'flex', gap: '1.5rem', justifyContent: 'center',
          flexWrap: 'wrap', fontSize: '0.83rem', color: 'var(--ink-soft)',
        }}>
          <span>By <strong>{post.author_name}</strong></span>
          {post.published_at && <span>{format(new Date(post.published_at), 'MMM d, yyyy')}</span>}
          <span>{readingTime} min read</span>
          <span>{Number(post.views).toLocaleString()} views</span>
        </div>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1rem' }}>
            {post.tags.map(t => (
              <Tag key={t.id}>#{t.name}</Tag>
            ))}
          </div>
        )}
      </header>

      {/* Cover image */}
      {post.cover_image && (
        <img src={`http://localhost:5000/uploads/${post.cover_image}`} alt={post.title}
          style={{
            width: '100%', maxHeight: 500, objectFit: 'cover',
            borderRadius: 'var(--radius)', marginBottom: '2.5rem',
          }} />
      )}

      {/* Body */}
      <div style={{
        maxWidth: 760, margin: '0 auto',
        fontSize: '1.05rem', lineHeight: 1.85, color: '#eeeef4',
      }}>
        {post.body?.split('\n').map((para, i) => para.trim()
          ? <p key={i} style={{ marginBottom: '1.4rem' }}>{para}</p>
          : <br key={i} />
        )}
      </div>

      {/* Related */}
      {post.related?.length > 0 && (
        <div style={{
          maxWidth: 760, margin: '4rem auto 0',
          borderTop: '1px solid var(--border)', paddingTop: '2rem',
        }}>
          <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', marginBottom: '1.25rem' }}>
            Related Articles
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {post.related.map(r => (
              <Link key={r.id} to={`/posts/${r.slug}`}>
                <Card className="card" style={{ padding: '1rem' }}>
                  <p style={{ fontFamily: 'var(--serif)', fontWeight: 600, fontSize: '1rem', lineHeight: 1.3 }}>
                    {r.title}
                  </p>
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                    {r.published_at ? formatDistanceToNow(new Date(r.published_at), { addSuffix: true }) : ''}
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Comments */}
      <div style={{
        maxWidth: 760, margin: '4rem auto 0',
        borderTop: '1px solid var(--border)', paddingTop: '2rem',
      }}>
        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', marginBottom: '1.5rem' }}>
          {comments.length} Comments
        </h3>

        <Flash type={flash?.type} message={flash?.message} />

        {user ? (
          <form onSubmit={handleComment} style={{ marginBottom: '2rem' }}>
            <div className="form-group">
              <Input className="form-input" rows={4}
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Share your thoughts…" required />
            </div>
            <Button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Posting…' : 'Post Comment'}
            </Button>
          </form>
        ) : (
          <div style={{
            background: 'var(--warm)', borderRadius: 8, padding: '1.25rem',
            marginBottom: '2rem', textAlign: 'center',
          }}>
            <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 500 }}>Login</Link>
            {' '}to join the conversation.
          </div>
        )}

        {comments.map(c => (
          <CommentItem key={c.id} comment={c} onDelete={handleDeleteComment} />
        ))}

        {comments.length === 0 && (
          <p style={{ color: 'var(--ink-soft)', textAlign: 'center', padding: '2rem 0' }}>
            No comments yet. Be the first!
          </p>
        )}
      </div>
    </div>
  );
}