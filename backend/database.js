const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'zarvis.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    page TEXT NOT NULL,
    section TEXT NOT NULL,
    key TEXT NOT NULL,
    value TEXT NOT NULL,
    type TEXT DEFAULT 'text',
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(page, section, key)
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT,
    order_index INTEGER DEFAULT 0,
    visible INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT UNIQUE NOT NULL,
    value TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const bcrypt = require('bcryptjs');
const checkAdmin = db.prepare('SELECT * FROM users WHERE username = ?').get('admin');
if (!checkAdmin) {
  const hashedPassword = bcrypt.hashSync('admin', 10);
  db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run('admin', hashedPassword);
  console.log('Default admin user created');
}

const checkContent = db.prepare('SELECT COUNT(*) as count FROM content').get();
if (checkContent.count === 0) {
  const insertContent = db.prepare('INSERT INTO content (page, section, key, value, type) VALUES (?, ?, ?, ?, ?)');
  
  insertContent.run('home', 'hero', 'title', 'Zarvis', 'text');
  insertContent.run('home', 'hero', 'subtitle', 'Ultra-Luxury International Trade', 'text');
  insertContent.run('home', 'hero', 'description', 'Where Swiss precision meets Parisian elegance. Discretion, security, and impeccable craftsmanship in every transaction.', 'text');
  
  insertContent.run('home', 'about', 'title', 'The Zarvis Standard', 'text');
  insertContent.run('home', 'about', 'content', 'We operate at the intersection of tradition and innovation, providing bespoke international trade solutions for discerning clients who demand excellence without compromise.', 'text');
  
  insertContent.run('services', 'header', 'title', 'Our Services', 'text');
  insertContent.run('services', 'header', 'subtitle', 'Tailored solutions for sophisticated global commerce', 'text');
  
  insertContent.run('contact', 'header', 'title', 'Connect With Us', 'text');
  insertContent.run('contact', 'info', 'email', 'contact@zarvis.luxury', 'text');
  insertContent.run('contact', 'info', 'phone', '+41 22 123 4567', 'text');
  
  console.log('Default content created');
}

const checkServices = db.prepare('SELECT COUNT(*) as count FROM services').get();
if (checkServices.count === 0) {
  const insertService = db.prepare('INSERT INTO services (title, description, icon, order_index) VALUES (?, ?, ?, ?)');
  
  insertService.run('Luxury Goods Trading', 'Curated acquisition and distribution of the world\'s finest luxury products with absolute discretion.', 'gem', 1);
  insertService.run('Private Banking Integration', 'Seamless coordination with premier financial institutions for secure, confidential transactions.', 'shield', 2);
  insertService.run('Bespoke Logistics', 'White-glove transportation and customs solutions tailored to your unique requirements.', 'truck', 3);
  insertService.run('Market Intelligence', 'Exclusive insights and strategic guidance for sophisticated international commerce.', 'brain', 4);
  
  console.log('Default services created');
}

const checkSettings = db.prepare('SELECT COUNT(*) as count FROM settings').get();
if (checkSettings.count === 0) {
  const insertSetting = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');
  
  insertSetting.run('company_name', 'Zarvis');
  insertSetting.run('tagline', 'Ultra-Luxury International Trade');
  insertSetting.run('contact_email', 'contact@zarvis.luxury');
  insertSetting.run('contact_phone', '+41 22 123 4567');
  insertSetting.run('address', 'Geneva, Switzerland');
  
  console.log('Default settings created');
}

module.exports = db;
