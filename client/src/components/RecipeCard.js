// src/components/RecipeCard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/recipe/${recipe._id}`);
  };

  return (
    <div className="recipe-card" onClick={handleClick}>
      <img src={recipe.imageUrl} alt={recipe.title} />
      <h3>{recipe.title}</h3>
      <p>{recipe.category}</p>
    </div>
  );
};

export default RecipeCard;
