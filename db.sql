CREATE TABLE cursos (
  id SERIAL PRIMARY KEY,
  nome_curso VARCHAR(255) UNIQUE NOT NULL,
  descricao_1 TEXT NOT NULL,
  descricao_2 TEXT NOT NULL,
  descricao_3 TEXT NOT NULL,
  descricao_4 TEXT NOT NULL,
  descricao_5 TEXT NOT NULL,
  imagem_curso_url TEXT NOT NULL
);

CREATE TABLE depoimentos (
  id SERIAL PRIMARY KEY,
  nome_aluno VARCHAR(255) NOT NULL,
  depoimento TEXT NOT NULL,
  curso VARCHAR(255) NOT NULL,
  imagem_aluno_url TEXT NOT NULL,
  stars INT NOT NULL
);

CREATE TABLE login (
  id SERIAL PRIMARY KEY,
  login VARCHAR(255) NOT NULL,
  senha VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE top (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  curso VARCHAR(255) NOT NULL,
  imagem_aluno_top_url TEXT NOT NULL,
  data_entrada VARCHAR(255) NOT NULL
);

CREATE TABLE contato (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  nome VARCHAR(255) NOT NULL,
  mensagem TEXT NOT NULL,
  data_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);