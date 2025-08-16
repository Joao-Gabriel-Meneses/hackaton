// Para rodar: node insert_data.js
require('dotenv').config();
const { Client } = require('pg');

async function insertData() {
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

    // Inserir em cursos
    await client.query(`
      INSERT INTO cursos (nome_curso, descricao_1, descricao_2, descricao_3, descricao_4, descricao_5, imagem_curso_url)
      VALUES 
      ('Curso de Programação', 'Descrição 1', 'Descrição 2', 'Descrição 3', 'Descrição 4', 'Descrição 5', 'https://exemplo.com/imagem1.jpg'),
      ('Curso de Design', 'Desc 1', 'Desc 2', 'Desc 3', 'Desc 4', 'Desc 5', 'https://exemplo.com/imagem2.jpg');
    `);

    // Inserir em depoimentos
    await client.query(`
      INSERT INTO depoimentos (nome_aluno, depoimento, curso, imagem_aluno_url, stars)
      VALUES 
      ('João Silva', 'O curso foi excelente!', 'Curso de Programação', 'https://exemplo.com/aluno1.jpg', 5),
      ('Maria Souza', 'Aprendi muito!', 'Curso de Design', 'https://exemplo.com/aluno2.jpg', 4);
    `);

    // Inserir em login
    await client.query(`
      INSERT INTO login (login, senha)
      VALUES 
      ('admin', '123456'),
      ('usuario', 'senha123');
    `);

    // Inserir em top
    await client.query(`
      INSERT INTO top (nome, curso, imagem_aluno_top_url, data_entrada)
      VALUES 
      ('Pedro Santos', 'Curso de Programação', 'https://exemplo.com/top1.jpg', '2025-01-10'),
      ('Ana Lima', 'Curso de Design', 'https://exemplo.com/top2.jpg', '2025-02-05');
    `);

    // Inserir em contato
    await client.query(`
      INSERT INTO contato (email, nome, mensagem)
      VALUES 
      ('joao@example.com', 'João', 'Gostei muito do curso!'),
      ('maria@example.com', 'Maria', 'Quero mais informações.');
    `);

    console.log("✅ Dados inseridos com sucesso!");
  } catch (err) {
    console.error("Erro ao inserir dados:", err);
  } finally {
    await client.end();
  }
}

insertData();
