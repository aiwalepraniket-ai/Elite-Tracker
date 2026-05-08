import express, { Request, Response, NextFunction } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import db from './api/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-default';
const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());
  app.use(cookieParser());
  app.use(cors());

  // --- Auth Middleware ---
  const authenticateToken = (req: any, res: Response, next: NextFunction) => {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Unauthorized' });

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.status(403).json({ message: 'Forbidden' });
      req.user = user;
      next();
    });
  };

  // --- Auth Routes ---
  app.post('/api/auth/register', async (req, res) => {
    const { name, email, password, weight, activityLevel } = req.body;
    const normalizedEmail = email.toLowerCase().trim();
    console.log(`Registration attempt for: ${normalizedEmail}`);
    try {
      // Explicit case-insensitive check
      const existing = db.prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?)').get(normalizedEmail);
      if (existing) {
        console.log(`Registration failed: Email already exists: ${normalizedEmail}`);
        return res.status(400).json({ message: 'This Gmail is already registered. Please sign in instead.' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const goal = (weight || 70) * 35; // Rough estimate: 35ml per kg
      
      const info = db.prepare('INSERT INTO users (name, email, password_hash, weight_kg, activity_level, daily_goal_ml) VALUES (?, ?, ?, ?, ?, ?)')
        .run(name, normalizedEmail, hashedPassword, weight || 70, activityLevel || 'moderate', goal);
      
      const userId = Number(info.lastInsertRowid);
      db.prepare('INSERT INTO user_settings (user_id) VALUES (?)').run(userId);
      
      console.log(`Successful registration: ${normalizedEmail} (ID: ${userId})`);
      const token = jwt.sign({ id: userId, email: normalizedEmail }, JWT_SECRET);
      res.cookie('token', token, { httpOnly: true });
      res.json({ token, user: { id: userId, name, email: normalizedEmail, daily_goal_ml: goal } });
    } catch (e: any) {
      console.error(`Registration error for ${normalizedEmail}:`, e);
      let message = e.message || 'Registration failed';
      if (message.includes('UNIQUE constraint failed: users.email')) {
        message = 'This Gmail is already registered. Please sign in instead.';
      }
      res.status(400).json({ message });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const normalizedEmail = email.toLowerCase().trim();
    console.log(`Login attempt for: ${normalizedEmail}`);
    const user = db.prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?)').get(normalizedEmail) as any;
    if (!user) {
      console.log(`User not found: ${normalizedEmail}`);
      return res.status(401).json({ message: 'No account found with this Gmail. Please register first.' });
    }
    const isPasswordMatch = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordMatch) {
      console.log(`Password mismatch for: ${normalizedEmail}`);
      return res.status(401).json({ message: 'Incorrect password. please try again.' });
    }
    console.log(`Successful login for: ${normalizedEmail}`);
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
    res.cookie('token', token, { httpOnly: true });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, daily_goal_ml: user.daily_goal_ml } });
  });

  app.get('/api/auth/me', authenticateToken, (req: any, res) => {
    const user = db.prepare('SELECT id, name, email, weight_kg, activity_level, daily_goal_ml FROM users WHERE id = ?').get(req.user.id) as object;
    const settings = db.prepare('SELECT * FROM user_settings WHERE user_id = ?').get(req.user.id) as object;
    res.json({ ...user, ...settings });
  });

  app.put('/api/auth/me', authenticateToken, (req: any, res) => {
    const { weight_kg, daily_goal_ml, activity_level, animal_avatar, reminders_enabled, reminder_interval_hours, sleep_start, sleep_end } = req.body;
    const userId = req.user.id;

    db.prepare(`
      UPDATE users 
      SET weight_kg = COALESCE(?, weight_kg), 
          daily_goal_ml = COALESCE(?, daily_goal_ml), 
          activity_level = COALESCE(?, activity_level)
      WHERE id = ?
    `).run(weight_kg, daily_goal_ml, activity_level, userId);

    db.prepare(`
      UPDATE user_settings
      SET animal_avatar = COALESCE(?, animal_avatar),
          reminders_enabled = COALESCE(?, reminders_enabled),
          reminder_interval_hours = COALESCE(?, reminder_interval_hours),
          sleep_start = COALESCE(?, sleep_start),
          sleep_end = COALESCE(?, sleep_end)
      WHERE user_id = ?
    `).run(
      animal_avatar === undefined ? null : animal_avatar, 
      reminders_enabled === undefined ? null : (reminders_enabled ? 1 : 0),
      reminder_interval_hours === undefined ? null : reminder_interval_hours,
      sleep_start === undefined ? null : sleep_start,
      sleep_end === undefined ? null : sleep_end,
      userId
    );

    const user = db.prepare('SELECT id, name, email, weight_kg, activity_level, daily_goal_ml FROM users WHERE id = ?').get(userId) as object;
    const settings = db.prepare('SELECT * FROM user_settings WHERE user_id = ?').get(userId) as object;
    res.json({ ...user, ...settings });
  });

  // --- Logs Routes ---
  app.get('/api/logs/today', authenticateToken, (req: any, res) => {
    const userId = req.user.id;
    const logs = db.prepare(`
      SELECT l.*, b.name as beverage_name, b.icon as beverage_icon 
      FROM water_logs l 
      JOIN beverages b ON l.beverage_id = b.id 
      WHERE l.user_id = ? AND date(l.logged_at) = date('now')
      ORDER BY l.logged_at DESC
    `).all(userId);
    res.json(logs);
  });

  app.post('/api/logs', authenticateToken, (req: any, res) => {
    const { beverageId, amountMl, notes, loggedAt } = req.body;
    const userId = req.user.id;
    const bev = db.prepare('SELECT hydration_ratio FROM beverages WHERE id = ?').get(beverageId) as any;
    
    const info = db.prepare(`
      INSERT INTO water_logs (user_id, beverage_id, amount_ml, hydration_ratio, notes, logged_at) 
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(userId, beverageId, amountMl, bev.hydration_ratio, notes || '', loggedAt || new Date().toISOString());
    
    res.json({ id: Number(info.lastInsertRowid) });
  });

  app.put('/api/logs/:id', authenticateToken, (req: any, res) => {
    const { amountMl, beverageId, notes } = req.body;
    const { id } = req.params;
    const userId = req.user.id;

    // Verify ownership
    const log = db.prepare('SELECT * FROM water_logs WHERE id = ? AND user_id = ?').get(id, userId);
    if (!log) return res.status(404).json({ message: 'Log not found' });

    let hydrationRatio = (log as any).hydration_ratio;
    if (beverageId) {
      const bev = db.prepare('SELECT hydration_ratio FROM beverages WHERE id = ?').get(beverageId) as any;
      hydrationRatio = bev.hydration_ratio;
    }

    db.prepare(`
      UPDATE water_logs 
      SET amount_ml = ?, beverage_id = ?, notes = ?, hydration_ratio = ?, updated_at = CURRENT_TIMESTAMP 
      WHERE id = ? AND user_id = ?
    `).run(amountMl || (log as any).amount_ml, beverageId || (log as any).beverage_id, notes || (log as any).notes, hydrationRatio, id, userId);

    res.json({ success: true });
  });

  app.delete('/api/logs/:id', authenticateToken, (req: any, res) => {
    const { id } = req.params;
    const userId = req.user.id;
    db.prepare('DELETE FROM water_logs WHERE id = ? AND user_id = ?').run(id, userId);
    res.json({ success: true });
  });

  // --- Stats & Others ---
  app.get('/api/beverages', authenticateToken, (req: any, res) => {
    const userId = req.user.id;
    const bevs = db.prepare('SELECT * FROM beverages WHERE is_default = 1 OR user_id = ?').all(userId);
    res.json(bevs);
  });

  app.get('/api/stats/summary', authenticateToken, (req: any, res) => {
    const userId = req.user.id;
    const today = db.prepare(`
      SELECT 
        SUM(amount_ml) as total, 
        SUM(amount_ml * hydration_ratio) as hydrated,
        COUNT(DISTINCT strftime('%H', logged_at)) as unique_hours
      FROM water_logs 
      WHERE user_id = ? AND date(logged_at) = date('now')
    `).get(userId) as any;
    
    const user = db.prepare('SELECT daily_goal_ml FROM users WHERE id = ?').get(userId) as any;
    const goal = user?.daily_goal_ml || 2500;
    const hydrated = today.hydrated || 0;
    
    // True Hydration Score logic:
    // 70% based on intake vs goal
    // 30% based on time distribution (drinking throughout the day)
    const intakeCore = Math.min((hydrated / goal) * 70, 70);
    const timeBonus = Math.min((today.unique_hours / 12) * 30, 30); // 12 unique hours for max bonus
    const hydrationScore = Math.round(intakeCore + timeBonus);

    res.json({
      today_total: today.total || 0,
      today_hydrated: hydrated,
      goal,
      percentage: hydrated / goal,
      hydration_score: hydrationScore
    });
  });

  // --- Vite / Static ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
