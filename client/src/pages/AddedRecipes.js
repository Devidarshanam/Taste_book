// AddedRecipes.js
import React, { useContext } from 'react';
import { RecipesContext } from '../context/RecipesContext';
import './AddedRecipes.css'; // optional for styling

const AddedRecipes = () => {
  const { addedRecipes } = useContext(RecipesContext);

  return (
    <div className="added-recipes-page">
      <h2>Your Added Recipes</h2>
      {addedRecipes.length === 0 ? (
        <p>No recipes added yet.</p>
      ) : (
        <div className="recipe-grid">
          {addedRecipes.map((recipe, index) => (
            <div className="recipe-card" key={index}>
              <img src={recipe.imageUrl} alt={recipe.title} className="recipe-image" />
              <h3>{recipe.title}</h3>
              <p><strong>Category:</strong> {recipe.category}</p>
              <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
              <p><strong>Instructions:</strong> {recipe.instructions}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddedRecipes;
