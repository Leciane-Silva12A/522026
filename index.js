const express = require('express');
const app = express();
const PORT = 5000;
const API_URL = " ";
const cors = require('cors');
app.use(cors());

app.use(express.json());

let produtos = [
    { id: 1, nome: "Teclado Mecânico", preco: 250.00 },
    { id: 2, nome: "Mouse Gamer", preco: 150.00 }
];

app.get('/', (req, res) => {
    res.json({
        message: "Bem-vindo ao Marketplace Digital!",
        instrucoes: "Acesse /produtos para comprar ou use o método POST em /vender para anunciar."
    });
});

// 2. Aba de Comprar: Listar todos os produtos
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

// 3. Aba de Vender: Adicionar um novo produto
app.post('/vender', (req, res) => {
    const novoProduto = {
        id: produtos.length + 1,
        nome: req.body.nome,
        preco: req.body.preco
    };

    if (!novoProduto.nome || !novoProduto.preco) {
        return res.status(400).json({ erro: "Dados incompletos para venda." });
    }

    produtos.push(novoProduto);
    res.status(201).json({
        mensagem: "Produto anunciado com sucesso!",
        produto: novoProduto
    });
});

app.listen(PORT, () => {
    console.log(`Servidor de vendas rodando em http://localhost:${PORT}`);
});