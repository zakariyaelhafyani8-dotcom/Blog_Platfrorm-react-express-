import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

//Profile
export const getMyProfile = () => api.get('/profile/me');
export const updateProfileFull = (data) => api.put('/profile/update', data);
export const uploadAvatar = (file) => {
  const formData = new FormData();
  formData.append('avatar', file);

  return api.put('/profile/avatar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};
export const updateBio = (bio) =>
  api.patch('/profile/bio', { bio });

// Posts
export const getPosts = (params) => api.get('/posts', { params });
export const getPost = (slug) => api.get(`/posts/${slug}`);
export const createPost = (data) => api.post('/posts', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updatePost = (id, data) => api.put(`/posts/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deletePost = (id) => api.delete(`/posts/${id}`);
export const getAdminPosts = (params) => api.get('/posts/admin/all', { params });

// Auth
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);
export const getMe = () => api.get('/auth/me');
export const updateProfile = (data) => api.put('/auth/profile', data);

// Categories
export const getCategories = () => api.get('/categories');
export const createCategory = (data) => api.post('/categories', data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

// Comments
export const getComments = (postId) => api.get(`/posts/${postId}/comments`);
export const createComment = (postId, data) => api.post(`/posts/${postId}/comments`, data);
export const deleteComment = (id) => api.delete(`/comments/${id}`);
export const getAdminComments = (params) => api.get('/comments', { params });

// Admin
export const getStats = () => api.get('/admin/stats');
export const getAdminUsers = () => api.get('/admin/users');
export const updateUserRole = (id, role) => api.put(`/admin/users/${id}/role`, { role });

export default api;