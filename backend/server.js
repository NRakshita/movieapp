import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import { ensureUsersTable } from './db.js';

dotenv.config();

const app = express();

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (origin.startsWith('http://localhost:')) return cb(null, true);
    if (allowedOrigins.includes(origin)) return cb(null, true);
    return cb(new Error('CORS blocked'));
  },
}));
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', async (_req, res) => {
  try {
    // Test database connection
    const { pool } = await import('./db.js');
    await pool.query('SELECT 1');
    res.json({ ok: true, database: 'connected' });
  } catch (err) {
    res.status(503).json({ 
      ok: false, 
      database: 'disconnected',
      error: err.message 
    });
  }
});

app.use('/api/auth', authRoutes);

const port = Number(process.env.PORT || 5000);

async function start() {
  try {
    console.log('Connecting to database...');
    await ensureUsersTable();
    console.log('✓ Database connection successful');
  } catch (err) {
    console.error('✗ Database connection failed:');
    console.error('  Error:', err.message);
    console.error('  Code:', err.code);
    if (err.code === 'ENOTFOUND') {
      console.error('\n  Possible causes:');
      console.error('  - Database instance may be paused or deleted');
      console.error('  - Network connectivity issue');
      console.error('  - DNS resolution problem');
      console.error('\n  Please check:');
      console.error('  1. Verify the database is active in Aiven console');
      console.error('  2. Check your internet connection');
      console.error('  3. Verify the DATABASE_URL in backend/.env is correct');
    }
    throw err;
  }
  
  app.listen(port, () => {
    // Intentionally not logging secrets / DB URL
    console.log(`✓ Auth server running on http://localhost:${port}`);
  });
}

start().catch((err) => {
  console.error('\nFailed to start server');
  console.error(err?.message ?? err);
  process.exit(1);
});

