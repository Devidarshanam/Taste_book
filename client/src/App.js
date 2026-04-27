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
import { useContext } from 'react';
import { UserContext } from './context/UserContext';
import Login from './pages/Login';
import Register from './pages/Register';
import SuggestedDishes from './pages/SuggestedDishes';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(UserContext);
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <UserProvider>
      <RecipesProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/about"
              element={
                <ProtectedRoute>
                  <About />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-recipe"
              element={
                <ProtectedRoute>
                  <AddRecipe />
                </ProtectedRoute>
              }
            />
            <Route
              path="/added-recipes"
              element={
                <ProtectedRoute>
                  <AddedRecipes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recipes"
              element={
                <ProtectedRoute>
                  <Recipes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recipe/:id"
              element={
                <ProtectedRoute>
                  <RecipeDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/suggested-dishes"
              element={
                <ProtectedRoute>
                  <SuggestedDishes />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </RecipesProvider>
    </UserProvider>
  );
}

export default App;
