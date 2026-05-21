import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getPosts, getCategories } from '../services/api';
import { PostCard, Spinner, Pagination } from '../components/ui';
import {Button} from '../design/style-components';
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer';
export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || '';
  const search   = searchParams.get('search') || '';
  const page     = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    setLoading(true);
    const params = { page, limit: 9, category, search };

    Promise.all([
      getPosts(params),
      !category && !search && page === 1 ? getPosts({ featured: true, limit: 1 }) : Promise.resolve(null),
      getCategories(),
    ]).then(([postsRes, featRes, catsRes]) => {
      const featPost = featRes?.data?.posts?.[0] || null;
      const allPosts = postsRes.data.posts.filter(p => p.id !== featPost?.id);
      setFeatured(featPost);
      setPosts(allPosts);
      setPagination(postsRes.data.pagination);
      setCategories(catsRes.data);
    }).finally(() => setLoading(false));
  }, [category, search, page]);

  const setPage = (p) => setSearchParams(prev => { prev.set('page', p); return prev; });

  return (
    
    <div className="container" style={{ paddingTop: '2.5rem' }}>
    
      {/* Hero header */}
      {!search && !category && (
        <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            lineHeight: 1.1, fontWeight: 700,
            letterSpacing: '-1px',
          }}>
            Ideas worth<br />
            <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>reading.</em>
          </h1>
          <p style={{ color: 'var(--ink-soft)', marginTop: '1rem', fontSize: '1.05rem' }}>
            Thoughtful articles on technology, design & culture.
          </p>
        </header>
      )}

      {/* Search/filter heading */}
      {(search || category) && (
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem' }}>
            {search ? `Results for "${search}"` : `Category: ${category}`}
          </h2>
          <Button className="btn btn-outline btn-sm"
            onClick={() => setSearchParams({})}>✕ Clear</Button>
        </div>
      )}

      {/* Category bar */}
      {categories.length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          <Button
            className={`btn btn-sm ${!category ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSearchParams({})}>All</Button>
          {categories.map(c => (
            <Button key={c.id}
              className={`btn btn-sm ${category === c.slug ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSearchParams({ category: c.slug })}
              style={{ borderColor: category === c.slug ? '' : c.color + '60' }}>
              {c.name}
              <span style={{ opacity: 0.55, fontSize: '0.72rem' }}>({c.post_count})</span>
            </Button>
          ))}
        </div>
      )}

      {loading ? (
        <Spinner center />
      ) : (
        <>
          {/* Featured */}
          {featured && !search && !category && <PostCard post={featured} featured />}

          {/* Grid */}
          {posts.length > 0 ? (
            <>
              <h2 style={{
                fontFamily: 'var(--serif)', fontSize: '1.5rem',
                marginBottom: '1.5rem', paddingBottom: '0.75rem',
                borderBottom: '1px solid var(--border)',
              }}>
                {search || category ? 'Articles' : 'Latest Articles'}
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}>
                {posts.map(post => <PostCard key={post.id} post={post} />)}
              </div>
              <Pagination pagination={pagination} onPageChange={setPage} />
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--ink-soft)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
              <p>No articles found.</p>
              <Button className="btn btn-outline" style={{ marginTop: '1rem' }}
                onClick={() => setSearchParams({})}>Clear filters</Button>
            </div>
          )}
        </>
      )}
      
    </div>
  );
}