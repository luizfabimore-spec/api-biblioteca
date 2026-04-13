// =============================================
// API REST Simples - Node.js + Express + CORS
// Monolito em um único arquivo
// =============================================

const express = require('express');
const cors = require('cors');

// Criando a aplicação Express
const app = express();

// Porta do servidor
const PORT = 3000;

// Habilitando CORS (permite requisições de qualquer origem)
app.use(cors());

// Middleware para aceitar JSON no body (boa prática)
app.use(express.json());

// ===================== ROTAS =====================

// Rota principal - GET / (boas-vindas)
app.get('/', (req, res) => {
  res.status(200).json({
    mensagem: "Bem-vindo à API REST Simples! 🚀",
    status: "online",
    versao: "1.0.0",
    documentacao: "Apenas a rota GET / está disponível"
  });
});

// ===================== INICIALIZAÇÃO =====================
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando com sucesso!`);
  console.log(`🌐 Acesse no navegador: http://localhost:${PORT}`);
  console.log(`📡 Rota disponível: GET http://localhost:${PORT}/`);
});