const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    tname: { type: String, required: true },
    price: { type: Number, required: true },
    image: String,
  },
  { collection: 'ingredients' }
);

module.exports = mongoose.model('Ingredient', ingredientSchema);