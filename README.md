# 🚀 API Infinity School - Backend

Backend completo para o sistema da Infinity School com gerenciamento de cursos, depoimentos, login, ranking e contatos.

## 📋 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **PostgreSQL** - Banco de dados
- **pg** - Cliente PostgreSQL para Node.js
- **dotenv** - Gerenciamento de variáveis de ambiente

## 🏗️ Estrutura do Projeto

```
src/
├── index.js              # Ponto de entrada da aplicação
├── routes.js             # Definição de todas as rotas
├── db.js                 # Configuração da conexão com banco
├── controllers/          # Lógica de negócio
│   ├── cursos_controller.js
│   ├── depoimentos_controller.js
│   ├── login_controller.js
│   ├── top_controller.js
│   └── contato_controller.js
└── models/               # Acesso aos dados
    ├── cursos.js
    ├── depoimentos.js
    ├── login.js
    ├── top.js
    └── contato.js
```

## 🚀 Como Executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
Criar arquivo `.env` na raiz do projeto:
```env
PORT=3000
PGHOST=localhost
PGUSER=seu_usuario
PGPASSWORD=sua_senha
PGDATABASE=infinityschool
PGPORT=5432
```

### 3. Executar o servidor
```bash
node src/index.js
```

## 📚 Documentação da API

### Base URL
```
http://localhost:3000/api
```

## 🎓 **CURSOS**

### Listar todos os cursos
```
GET /cursos
```

### Obter curso por ID
```
GET /cursos/:id
```

### Criar novo curso
```
POST /cursos
```
**Body:**
```json
{
  "nome_curso": "Desenvolvimento Web Full Stack",
  "descricao_1": "Aprenda HTML, CSS e JavaScript",
  "descricao_2": "Desenvolvimento backend com Node.js",
  "descricao_3": "Banco de dados PostgreSQL",
  "descricao_4": "Deploy e hospedagem",
  "descricao_5": "Projetos práticos",
  "imagem_curso_url": "https://exemplo.com/imagem.jpg"
}
```

### Atualizar curso
```
PUT /cursos/:id
```

### Deletar curso
```
DELETE /cursos/:id
```

## ⭐ **DEPOIMENTOS**

### Listar todos os depoimentos
```
GET /depoimentos
```

### Obter depoimento por ID
```
GET /depoimentos/:id
```

### Obter depoimentos por curso
```
GET /depoimentos/curso/:curso
```

### Obter depoimentos por estrelas
```
GET /depoimentos/estrelas?minStars=4
```

### Criar novo depoimento
```
POST /depoimentos
```
**Body:**
```json
{
  "nome_aluno": "João Silva",
  "depoimento": "Excelente curso! Aprendi muito sobre desenvolvimento web.",
  "curso": "Desenvolvimento Web Full Stack",
  "imagem_aluno_url": "https://exemplo.com/aluno.jpg",
  "stars": 5
}
```

### Atualizar depoimento
```
PUT /depoimentos/:id
```

### Deletar depoimento
```
DELETE /depoimentos/:id
```

## 🔐 **LOGIN**

### Listar todos os logins
```
GET /logins
```

### Obter login por ID
```
GET /logins/:id
```

### Criar novo login
```
POST /logins
```
**Body:**
```json
{
  "login": "usuario@email.com",
  "senha": "senha123"
}
```

### Atualizar login
```
PUT /logins/:id
```

### Deletar login
```
DELETE /logins/:id
```

### Autenticar usuário
```
POST /login/autenticar
```
**Body:**
```json
{
  "login": "usuario@email.com",
  "senha": "senha123"
}
```

### Alterar senha
```
PUT /logins/:id/senha
```
**Body:**
```json
{
  "novaSenha": "novaSenha123"
}
```

## 🏆 **TOP (RANKING)**

### Listar todos os rankings
```
GET /top
```

### Obter ranking por ID
```
GET /top/:id
```

### Obter ranking por curso
```
GET /top/curso/:curso
```

### Obter ranking por data
```
GET /top/data/:data
```

