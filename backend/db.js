import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required in backend/.env');
}

const dbUrl = new URL(process.env.DATABASE_URL);

export const pool = new Pool({
  // Parse the provided connection URL ourselves so we can enforce SSL without
  // inheriting strict verification settings that can fail with managed DB cert chains.
  host: dbUrl.hostname,
  port: dbUrl.port ? Number(dbUrl.port) : 5432,
  user: decodeURIComponent(dbUrl.username),
  password: decodeURIComponent(dbUrl.password),
  database: dbUrl.pathname?.replace(/^\//, '') || 'defaultdb',
  ssl: {
    // Aiven requires SSL; this is the standard setting for managed Postgres providers
    rejectUnauthorized: false,
  },
  // Connection pool settings
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 20000, // Increased timeout for initial connection
  // Allow both IPv4 and IPv6
  family: 0, // 0 = use both IPv4 and IPv6
});

// Handle pool errors
pool.on('error', (err) => {
  console.error('Unexpected database pool error:', err);
});

export async function ensureUsersTable() {
  try {
    const sql = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        uid VARCHAR UNIQUE NOT NULL,
        username VARCHAR NOT NULL,
        password TEXT NOT NULL,
        email VARCHAR UNIQUE NOT NULL,
        phone VARCHAR,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await pool.query(sql);
    console.log('✓ Users table ensured');
  } catch (err) {
    console.error('Failed to ensure users table:', err.message);
    throw err;
  }
}

export async function query(text, params) {
  try {
    return await pool.query(text, params);
  } catch (err) {
    console.error('Database query error:', {
      message: err.message,
      code: err.code,
      query: text.substring(0, 100),
    });
    throw err;
  }
}

