import pkg from 'pg';
const { Client } = pkg;

const client = new Client({
  host: 'localhost',
  port: 5432,
  user: 'admin',     
  password: 'secret',
  database: 'postgres'
});

async function createDatabase() {
  try {
    await client.connect();

    const dbName = 'estudo_node';
    const checkDb = await client.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [dbName]);

    if (checkDb.rowCount === 0) {
      console.log(`📦 Criando banco '${dbName}'...`);
      await client.query(`CREATE DATABASE ${dbName}`);
      console.log(`✅ Banco '${dbName}' criado com sucesso!`);
    } else {
      console.log(`⚙️  Banco '${dbName}' já existe.`);
    }

  } catch (err) {
    console.error('❌ Erro ao criar banco:', err.message);
  } finally {
    await client.end();
  }
}

createDatabase();
