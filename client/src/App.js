import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { RecipesProvider } from './context/RecipesContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import AddRecipe from './pages/AddRecipe';
import AddedRecipes from './pages/AddedRecipes';
import Recipes from './pages/Recipes';
import RecipeDetails from './pages/RecipeDetails';
import SuggestedDishes from './pages/SuggestedDishes';

function App() {
  return (
    <UserProvider>
      <RecipesProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                  <Home />
              }
            />
            <Route
              path="/about"
              element={
                  <About />
              }
            />
            <Route
              path="/add-recipe"
              element={
                  <AddRecipe />
              }
            />
            <Route
              path="/added-recipes"
              element={
                  <AddedRecipes />
              }
            />
            <Route
              path="/recipes"
              element={
                  <Recipes />
              }
            />
            <Route
              path="/recipe/:id"
              element={
                  <RecipeDetails />
              }
            />
            <Route
              path="/suggested-dishes"
              element={
                  <SuggestedDishes />
              }
            />
          </Routes>
        </Router>
      </RecipesProvider>
    </UserProvider>
  );
}

export default App;
