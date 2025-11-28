import React, { useState, useContext, useEffect } from 'react';
import { RecipesContext } from '../context/RecipesContext';
import './Addrecipe.css';

const AddRecipe = () => {
  const { addNewRecipe } = useContext(RecipesContext);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    ingredients: '',
    instructions: '',
    imageUrl: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const container = document.querySelector('.add-recipe-container');
    if (container) {
      container.classList.add('fade-in');
    }
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({
        ...prev,
        imageUrl: reader.result, // base64 image
      }));
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { title, category, ingredients, instructions, imageUrl } = formData;

    if (!title || !category || !ingredients || !instructions || !imageUrl) {
      alert('Please fill all the fields!');
      return;
    }

    if (typeof addNewRecipe === 'function') {
      addNewRecipe(formData);
      setSubmitted(true);
      setFormData({
        title: '',
        category: '',
        ingredients: '',
        instructions: '',
        imageUrl: '',
      });
      setPreviewImage(null);
    } else {
      console.error('addNewRecipe is not a function. Check RecipesContext.');
    }
  };

  return (
    <div className="add-recipe-container">
      <h2>Add Your Delicious Recipe</h2>

      {submitted && (
        <div className="success-message">
          Recipe added successfully! 🎉
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="input-group">
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            autoComplete="off"
          />
          <label htmlFor="title">Recipe Title</label>
        </div>

        <div className="input-group">
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select Category</option>
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
            <option value="Dessert">Dessert</option>
            <option value="Beverage">Beverage</option>
            <option value="Snack">Snack</option>
          </select>
          <label htmlFor="category" className="select-label">Category</label>
        </div>

        <div className="input-group">
          <textarea
            id="ingredients"
            name="ingredients"
            rows="4"
            value={formData.ingredients}
            onChange={handleChange}
            required
          ></textarea>
          <label htmlFor="ingredients">Ingredients (comma separated)</label>
        </div>

        <div className="input-group">
          <textarea
            id="instructions"
            name="instructions"
            rows="5"
            value={formData.instructions}
            onChange={handleChange}
            required
          ></textarea>
          <label htmlFor="instructions">Cooking Instructions</label>
        </div>

        <div className="form-group">
          <label htmlFor="image">Upload Recipe Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
        </div>

        {previewImage && (
          <div className="image-preview">
            <img src={previewImage} alt="Preview" />
          </div>
        )}

        <button type="submit">Add Recipe</button>
      </form>

      <div className="floating-circles">
        <span className="circle c1"></span>
        <span className="circle c2"></span>
        <span className="circle c3"></span>
        <span className="circle c4"></span>
      </div>
    </div>
  );
};

export default AddRecipe;
