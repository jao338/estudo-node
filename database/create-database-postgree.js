import pkg from 'pg';
const { Client } = pkg;

const adminClient = new Client({
  host: 'localhost',
  port: 5432,
  user: 'admin',
  password: 'secret',
  database: 'postgres', 
});

const targetDb = 'estudo_node';

async function ensureDatabase() {
  try {
    await adminClient.connect();

    const check = await adminClient.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [targetDb]
    );

    if (check.rowCount === 0) {
      await adminClient.query(`CREATE DATABASE ${targetDb}`);
    } 

  } catch (err) {
    throw err.message;
  } finally {
    await adminClient.end();
  }
}

async function ensureVideosTable() {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'admin',
    password: 'secret',
    database: targetDb,
  });

  try {
    await client.connect();

    await client.query(`
      CREATE TABLE IF NOT EXISTS videos (
        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        duration INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
      )`);

  } catch (err) {
    throw err.message;
  } finally {
    await client.end();
  }
}

(async () => {
  try {
    await ensureDatabase();
    await ensureVideosTable();
    
    console.log('Database and table created successfully!');
  } catch (err) {
    throw err.message;
  }finally{
    process.exit(1);
  }
})();
