import express from "express";
import cors from "cors";


require('dotenv').config();
const express = require('express');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
// permitir o domínio do frontend (Vercel)
app.use(cors({
  origin: "https://website-infinity.vercel.app"
}));

// ou liberar para todos (cuidado em produção)
app.use(cors());

const allowedTables = ['cursos', 'depoimentos', 'login', 'top', 'contato'];

// Função para buscar por ID
async function getById(table, id) {
  const result = await pool.query(`SELECT * FROM ${table} WHERE id = $1`, [id]);
  return result.rows[0] || null;
}

// Função para buscar campo específico por ID
async function getFieldById(table, id, field) {
  const result = await pool.query(`SELECT ${field} FROM ${table} WHERE id = $1`, [id]);
  return result.rows[0] || null;
}

// Rota: buscar registro inteiro pelo ID
app.get('/:table/:id', async (req, res) => {
  const { table, id } = req.params;
  
  if (!allowedTables.includes(table)) {
    return res.status(400).json({ error: 'Tabela não permitida' });
  }

  try {
    const data = await getById(table, id);
    if (!data) return res.status(404).json({ error: 'Registro não encontrado' });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

// Rota: buscar campo específico pelo ID
app.get('/:table/:id/:field', async (req, res) => {
  const { table, id, field } = req.params;
  
  if (!allowedTables.includes(table)) {
    return res.status(400).json({ error: 'Tabela não permitida' });
  }

  try {
    const data = await getFieldById(table, id, field);
    if (!data) return res.status(404).json({ error: 'Registro ou campo não encontrado' });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
