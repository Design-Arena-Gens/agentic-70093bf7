require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./database');
const authMiddleware = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/auth/login', (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }
    
    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const validPassword = bcrypt.compareSync(password, user.password);
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({ token, username: user.username });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/auth/verify', authMiddleware, (req, res) => {
  res.json({ valid: true, user: req.user });
});

app.get('/api/content', (req, res) => {
  try {
    const { page } = req.query;
    let query = 'SELECT * FROM content';
    let params = [];
    
    if (page) {
      query += ' WHERE page = ?';
      params.push(page);
    }
    
    const content = db.prepare(query).all(...params);
    res.json(content);
  } catch (error) {
    console.error('Get content error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/content/:id', authMiddleware, (req, res) => {
  try {
    const { id } = req.params;
    const { value } = req.body;
    
    const stmt = db.prepare('UPDATE content SET value = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
    const result = stmt.run(value, id);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Content not found' });
    }
    
    const updated = db.prepare('SELECT * FROM content WHERE id = ?').get(id);
    res.json(updated);
  } catch (error) {
    console.error('Update content error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/content', authMiddleware, (req, res) => {
  try {
    const { page, section, key, value, type } = req.body;
    
    const stmt = db.prepare('INSERT INTO content (page, section, key, value, type) VALUES (?, ?, ?, ?, ?)');
    const result = stmt.run(page, section, key, value, type || 'text');
    
    const created = db.prepare('SELECT * FROM content WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(created);
  } catch (error) {
    console.error('Create content error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/content/:id', authMiddleware, (req, res) => {
  try {
    const { id } = req.params;
    
    const stmt = db.prepare('DELETE FROM content WHERE id = ?');
    const result = stmt.run(id);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Content not found' });
    }
    
    res.json({ message: 'Content deleted' });
  } catch (error) {
    console.error('Delete content error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/services', (req, res) => {
  try {
    const services = db.prepare('SELECT * FROM services WHERE visible = 1 ORDER BY order_index').all();
    res.json(services);
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/services/all', authMiddleware, (req, res) => {
  try {
    const services = db.prepare('SELECT * FROM services ORDER BY order_index').all();
    res.json(services);
  } catch (error) {
    console.error('Get all services error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/services', authMiddleware, (req, res) => {
  try {
    const { title, description, icon, order_index } = req.body;
    
    const stmt = db.prepare('INSERT INTO services (title, description, icon, order_index) VALUES (?, ?, ?, ?)');
    const result = stmt.run(title, description, icon || '', order_index || 0);
    
    const created = db.prepare('SELECT * FROM services WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(created);
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/services/:id', authMiddleware, (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, icon, order_index, visible } = req.body;
    
    const updates = [];
    const params = [];
    
    if (title !== undefined) {
      updates.push('title = ?');
      params.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      params.push(description);
    }
    if (icon !== undefined) {
      updates.push('icon = ?');
      params.push(icon);
    }
    if (order_index !== undefined) {
      updates.push('order_index = ?');
      params.push(order_index);
    }
    if (visible !== undefined) {
      updates.push('visible = ?');
      params.push(visible);
    }
    
    params.push(id);
    
    const stmt = db.prepare(`UPDATE services SET ${updates.join(', ')} WHERE id = ?`);
    const result = stmt.run(...params);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Service not found' });
    }
    
    const updated = db.prepare('SELECT * FROM services WHERE id = ?').get(id);
    res.json(updated);
  } catch (error) {
    console.error('Update service error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/services/:id', authMiddleware, (req, res) => {
  try {
    const { id } = req.params;
    
    const stmt = db.prepare('DELETE FROM services WHERE id = ?');
    const result = stmt.run(id);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Service not found' });
    }
    
    res.json({ message: 'Service deleted' });
  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/settings', (req, res) => {
  try {
    const settings = db.prepare('SELECT * FROM settings').all();
    const settingsObj = {};
    settings.forEach(s => {
      settingsObj[s.key] = s.value;
    });
    res.json(settingsObj);
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/settings/:key', authMiddleware, (req, res) => {
  try {
    const { key } = req.params;
    const { value } = req.body;
    
    const stmt = db.prepare('UPDATE settings SET value = ?, updated_at = CURRENT_TIMESTAMP WHERE key = ?');
    const result = stmt.run(value, key);
    
    if (result.changes === 0) {
      const insertStmt = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');
      insertStmt.run(key, value);
    }
    
    const updated = db.prepare('SELECT * FROM settings WHERE key = ?').get(key);
    res.json(updated);
  } catch (error) {
    console.error('Update setting error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Zarvis backend running on port ${PORT}`);
});
