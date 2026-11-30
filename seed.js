// Popula o banco com os produtos que já aparecem no site. Uso: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const Produto = require('./models/Produto');

const produtos = [
  { nome: 'Pão Francês', preco: 0.8, descricao: 'Unidade', imagem: 'https://img.freepik.com/fotos-premium/cesta-de-pao-frances-pao-tradicional-brasileiro_538646-3911.jpg' },
  { nome: 'Broa de Milho', preco: 5.0, imagem: 'https://guiadacozinha.com.br/wp-content/uploads/2022/04/broa-de-milho.jpg' },
  { nome: 'Rosca Doce', preco: 8.0, imagem: 'https://img.freepik.com/premium-photo/bun-bread-roll-simple-baked-food-pastry-snack_1061358-81520.jpg' },
  { nome: 'Pão Integral', preco: 6.5, imagem: 'https://specialepaes.com/wp-content/uploads/2020/01/pao-integral-saudavel-blog-speciale-fortaleza.jpg' },
  { nome: 'Pão de Queijo', preco: 2.0, descricao: 'Unidade', imagem: 'https://talitandoreceitas.com.br/wp-content/uploads/2021/08/pao-de-queijo-1.jpg' },
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  if ((await Produto.countDocuments()) > 0) {
    console.log('A coleção já tem produtos, nada foi inserido.');
  } else {
    await Produto.insertMany(produtos);
    console.log(`${produtos.length} produtos inseridos.`);
  }
  await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
