const bcrypt = require('bcryptjs');
const pool = require('./db');


async function seed() {
  // Admin user
  const hash = await bcrypt.hash('password123', 10);
  await pool.query(`
    INSERT IGNORE INTO users (name, email, password, role, bio)
    VALUES (?, ?, ?, 'admin', ?)
  `, ['Admin User', 'admin@blog.com', hash, 'Platform administrator']);

  // Categories
  const cats = [
    ['Technology', 'technology', 'Tech articles', '#3b82f6'],
    ['Design',     'design',     'Design & UX',   '#8b5cf6'],
    ['Business',   'business',   'Business tips',  '#f59e0b'],
    ['Lifestyle',  'lifestyle',  'Life & culture', '#10b981'],
  ];
  for (const [name, slug, desc, color] of cats) {
    await pool.query(
      `INSERT IGNORE INTO categories (name, slug, description, color) VALUES (?, ?, ?, ?)`,
      [name, slug, desc, color]
    );
  }

  // Sample posts
  const [userRows] = await pool.query(`SELECT id FROM users WHERE email='admin@blog.com'`);
  const [catRows]  = await pool.query(`SELECT id FROM categories LIMIT 4`);
  const authorId   = userRows[0].id;

  const posts = [
    {
      title: 'Getting Started with React 18',
      slug: 'getting-started-react-18',
      excerpt: 'Explore the new features of React 18 including concurrent rendering and automatic batching.',
      body: 'React 18 introduces a new concurrent renderer that enables features like automatic batching, transitions, and new Suspense capabilities.\n\nAutomatic batching groups multiple state updates into a single re-render for better performance.\n\nThe new `startTransition` API lets you mark some state updates as non-urgent, keeping the UI responsive during heavy re-renders.',
      category_id: catRows[0]?.id || null,
      featured: 1,
    },
    {
      title: 'Designing for Dark Mode',
      slug: 'designing-for-dark-mode',
      excerpt: 'A comprehensive guide to building beautiful dark mode experiences in modern web apps.',
      body: 'Dark mode has become a standard expectation for modern applications. Users appreciate the eye-comfort during night use and the visual elegance it provides.\n\nUsing CSS custom properties is the most maintainable approach. Define your palette in :root and override in a [data-theme="dark"] selector.\n\nDon\'t simply invert colors — carefully curate your dark palette for contrast, warmth, and readability.',
      category_id: catRows[1]?.id || null,
      featured: 0,
    },
    {
      title: 'Building a REST API with Express',
      slug: 'building-rest-api-express',
      excerpt: 'Learn how to structure a production-ready Express API with authentication, validation, and error handling.',
      body: 'Express.js remains one of the most popular choices for building Node.js APIs due to its flexibility and rich ecosystem.\n\nA well-structured Express app separates concerns into routes, controllers, models, and middleware layers.\n\nAlways validate and sanitize incoming data using libraries like express-validator before processing.',
      category_id: catRows[0]?.id || null,
      featured: 1,
    },
  ];

  for (const p of posts) {
    await pool.query(`
      INSERT IGNORE INTO posts (title, slug, excerpt, body, author_id, category_id, status, published_at, featured)
      VALUES (?, ?, ?, ?, ?, ?, 'published', NOW(), ?)
    `, [p.title, p.slug, p.excerpt, p.body, authorId, p.category_id, p.featured]);
  }

  console.log('✅ Seed complete. Admin: admin@blog.com / password123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });