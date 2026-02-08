const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para permitir que o servidor entenda JSON
app.use(express.json());

// Rota Principal "/"
app.get('/', (req, res) => {
    res.json({
        status: "Sucesso",
        message: "Olá, Frontend! Esta mensagem veio diretamente do seu novo servidor Node.js.",
        timestamp: new Date().toISOString(),
        author: "Seu Nome"
    });
});

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso em http://localhost:${PORT}`);
});