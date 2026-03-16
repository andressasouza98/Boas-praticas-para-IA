const {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  deletarProduto,
} = require('../controllers/productControllers.Js');

function getProdutos(req, res) {
  const produtos = listarProdutos();
  res.json({ sucesso: true, data: produtos });
}

function getProdutoPorId(req, res) {
  const produto = buscarProdutoPorId(req.params.id);
  if (!produto) {
    return res.status(404).json({ sucesso: false, mensagem: 'Produto não encontrado.' });
  }
  res.json({ sucesso: true, data: produto });
}

function postProduto(req, res) {
  const produtoCriado = criarProduto(req.body);
  res.status(201).json({
    sucesso: true,
    mensagem: 'Produto criado com sucesso.',
    data: produtoCriado,
  });
}

function patchProduto(req, res) {
  const produtoAtualizado = atualizarProduto(req.params.id, req.body);
  if (!produtoAtualizado) {
    return res.status(404).json({ sucesso: false, mensagem: 'Produto não encontrado.' });
  }
  res.json({ sucesso: true, mensagem: 'Produto atualizado.', data: produtoAtualizado });
}

function deleteProduto(req, res) {
  const deletado = deletarProduto(req.params.id);
  if (!deletado) {
    return res.status(404).json({ sucesso: false, mensagem: 'Produto não encontrado.' });
  }
  res.json({ sucesso: true, mensagem: 'Produto deletado com sucesso.', data: deletado });
}

module.exports = {
  getProdutos,
  getProdutoPorId,
  postProduto,
  patchProduto,
  deleteProduto,
};
