import express from 'express';
import bcrypt from 'bcrypt';
import { query } from '../db.js';

const router = express.Router();

function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

router.post('/signup', async (req, res) => {
  try {
    const { uid, username, password, email, phone } = req.body ?? {};

    if (!isNonEmptyString(uid)) {
      return res.status(400).json({ ok: false, message: 'UID is required' });
    }
    if (!isNonEmptyString(username)) {
      return res.status(400).json({ ok: false, message: 'Username is required' });
    }
    if (!isNonEmptyString(password) || password.trim().length < 6) {
      return res.status(400).json({ ok: false, message: 'Password must be at least 6 characters' });
    }
    if (!isNonEmptyString(email)) {
      return res.status(400).json({ ok: false, message: 'Email is required' });
    }

    const cleanUid = uid.trim();
    const cleanUsername = username.trim();
    const cleanEmail = normalizeEmail(email);
    const cleanPhone = isNonEmptyString(phone) ? phone.trim() : null;

    // Prevent duplicate UID or email
    const dup = await query(
      'SELECT id FROM users WHERE uid = $1 OR email = $2 LIMIT 1',
      [cleanUid, cleanEmail]
    );
    if (dup.rowCount > 0) {
      return res.status(409).json({ ok: false, message: 'UID or email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const inserted = await query(
      `INSERT INTO users (uid, username, password, email, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, uid, username, email, phone, created_at`,
      [cleanUid, cleanUsername, hashedPassword, cleanEmail, cleanPhone]
    );

    return res.status(201).json({ ok: true, message: 'Sign-up successful', user: inserted.rows[0] });
  } catch (err) {
    // Unique constraint safety net
    if (err?.code === '23505') {
      return res.status(409).json({ ok: false, message: 'UID or email already exists' });
    }
    return res.status(500).json({ ok: false, message: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { identifier, password } = req.body ?? {};

    console.log('Login attempt:', { identifier: identifier?.substring(0, 20) + '...', hasPassword: !!password });

    if (!isNonEmptyString(identifier)) {
      return res.status(400).json({ ok: false, message: 'Username or Email is required' });
    }
    if (!isNonEmptyString(password)) {
      return res.status(400).json({ ok: false, message: 'Password is required' });
    }

    const idValue = identifier.trim();
    const normalizedId = normalizeEmail(idValue);

    console.log('Query params:', { idValue, normalizedId });

    // Query by username OR email (email is normalized for comparison)
    const found = await query(
      `SELECT id, uid, username, password, email, phone, created_at
       FROM users
       WHERE username = $1 OR email = $2
       LIMIT 1`,
      [idValue, normalizedId]
    );

    console.log('Query result:', { rowCount: found.rowCount });

    if (found.rowCount === 0) {
      return res.status(401).json({ ok: false, message: 'Invalid credentials' });
    }

    const user = found.rows[0];
    console.log('User found:', { id: user.id, username: user.username, email: user.email });
    
    const ok = await bcrypt.compare(password, user.password);
    console.log('Password match:', ok);

    if (!ok) {
      return res.status(401).json({ ok: false, message: 'Invalid credentials' });
    }

    // Never return password hash
    const { password: _pw, ...safeUser } = user;
    return res.status(200).json({ ok: true, message: 'Login successful', user: safeUser });
  } catch (err) {
    console.error('Login error:', err);
    console.error('Error details:', {
      message: err.message,
      stack: err.stack,
      code: err.code,
      name: err.name
    });
    
    // Provide more helpful error messages
    let errorMessage = 'Server error';
    if (err.code === 'ENOTFOUND' || err.code === 'ECONNREFUSED') {
      errorMessage = 'Database connection failed. Please check your database configuration.';
    } else if (err.code === 'ETIMEDOUT') {
      errorMessage = 'Database connection timed out. Please try again.';
    } else if (err.message) {
      errorMessage = `Server error: ${err.message}`;
    }
    
    return res.status(500).json({ 
      ok: false, 
      message: errorMessage,
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

export default router;

