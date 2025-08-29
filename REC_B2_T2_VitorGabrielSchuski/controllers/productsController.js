const Product = require('../models/productModel');

exports.list = async (req, res) => {
  try {
    const products = await Product.getAll();
    const totalValue = products.reduce((sum, p) => sum + (p.valor * p.quantidade), 0);
    res.render('index', { products, totalValue });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao listar produtos.');
  }
};

exports.showAddForm = (req, res) => {
  res.render('form');
};

exports.addProduct = async (req, res) => {
  try {
    const { nome, valor, quantidade, data_aquisicao } = req.body;
    await Product.create({ nome, valor: parseFloat(valor), quantidade: parseInt(quantidade,10), data_aquisicao });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao adicionar produto.');
  }
};
