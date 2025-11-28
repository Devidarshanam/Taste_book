// src/pages/About.js
import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <h1>About TasteBook</h1>
      <p>
        TasteBook is your personal recipe companion – built for food lovers, by food lovers.
        Whether you're a beginner or a seasoned chef, TasteBook helps you discover, create,
        and share recipes from all over the world.
      </p>

      <h2>👨‍🍳 What You Can Do</h2>
      <ul>
        <li>🔍 Explore hundreds of curated recipes</li>
        <li>📝 Add and manage your own unique recipes</li>
        <li>📂 Filter by Veg / Non-Veg / Cuisine</li>
        <li>❤️ Save your favorites</li>
      </ul>

      <h2>🌐 Built With</h2>
      <p>
        This app is built using <strong>React.js</strong> for the frontend, <strong>Node.js</strong> and <strong>MongoDB</strong> for backend and database.
      </p>
    </div>
  );
};

export default About;
