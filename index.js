// API RESTful simples para gerenciar produtos
// Usamos Express para rotas e JSON body parsing

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware para aceitar JSON no corpo da requisição
app.use(express.json());

// Banco de dados em memória (apenas para exemplo)
const produtos = [];
let proximoId = 1;

// Validação dos campos de produto para criação/edição
function validarProduto(req, res, next) {
  const { nome, preco, quantidade, descricao } = req.body;
  const erros = [];

  if (typeof nome !== 'string' || nome.trim().length < 3) {
    erros.push({ campo: 'nome', mensagem: 'Nome deve ter pelo menos 3 caracteres.' });
  }

  if (typeof preco !== 'number' || preco <= 0) {
    erros.push({ campo: 'preco', mensagem: 'Preço deve ser número maior que zero.' });
  }

  if (!Number.isInteger(quantidade) || quantidade < 0) {
    erros.push({ campo: 'quantidade', mensagem: 'Quantidade deve ser inteiro >= 0.' });
  }

  if (descricao !== undefined && typeof descricao !== 'string') {
    erros.push({ campo: 'descricao', mensagem: 'Descrição deve ser texto se fornecida.' });
  }

  if (erros.length > 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Validação falhou. Corrija os campos e tente novamente.',
      erros,
    });
  }

  next();
}

// Rota GET /produtos - lista todos os produtos
app.get('/produtos', (req, res) => {
  res.json({ sucesso: true, data: produtos });
});

// Rota GET /produtos/:id - busca produto por id
app.get('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return res.status(404).json({ sucesso: false, mensagem: 'Produto não encontrado.' });
  }

  res.json({ sucesso: true, data: produto });
});

// Rota POST /produtos - cria novo produto com validação
app.post('/produtos', validarProduto, (req, res) => {
  const { nome, preco, quantidade, descricao } = req.body;
  const novoProduto = {
    id: proximoId++,
    nome: nome.trim(),
    preco,
    quantidade,
    descricao: descricao ? descricao.trim() : '',
    criadoEm: new Date().toISOString(),
    atualizadoEm: new Date().toISOString(),
  };

  produtos.push(novoProduto);

  res.status(201).json({
    sucesso: true,
    mensagem: 'Produto criado com sucesso.',
    data: novoProduto,
  });
});

// Rota PATCH /produtos/:id - atualiza parcialmente com validação
app.patch('/produtos/:id', validarProduto, (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return res.status(404).json({ sucesso: false, mensagem: 'Produto não encontrado.' });
  }

  const { nome, preco, quantidade, descricao } = req.body;
  produto.nome = nome.trim();
  produto.preco = preco;
  produto.quantidade = quantidade;
  produto.descricao = descricao ? descricao.trim() : produto.descricao;
  produto.atualizadoEm = new Date().toISOString();

  res.json({ sucesso: true, mensagem: 'Produto atualizado.', data: produto });
});

// Rota DELETE /produtos/:id - deleta produto
app.delete('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = produtos.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ sucesso: false, mensagem: 'Produto não encontrado.' });
  }

  const [deletado] = produtos.splice(index, 1);
  res.json({ sucesso: true, mensagem: 'Produto deletado com sucesso.', data: deletado });
});

// Rota padrão para caminhos não existentes
app.use((req, res) => {
  res.status(404).json({ sucesso: false, mensagem: 'Endpoint não encontrado.' });
});

app.listen(port, () => {
  console.log(`API de produtos rodando em http://localhost:${port}`);
});
