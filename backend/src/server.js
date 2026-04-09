import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import userRoutes from './routes/user.route.js';
import ingredientRoutes from './routes/ingredient.route.js';
import recipeRoutes from './routes/recipe.route.js';

dotenv.config();

const PORT = 3000; // Port configuration for the express server.
const app = express();

connectDB(); // Establish a connection to the MongoDb database.

const __dirname = path.resolve(); // Resolve the current directory path.
const __mainpage = path.join(__dirname, '..', 'pages', 'index.html'); // Resolve the main page path.
const __inventory = path.join(__dirname, '..', 'pages', 'inventory.html'); // Resolve the inventory page path.

/**
 * Middleware to parse incoming JSON requests.
 * Allows the server to read JSON data sent in HTTP request bodies.
 */
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'pages')));

/**
 * Route: GET /
 *
 * Serves the main homepage of the application.
 */
app.get('/', (req, res) => {
  res.sendFile(__mainpage);
});

app.get('/inventory', (req, res) => {
  res.sendFile(__inventory);
});


// User routes
app.use('/api/users', userRoutes);

// Ingredient routes (protected - require authentication)
app.use('/api/ingredients', ingredientRoutes);

// Recipe routes
app.use('/api/recipes', recipeRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
