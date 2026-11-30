require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const produtosRoutes = require('./routes/produtos');
const swaggerDoc = require('./swagger.json');

const app = express();
app.use(cors());
app.use(express.json());

// ---------- Documentação (Swagger UI via CDN, funciona na Vercel) ----------
app.get('/api-docs.json', (req, res) => res.json(swaggerDoc));
app.get('/api-docs', (req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>API Divino Pães - Swagger</title>
<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css"></head>
<body><div id="swagger-ui"></div>
<script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
<script>SwaggerUIBundle({ url: '/api-docs.json', dom_id: '#swagger-ui' });</script>
</body></html>`);
});

app.get('/', (req, res) => {
  res.json({ mensagem: 'API Divino Pães no ar', documentacao: '/api-docs', recurso: '/produtos' });
});

// ---------- Log das requisições (aparece no terminal / logs da Vercel) ----------
mongoose.set('debug', (coleção, método, ...args) => {
  console.log(`[DB] ${coleção}.${método}(${args.map((a) => JSON.stringify(a)).join(', ')})`);
});

app.use((req, res, next) => {
  const inicio = Date.now();
  const corpo = ['POST', 'PUT'].includes(req.method) ? ` body=${JSON.stringify(req.body)}` : '';
  res.on('finish', () => {
    console.log(`[REQ] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - inicio}ms)${corpo}`);
  });
  next();
});

// ---------- Conexão com o MongoDB (reaproveitada em ambiente serverless) ----------
let conexao = null;
function conectar() {
  if (!conexao) {
    conexao = mongoose.connect(process.env.MONGODB_URI).catch((err) => {
      conexao = null;
      throw err;
    });
  }
  return conexao;
}

app.use(async (req, res, next) => {
  try {
    await conectar();
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Falha ao conectar no banco de dados' });
  }
});

app.use('/produtos', produtosRoutes);

app.use((req, res) => res.status(404).json({ erro: 'Rota não encontrada' }));

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
}
