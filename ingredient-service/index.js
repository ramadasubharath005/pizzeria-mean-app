const express = require('express');
const mongoose = require('mongoose');
const ingredientRoutes = require('./routes/ingredientRoutes');

const app = express();
const PORT = 5002;
const MONGO_URI = 'mongodb://127.0.0.1:27017/ingredient_db';

app.use('/ingredients', ingredientRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Ingredient service connected to MongoDB (ingredient_db)');
    app.listen(PORT, () => {
      console.log(`Ingredient service running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
  });