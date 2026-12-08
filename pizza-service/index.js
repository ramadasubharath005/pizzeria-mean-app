const express = require('express');
const mongoose = require('mongoose');
const pizzaRoutes = require('./routes/pizzaRoutes');

const app = express();
const PORT = 5001;
const MONGO_URI = 'mongodb://127.0.0.1:27017/pizza_db';

app.use('/pizzas', pizzaRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Pizza service connected to MongoDB (pizza_db)');
    app.listen(PORT, () => {
      console.log(`Pizza service running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
  });