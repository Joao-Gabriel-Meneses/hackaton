require('dotenv').config();
const fs = require('fs');
const { Client } = require('pg');

async function createTables() {
  const client = new Client({
    host: process.env.PGHOST,
    port: process.env.PGPORT,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log("Conectado ao PostgreSQL.");

    // Lendo o arquivo db.sql
    const sql = fs.readFileSync('db.sql', 'utf8');
    await client.query(sql);

    console.log("Tabelas criadas com sucesso!");
  } catch (err) {
    console.error("Erro ao criar tabelas:", err);
  } finally {
    await client.end();
  }
}

createTables();
