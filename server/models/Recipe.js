// models/Recipe.js
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String, // "Veg", "Non-Veg", "Dessert", etc.
  ingredients: [String],
  steps: [String],
});

module.exports = mongoose.model('Recipe', recipeSchema);
