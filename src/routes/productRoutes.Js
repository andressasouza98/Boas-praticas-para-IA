const express = require('express');
const router = express.Router();

const {
  getProdutos,
  getProdutoPorId,
  postProduto,
  patchProduto,
  deleteProduto,
} = require('../routes/productRoutes.Js');

const { validarProduto } = require('../validators/productValidator');

// Rotas de produto:
// GET /produtos - lista todos
// GET /produtos/:id - busca por id
// POST /produtos - cria novo produto (validação)
// PATCH /produtos/:id - atualiza produto (validação)
// DELETE /produtos/:id - exclui produto
router.get('/', getProdutos);
router.get('/:id', getProdutoPorId);
router.post('/', validarProduto, postProduto);
router.patch('/:id', validarProduto, patchProduto);
router.delete('/:id', deleteProduto);

module.exports = router;
