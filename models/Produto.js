const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema(
  {
    nome: { type: String, required: [true, 'O nome é obrigatório'], trim: true },
    descricao: { type: String, trim: true },
    preco: { type: Number, required: [true, 'O preço é obrigatório'], min: [0, 'O preço não pode ser negativo'] },
    imagem: { type: String, trim: true },
    disponivel: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Produto || mongoose.model('Produto', produtoSchema);
