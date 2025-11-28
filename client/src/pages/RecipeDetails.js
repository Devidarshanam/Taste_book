// RecipeDetails.js
import React from 'react';
import { useParams } from 'react-router-dom';
import './RecipeDetails.css'; // You can create this file or remove this import if unnecessary

import paneerImg from '../assets/paneer.jpg';
import chickenBiryaniImg from '../assets/chicken.jpg';
import vegPulaoImg from '../assets/vegpulao.jpg';
import fishCurryImg from '../assets/fish.jpg';

const sampleRecipes = [
  {
    id: 1,
    name: 'Paneer Butter Masala',
    category: 'Veg',
    image: paneerImg,
    instructions: '1. Heat butter, add onions, sauté.\n2. Add tomatoes, spices, paneer.\n3. Cook for 10 min & serve hot.',
  },
  {
    id: 2,
    name: 'Chicken Biryani',
    category: 'Non-Veg',
    image: chickenBiryaniImg,
    instructions: '1. Marinate chicken.\n2. Cook rice.\n3. Layer rice & chicken, simmer 20 mins.',
  },
  {
    id: 3,
    name: 'Veg Pulao',
    category: 'Veg',
    image: vegPulaoImg,
    instructions: '1. Sauté veggies.\n2. Add rice & spices.\n3. Cook with water for 15 mins.',
  },
  {
    id: 4,
    name: 'Fish Curry',
    category: 'Non-Veg',
    image: fishCurryImg,
    instructions: '1. Fry fish lightly.\n2. Prepare curry base.\n3. Simmer fish in curry 15 mins.',
  },
];

const RecipeDetails = () => {
  const { id } = useParams();
  const recipe = sampleRecipes.find(r => r.id === parseInt(id));

  if (!recipe) {
    return <p>Recipe not found.</p>;
  }

  return (
    <div className="recipe-details">
      <h1>{recipe.name}</h1>
      <img src={recipe.image} alt={recipe.name} style={{ maxWidth: '400px', borderRadius: '10px' }} />
      <p><strong>Category:</strong> {recipe.category}</p>
      <h2>Cooking Instructions</h2>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{recipe.instructions}</pre>
    </div>
  );
};

export default RecipeDetails;
