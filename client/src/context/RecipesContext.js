import React, { createContext, useState, useEffect } from 'react';

export const RecipesContext = createContext();

export const RecipesProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]); // Your default or fetched recipes
  const [addedRecipes, setAddedRecipes] = useState(() => {
    const stored = localStorage.getItem('addedRecipes');
    return stored ? JSON.parse(stored) : [];
  });

  const addNewRecipe = (recipe) => {
    const updated = [recipe, ...addedRecipes];
    setAddedRecipes(updated);
    localStorage.setItem('addedRecipes', JSON.stringify(updated));
  };

  useEffect(() => {
    localStorage.setItem('addedRecipes', JSON.stringify(addedRecipes));
  }, [addedRecipes]);

  return (
    <RecipesContext.Provider value={{ recipes, addedRecipes, addNewRecipe }}>
      {children}
    </RecipesContext.Provider>
  );
};
