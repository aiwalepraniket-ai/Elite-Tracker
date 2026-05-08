import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('hydrotrack.db');
db.pragma('journal_mode = WAL');

// Schema initialization
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    weight_kg REAL DEFAULT 70,
    activity_level TEXT DEFAULT 'moderate',
    daily_goal_ml INTEGER DEFAULT 2500,
    timezone TEXT DEFAULT 'UTC',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS beverages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    name TEXT NOT NULL,
    icon TEXT NOT NULL,
    hydration_ratio REAL NOT NULL,
    caffeine_mg_per_100ml REAL DEFAULT 0,
    is_custom INTEGER DEFAULT 0,
    is_default INTEGER DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS water_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    beverage_id INTEGER NOT NULL,
    amount_ml INTEGER NOT NULL,
    hydration_ratio REAL NOT NULL,
    notes TEXT,
    logged_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (beverage_id) REFERENCES beverages(id)
  );

  CREATE TABLE IF NOT EXISTS challenges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    duration_days INTEGER NOT NULL,
    target_type TEXT NOT NULL,
    target_value INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS user_challenges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    challenge_id INTEGER NOT NULL,
    started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME,
    status TEXT DEFAULT 'active',
    progress_json TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (challenge_id) REFERENCES challenges(id)
  );

  CREATE TABLE IF NOT EXISTS user_settings (
    user_id INTEGER PRIMARY KEY,
    reminder_interval_hours REAL DEFAULT 2,
    sleep_start TEXT DEFAULT '22:00',
    sleep_end TEXT DEFAULT '07:00',
    reminders_enabled INTEGER DEFAULT 1,
    unit_system TEXT DEFAULT 'ml',
    dark_mode INTEGER DEFAULT 0,
    animal_avatar TEXT DEFAULT '🐼',
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// Seed default beverages
const defaultBeverages = [
  ['Water', '💧', 1.0, 0, 0, 1],
  ['Tea', '🍵', 0.9, 20, 0, 1],
  ['Coffee', '☕', 0.7, 80, 0, 1],
  ['Juice', '🍊', 0.85, 0, 0, 1],
  ['Milk', '🥛', 1.1, 0, 0, 1],
  ['Soda', '🥤', 0.5, 10, 0, 1],
  ['Beer', '🍺', 0.4, 0, 0, 1],
  ['Wine', '🍷', 0.3, 0, 0, 1],
  ['Sports Drink', '⚡', 0.95, 0, 0, 1],
  ['Coconut Water', '🥥', 1.0, 0, 0, 1]
];

const checkBevs = db.prepare('SELECT count(*) as count FROM beverages WHERE is_default = 1').get() as { count: number };
if (checkBevs.count === 0) {
  const insertBev = db.prepare('INSERT INTO beverages (name, icon, hydration_ratio, caffeine_mg_per_100ml, is_custom, is_default) VALUES (?, ?, ?, ?, ?, ?)');
  const insertMany = db.transaction((bevs) => {
    for (const bev of bevs) insertBev.run(bev);
  });
  insertMany(defaultBeverages);
}

// Seed default challenges
const defaultChallenges = [
  ['Morning Hydrator', 'Log water within 30 min of waking for 7 days', '🌅', 7, 'morning_log', 1],
  ['Rainbow Week', 'Drink 5 different beverages in one day', '🌈', 7, 'variety_log', 5],
  ['Streak Master', 'Hit goal 10 days in a row', '🔥', 10, 'streak', 10],
  ['Early Bird', 'Log 500ml before 9am for 5 days', '🐦', 5, 'early_log', 500],
  ['Consistency King', 'Drink every 2 hours for 3 days', '👑', 3, 'consistency', 12]
];

const checkChallenges = db.prepare('SELECT count(*) as count FROM challenges').get() as { count: number };
if (checkChallenges.count === 0) {
  const insertChallenge = db.prepare('INSERT INTO challenges (name, description, icon, duration_days, target_type, target_value) VALUES (?, ?, ?, ?, ?, ?)');
  const insertMany = db.transaction((challs) => {
    for (const chall of challs) insertChallenge.run(chall);
  });
  insertMany(defaultChallenges);
}

export default db;
