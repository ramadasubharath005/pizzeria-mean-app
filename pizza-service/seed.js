const mongoose = require('mongoose');
const Pizza = require('./models/Pizza');
const pizzas = require('./data/pizzas.json');

async function seed() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/pizza_db');
    await Pizza.deleteMany({});
    await Pizza.insertMany(pizzas);
    console.log(`Seeded ${pizzas.length} pizzas`);
  } catch (error) {
    console.error('Seeding failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();