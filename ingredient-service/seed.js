const mongoose = require('mongoose');
const Ingredient = require('./models/Ingredient');
const ingredients = require('./data/ingredients.json');

async function seed() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/ingredient_db');
    await Ingredient.deleteMany({});
    await Ingredient.insertMany(ingredients);
    console.log(`Seeded ${ingredients.length} ingredients`);
  } catch (error) {
    console.error('Seeding failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();