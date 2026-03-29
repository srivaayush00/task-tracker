const { Pool } = require('pg');

// Pool reuses connections efficiently — one pool per process
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Required for AWS RDS and most managed PostgreSQL services
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err);
});

module.exports = pool;
