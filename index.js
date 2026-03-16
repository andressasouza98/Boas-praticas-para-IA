const express = require('express');
const productRoutes = require('./src/routes/productRoutes.Js');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/produtos', productRoutes);

app.use((req, res) => {
  res.status(404).json({ sucesso: false, mensagem: 'Endpoint não encontrado.' });
});

app.listen(port, () => {
  console.log(`API de produtos rodando em http://localhost:${port}`);
});
