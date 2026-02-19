/**
 * Test script to verify database connection and check users
 * Run: node test-db.js
 */

import dotenv from 'dotenv';
import { query, pool } from './db.js';

dotenv.config();

async function testDatabase() {
  try {
    console.log('Testing database connection...\n');
    
    // Test connection
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('✓ Database connection successful');
    console.log('  Current time:', result.rows[0].current_time);
    
    // Check if users table exists and get user count
    const userCount = await query('SELECT COUNT(*) as count FROM users');
    console.log('\n✓ Users table accessible');
    console.log('  Total users:', userCount.rows[0].count);
    
    // List all users (without passwords)
    const users = await query(`
      SELECT id, uid, username, email, phone, created_at 
      FROM users 
      ORDER BY created_at DESC
    `);
    
    if (users.rowCount === 0) {
      console.log('\n⚠ No users found in database');
      console.log('  Create a user account via /signup first');
    } else {
      console.log('\n✓ Users in database:');
      console.table(users.rows);
    }
    
    // Test email lookup
    const testEmail = 'rakshitanadagowda@gmail.com';
    const normalizedEmail = testEmail.trim().toLowerCase();
    console.log(`\nTesting lookup for: ${testEmail}`);
    const found = await query(
      `SELECT id, uid, username, email FROM users WHERE email = $1 LIMIT 1`,
      [normalizedEmail]
    );
    
    if (found.rowCount > 0) {
      console.log('✓ User found:', found.rows[0]);
    } else {
      console.log('✗ User not found with email:', normalizedEmail);
    }
    
  } catch (err) {
    console.error('\n✗ Database error:');
    console.error('  Message:', err.message);
    console.error('  Code:', err.code);
    console.error('  Details:', err);
  } finally {
    await pool.end();
    process.exit(0);
  }
}

testDatabase();
