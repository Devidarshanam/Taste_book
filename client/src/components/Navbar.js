import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(UserContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/login');
  };

  if (!user) return null;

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

        {user && (
          <>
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
          </>
        )}

        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </li>

        {user ? (
          <li className="dropdown-container">
            <button 
              className="profile-btn" 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
            >
              👤 {user.username}
            </button>
            {dropdownOpen && (
              <ul className="dropdown-menu">
                <li onClick={handleLogout}>Sign out</li>
              </ul>
            )}
          </li>
        ) : (
          <li>
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
