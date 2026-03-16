// Validação de entrada para produto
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

module.exports = { validarProduto };