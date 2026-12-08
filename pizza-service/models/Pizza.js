const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    type: { type: String, enum: ['veg', 'nonveg'], required: true },
    price: { type: Number, required: true },
    name: { type: String, required: true },
    image: String,
    description: String,
    ingredients: [String],
    topping: [String],
  },
  { collection: 'pizzas' }
);

module.exports = mongoose.model('Pizza', pizzaSchema);