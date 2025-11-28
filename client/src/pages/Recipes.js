// Recipes.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Recipes.css';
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
  },
  {
    id: 2,
    name: 'Chicken Biryani',
    category: 'Non-Veg',
    image: chickenBiryaniImg,
  },
  {
    id: 3,
    name: 'Veg Pulao',
    category: 'Veg',
    image: vegPulaoImg,
  },
  {
    id: 4,
    name: 'Fish Curry',
    category: 'Non-Veg',
    image: fishCurryImg,
  },
];

const Recipes = () => {
  const [recipes] = useState(sampleRecipes);
  const [category, setCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredRecipes = recipes.filter(recipe => {
    return (
      (category === 'All' || recipe.category === category) &&
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleCardClick = (id) => {
    navigate(`/recipe/${id}`);
  };

  return (
    <div className="recipes-page">
      <h1>Explore Recipes</h1>

      <div className="recipes-controls">
        <input
          type="text"
          placeholder="Search Recipes..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="Veg">Veg</option>
          <option value="Non-Veg">Non-Veg</option>
        </select>
      </div>

      <div className="recipes-grid">
        {filteredRecipes.map(recipe => (
          <div
            className="recipe-card"
            key={recipe.id}
            onClick={() => handleCardClick(recipe.id)}
            style={{ cursor: 'pointer' }}
          >
            <img src={recipe.image} alt={recipe.name} />
            <h3>{recipe.name}</h3>
            <span className={`tag ${recipe.category.toLowerCase()}`}>
              {recipe.category}
            </span>
          </div>
        ))}
        {filteredRecipes.length === 0 && <p>No matching recipes found.</p>}
      </div>
    </div>
  );
};

export default Recipes;
