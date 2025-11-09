const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'to_do',
  password: 'Sinan@2003',
  port: 5432,
});

async function checkConnection() {
  try {
    await pool.query('SELECT 1');
    console.log('Connected to PostgreSQL database successfully');
  } catch (err) {
    console.error('Failed to connect to PostgreSQL database:', err);
    throw err;
  }
}

module.exports = { pool, checkConnection };