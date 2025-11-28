// server/routes/recipes.js
const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');

// Get all recipes
router.get('/', async (req, res) => {
  const recipes = await Recipe.find();
  res.json(recipes);
});

// Get by category
router.get('/category/:type', async (req, res) => {
  const { type } = req.params;
  const recipes = await Recipe.find({ category: type });
  res.json(recipes);
});

// Add new recipe
router.post('/', async (req, res) => {
  const newRecipe = new Recipe(req.body);
  await newRecipe.save();
  res.json(newRecipe);
});

// Get single recipe
router.get('/:id', async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  res.json(recipe);
});

module.exports = router;
