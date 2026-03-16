// Model de produtos em memória para API
// Contém operações CRUD e gerencia o armazenamento de produtos.

const produtos = [];
let proximoId = 1;

function listarProdutos() {
  return produtos;
}

function buscarProdutoPorId(id) {
  return produtos.find((produto) => produto.id === Number(id));
}

function criarProduto({ nome, preco, quantidade, descricao }) {
  const produto = {
    id: proximoId++,
    nome: nome.trim(),
    preco,
    quantidade,
    descricao: descricao ? descricao.trim() : '',
    criadoEm: new Date().toISOString(),
    atualizadoEm: new Date().toISOString(),
  };

  produtos.push(produto);
  return produto;
}

function atualizarProduto(id, { nome, preco, quantidade, descricao }) {
  const produto = buscarProdutoPorId(id);
  if (!produto) return null;

  produto.nome = nome.trim();
  produto.preco = preco;
  produto.quantidade = quantidade;
  produto.descricao = descricao ? descricao.trim() : produto.descricao;
  produto.atualizadoEm = new Date().toISOString();

  return produto;
}

function deletarProduto(id) {
  const index = produtos.findIndex((produto) => produto.id === Number(id));
  if (index === -1) return null;
  return produtos.splice(index, 1)[0];
}

module.exports = {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  deletarProduto,
};
