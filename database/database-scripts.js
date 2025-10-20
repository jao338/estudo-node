import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'admin',
  password: 'secret',
  database: 'estudo_node',
});

export default pool;
