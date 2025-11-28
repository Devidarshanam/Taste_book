import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">🍽️ TasteBook</div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
        </li>
        
        <li>
          <NavLink to="/recipes" className={({ isActive }) => (isActive ? 'active' : '')}>
            Recipes
          </NavLink>
        </li>

        <li>
          <NavLink to="/add-recipe" className={({ isActive }) => (isActive ? 'active' : '')}>
            Add Recipe
          </NavLink>
        </li>

        <li>
          <NavLink to="/added-recipes" className={({ isActive }) => (isActive ? 'active' : '')}>
            My Recipes
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
