import { useContext } from 'react';
import { RecipesContext } from '../context/RecipesContext';

import React, { useState } from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const { recipes, addedRecipes } = useContext(RecipesContext);
  const combinedRecipes = [...recipes, ...addedRecipes];

  const filteredRecipes = combinedRecipes.filter((recipe) =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilter = (type) => {
    setFilter(type);
  };

  return (
    <div className="home-container">
      <section className="hero">
        <div className="overlay">
          <h1 className="animated-title">Welcome to TasteBook</h1>
          <p className="tagline">Explore, Create and Share Your Favorite Recipes 🍜</p>
          <div className="hero-buttons">
            <button className="btn primary-btn" onClick={() => navigate('/recipes')}>View Recipes</button>
            <button className="btn secondary-btn" onClick={() => navigate('/add-recipe')}>Add Recipe</button>
          </div>
        </div>
      </section>

      <section className="search-filter no-bg">
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-bar"
        />
        <div className="filter-buttons">
          <button onClick={() => handleFilter('all')} className={filter === 'all' ? 'active' : ''}>All</button>
          <button onClick={() => handleFilter('veg')} className={filter === 'veg' ? 'active' : ''}>Veg</button>
          <button onClick={() => handleFilter('nonveg')} className={filter === 'nonveg' ? 'active' : ''}>Non-Veg</button>
        </div>
      </section>

      <section className="search-results">
        {searchTerm && (
          <section className="search-results">
            {filteredRecipes.length === 0 ? (
              <p>No results found.</p>
            ) : (
              <div className="search-results-list">
                {filteredRecipes.map((recipe, index) => (
                  <div key={index} className="search-result-card">
                    <img src={recipe.imageUrl} alt={recipe.title} className="thumbnail" />
                    <div>
                      <h4>{recipe.title}</h4>
                      <p>{recipe.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </section>

      <section className="features">
        <div className="feature-card">
          <img src="https://cdn-icons-png.flaticon.com/512/184/184514.png" alt="cook" className="feature-img" />
          <h3>Easy Cooking</h3>
          <p>Follow step-by-step instructions for delicious meals.</p>
        </div>
        <div className="feature-card">
          <img src="https://cdn-icons-png.flaticon.com/512/2920/2920059.png" alt="veg" className="feature-img" />
          <h3>Healthy Choices</h3>
          <p>Discover recipes for a healthier lifestyle.</p>
        </div>
        <div className="feature-card">
          <img src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png" alt="share" className="feature-img" />
          <h3>Share & Save</h3>
          <p>Upload and save your personal recipes easily.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
