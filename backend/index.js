import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';
import sqlite3 from 'sqlite3';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || '*';

const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });
const dbPath = path.join(dataDir, 'blog.db');

const db = new sqlite3.Database(dbPath);
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS posts (
      id TEXT PRIMARY KEY,
      data TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);
});

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json({ limit: '1mb' }));

const mapRowToPost = (row) => {
  if (!row) return null;
  try {
    return JSON.parse(row.data);
  } catch (error) {
    console.error('Failed to parse post JSON from DB:', error);
    return null;
  }
};

app.get('/api/posts', (req, res) => {
  db.all('SELECT * FROM posts ORDER BY datetime(created_at) DESC', [], (err, rows) => {
    if (err) {
      console.error('Failed to fetch posts', err);
      return res.status(500).json({ error: 'Failed to fetch posts' });
    }
    const posts = rows.map(mapRowToPost).filter(Boolean);
    res.json(posts);
  });
});

app.get('/api/posts/:id', (req, res) => {
  db.get('SELECT * FROM posts WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      console.error('Failed to fetch post', err);
      return res.status(500).json({ error: 'Failed to fetch post' });
    }
    const post = mapRowToPost(row);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  });
});

app.post('/api/posts', (req, res) => {
  const { title, excerpt, content, categories, category, date, id: incomingId } = req.body;
  if (!title || !excerpt || !content) {
    return res.status(400).json({ error: 'title, excerpt, and content are required' });
  }

  const nowIso = new Date().toISOString();
  const formattedDate = date || nowIso.split('T')[0].replace(/-/g, '.');
  const id = incomingId || randomUUID();

  const post = {
    id,
    title,
    excerpt,
    content,
    categories: categories && categories.length ? categories : category ? [category] : [],
    category: category || (categories && categories[0]) || '',
    date: formattedDate,
    createdAt: nowIso,
    updatedAt: nowIso
  };

  db.run(
    'INSERT INTO posts (id, data, created_at, updated_at) VALUES (?, ?, ?, ?)',
    [id, JSON.stringify(post), post.createdAt, post.updatedAt],
    function (err) {
      if (err) {
        console.error('Failed to create post', err);
        return res.status(500).json({ error: 'Failed to create post' });
      }
      res.status(201).json(post);
    }
  );
});

app.put('/api/posts/:id', (req, res) => {
  const { id } = req.params;
  const { title, excerpt, content, categories, category, date } = req.body;

  db.get('SELECT * FROM posts WHERE id = ?', [id], (selectErr, row) => {
    if (selectErr) {
      console.error('Failed to fetch post for update', selectErr);
      return res.status(500).json({ error: 'Failed to fetch post' });
    }
    const existing = mapRowToPost(row);
    if (!existing) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const nowIso = new Date().toISOString();
    const updatedPost = {
      ...existing,
      title: title ?? existing.title,
      excerpt: excerpt ?? existing.excerpt,
      content: content ?? existing.content,
      categories: categories && categories.length ? categories : existing.categories,
      category: category || (categories && categories[0]) || existing.category,
      date: date || existing.date,
      updatedAt: nowIso
    };

    db.run(
      'UPDATE posts SET data = ?, updated_at = ? WHERE id = ?',
      [JSON.stringify(updatedPost), updatedPost.updatedAt, id],
      function (updateErr) {
        if (updateErr) {
          console.error('Failed to update post', updateErr);
          return res.status(500).json({ error: 'Failed to update post' });
        }
        res.json(updatedPost);
      }
    );
  });
});

app.delete('/api/posts/:id', (req, res) => {
  db.run('DELETE FROM posts WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      console.error('Failed to delete post', err);
      return res.status(500).json({ error: 'Failed to delete post' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }
    return res.status(204).end();
  });
});

app.listen(PORT, () => {
  console.log(`Blog backend running on http://localhost:${PORT}`);
});
