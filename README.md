# Inkwell — Blog Platform
> Built with **React 18** + **Express.js** + **MySQL**

---

## 📁 Project Structure

```
blog-platform/
├── backend/                  Express.js REST API
│   ├── src/
│   │   ├── index.js          Entry point (port 5000)
│   │   ├── config/
│   │   │   ├── db.js         MySQL connection pool
│   │   │   ├── migrate.js    Create all tables
│   │   │   └── seed.js       Insert sample data
│   │   ├── middleware/
│   │   │   ├── auth.js       JWT auth + adminOnly guard
│   │   │   └── upload.js     Multer image uploads
│   │   └── routes/
│   │       ├── auth.js       POST /register /login GET /me
│   │       ├── posts.js      Full CRUD + pagination + search
│   │       ├── categories.js GET/POST/DELETE
│   │       ├── comments.js   Nested comments + replies
│   │       └── admin.js      Stats, users, role management
│   └── package.json
│
└── frontend/                 React SPA (port 3000)
    ├── public/index.html
    └── src/
        ├── App.jsx           Routes
        ├── index.css         Cormorant Garamond editorial theme
        ├── context/
        │   └── AuthContext.jsx   JWT auth state
        ├── services/
        │   └── api.js            Axios API layer
        ├── components/
        │   ├── layout/
        │   │   ├── Navbar.jsx
        │   │   └── Footer.jsx
        │   └── ui/
        │       └── index.jsx     PostCard, Spinner, Pagination, Flash
        └── pages/
            ├── HomePage.jsx      Blog feed + featured + categories filter
            ├── PostPage.jsx      Article + comments + replies
            ├── AuthPages.jsx     Login + Register
            ├── AdminPages.jsx    Dashboard + Posts + Comments + Users
            ├── PostEditor.jsx    Create/Edit post form
            └── AdminCategories.jsx
```

---

## 🚀 Setup & Run

### 1. Prerequisites
- Node.js 18+
- MySQL 8+

### 2. Backend
```bash
cd backend
cp .env.example .env
# Edit .env with your MySQL credentials

npm install
node src/config/migrate.js    # Create tables
node src/config/seed.js       # Seed admin + sample posts
npm run dev                   # Starts on http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
npm start                     # Starts on http://localhost:3000
```

---

## 🔑 Default Credentials
| Role  | Email              | Password    |
|-------|--------------------|-------------|
| Admin | admin@blog.com     | password123 |

---

## ✅ Features

### Public
- Beautiful editorial homepage with featured post hero
- Post grid with pagination (9 per page)
- Category & search filtering
- Full article page with reading time & view counter
- Nested comments with replies (login required)
- Related posts

### Auth
- JWT-based register & login
- Protected routes via React context
- Auto-redirect on 401

### Admin Panel (`/admin`)
- Dashboard with stats (posts, users, views, comments)
- Top posts by views
- Full post management (create / edit / delete)
- Post editor with: title, body, excerpt, category, tags, cover image, status, featured flag
- Comment moderation (view + delete all)
- User management with role assignment (user / author / admin)
- Category management (create with color picker + delete)

---

## 🌐 API Endpoints

| Method | Endpoint                        | Auth     | Description         |
|--------|---------------------------------|----------|---------------------|
| POST   | /api/auth/register              | —        | Register            |
| POST   | /api/auth/login                 | —        | Login               |
| GET    | /api/auth/me                    | JWT      | Current user        |
| GET    | /api/posts                      | optional | List posts          |
| GET    | /api/posts/:slug                | optional | Single post         |
| POST   | /api/posts                      | Admin    | Create post         |
| PUT    | /api/posts/:id                  | Admin    | Update post         |
| DELETE | /api/posts/:id                  | Admin    | Delete post         |
| GET    | /api/categories                 | —        | All categories      |
| POST   | /api/categories                 | Admin    | Create category     |
| GET    | /api/posts/:id/comments         | —        | Post comments       |
| POST   | /api/posts/:id/comments         | JWT      | Add comment         |
| DELETE | /api/comments/:id               | JWT      | Delete comment      |
| GET    | /api/admin/stats                | Admin    | Dashboard stats     |
| GET    | /api/admin/users                | Admin    | All users           |
| PUT    | /api/admin/users/:id/role       | Admin    | Change user role    |
