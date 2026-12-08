const express = require('express');
const Ingredient = require('../models/Ingredient');

const router = express.Router();

// GET /ingredients -> returns all ingredients
router.get('/', async (req, res) => {
  try {
    const ingredients = await Ingredient.find();
    res.json(ingredients);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch ingredients' });
  }
});

module.exports = router;