### Obter top ranking (limitado)
```
GET /top/ranking?limit=5
```

### Obter ranking por período
```
GET /top/periodo?dataInicio=2024-01-01&dataFim=2024-12-31
```

### Criar novo ranking
```
POST /top
```
**Body:**
```json
{
  "nome": "Maria Santos",
  "curso": "Desenvolvimento Web Full Stack",
  "imagem_aluno_top_url": "https://exemplo.com/top.jpg",
  "data_entrada": "2024-01-15"
}
```

### Atualizar ranking
```
PUT /top/:id
```

### Deletar ranking
```
DELETE /top/:id
```

## 📧 **CONTATO**

### Listar todos os contatos
```
GET /contatos
```

### Obter contato por ID
```
GET /contatos/:id
```

### Obter contatos por email
```
GET /contatos/email/:email
```

### Obter contatos por período
```
GET /contatos/periodo?dataInicio=2024-01-01&dataFim=2024-12-31
```

### Obter contatos não lidos (últimos 7 dias)
```
GET /contatos/nao-lidos
```

### Obter contatos recentes
```
GET /contatos/recentes?limit=10
```

### Criar novo contato
```
POST /contatos
```
**Body:**
```json
{
  "email": "contato@exemplo.com",
  "nome": "João Silva",
  "mensagem": "Gostaria de mais informações sobre os cursos disponíveis."
}
```

### Atualizar contato
```
PUT /contatos/:id
```

### Deletar contato
```
DELETE /contatos/:id
```

## 🗄️ **BANCO DE DADOS**

### Estrutura das Tabelas

#### **cursos**
- `id` - Identificador único
- `nome_curso` - Nome do curso (único)
- `descricao_1` a `descricao_5` - Descrições detalhadas
- `imagem_curso_url` - URL da imagem do curso

#### **depoimentos**
- `id` - Identificador único
- `nome_aluno` - Nome do aluno
- `depoimento` - Texto do depoimento
- `curso` - Nome do curso
- `imagem_aluno_url` - URL da imagem do aluno
- `stars` - Avaliação (1-5 estrelas)

#### **login**
- `id` - Identificador único
- `login` - Nome de usuário/email
- `senha` - Senha do usuário (única)

#### **top**
- `id` - Identificador único
- `nome` - Nome do aluno
- `curso` - Nome do curso
- `imagem_aluno_top_url` - URL da imagem do aluno top
- `data_entrada` - Data de entrada no ranking

#### **contato**
- `id` - Identificador único
- `email` - Email do contato
- `nome` - Nome do contato
- `mensagem` - Mensagem enviada
- `data_envio` - Data e hora do envio (automático)

## 🔒 **Validações e Segurança**

- **Validação de dados**: Todos os campos obrigatórios são verificados
- **Validação de email**: Formato de email é validado
- **Validação de senha**: Mínimo de 6 caracteres
- **Validação de estrelas**: Entre 1 e 5 estrelas
- **Prepared Statements**: Proteção contra SQL Injection
- **Tratamento de erros**: Respostas de erro padronizadas

## 📊 **Status Codes**

- `200` - Sucesso
- `201` - Criado com sucesso
- `204` - Deletado com sucesso
- `400` - Dados inválidos
- `401` - Não autorizado
- `404` - Não encontrado
- `409` - Conflito (ex: login já existe)
- `500` - Erro interno do servidor

## 🚀 **Funcionalidades Especiais**

- **Filtros por curso**: Buscar depoimentos e rankings por curso específico
- **Filtros por período**: Buscar contatos e rankings por período
- **Ranking limitado**: Obter top N alunos
- **Contatos não lidos**: Mensagens dos últimos 7 dias
- **Validação de estrelas**: Sistema de avaliação 1-5 estrelas
- **Autenticação**: Sistema de login e senha
- **Alteração de senha**: Funcionalidade para trocar senha

## 🤝 **Contribuição**

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 **Licença**

Este projeto está sob a licença ISC.

---

**Desenvolvido para a Infinity School** 🎓 