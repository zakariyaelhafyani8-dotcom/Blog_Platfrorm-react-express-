import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import './design/style-components';
import './design/style-system.css';

import ProfilePage from './pages/ProfilePage';
import HomePage from './pages/HomPage';
import PostPage from './pages/PostPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import {
  AdminLayout,
  AdminDashboard,
  AdminPosts,
  AdminComments,
  AdminUsers,
} from './pages/AdminPages';
import PostEditor from './pages/PostEditor';
import AdminCategories from './pages/AdminCategories';

function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return !user ? children : <Navigate to="/" replace />;
}

function BlogLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public blog */}
          <Route path="/" element={<BlogLayout><HomePage /></BlogLayout>} />
          <Route path="/posts/:slug" element={<BlogLayout><PostPage /></BlogLayout>} />
          <Route path='/profile' element= {<ProfilePage/>} />
          {/* Auth */}
          <Route path="/login" element={

            <BlogLayout><LoginPage /></BlogLayout>

          } />
          <Route path="/register" element={

            <BlogLayout><RegisterPage /></BlogLayout>

          } />

          {/* Admin */}
          
            <Route path="/admin" element={<BlogLayout><AdminLayout /></BlogLayout>}>
              <Route index element={<AdminDashboard />}/>
              <Route path="posts" element={<AdminPosts />} />
              <Route path="posts/new" element={<PostEditor />} />
              <Route path="posts/:id/edit" element={<PostEditor />} />
              <Route path="comments" element={<AdminComments />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="categories" element={<AdminCategories />} />
            </Route>
          

          {/* 404 */}
          <Route path="*" element={
            <BlogLayout>
              <div className="container" style={{ textAlign: 'center', paddingTop: '6rem', paddingBottom: '6rem' }}>
                <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🔍</div>
                <h1 style={{ fontFamily: 'var(--serif)', fontSize: '3rem' }}>404</h1>
                <p style={{ color: 'var(--ink-soft)', marginTop: '0.5rem' }}>Page not found.</p>
                <a href="/" className="btn btn-primary" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
                  ← Back Home
                </a>
              </div>
            </BlogLayout>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;