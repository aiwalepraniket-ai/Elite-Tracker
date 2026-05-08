import bcrypt from 'bcryptjs';
import Database from 'better-sqlite3';

const db = new Database('hydrotrack.db');

async function test() {
  const name = 'Test User';
  const email = 'test@gmail.com';
  const password = 'password123';
  const hashedPassword = await bcrypt.hash(password, 10);
  const weight = 70;
  const activityLevel = 'moderate';
  const goal = weight * 35;

  try {
    const info = db.prepare('INSERT INTO users (name, email, password_hash, weight_kg, activity_level, daily_goal_ml) VALUES (?, ?, ?, ?, ?, ?)')
      .run(name, email, hashedPassword, weight, activityLevel, goal);
    const userId = Number(info.lastInsertRowid);
    db.prepare('INSERT INTO user_settings (user_id) VALUES (?)').run(userId);
    console.log('Successfully registered test user');
  } catch (e) {
    console.error('Failed to register test user:', e);
  }
}

test();
