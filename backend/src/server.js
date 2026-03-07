import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import { registerUser, loginUser, logoutUser } from './controllers/user.controller.js';
import { createIngredient, getUserIngredients, updateIngredient, deleteIngredient } from './controllers/ingredient.controller.js';
import { protectRoute } from './middlewares/auth.middleware.js';

dotenv.config();

const PORT = 3000;
const app = express();

connectDB();

const __dirname = path.resolve();
const __mainpage = path.join(__dirname, '..', 'pages', 'index.html');
const __inventory = path.join(__dirname, '..', 'pages', 'inventory.html');

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'pages')));

app.get('/', (req, res) => {
  res.sendFile(__mainpage);
});

app.get('/inventory', (req, res) => {
  res.sendFile(__inventory);
});


// User routes
app.post('/api/users/register', registerUser);
app.post('/api/users/login', loginUser);
app.post('/api/users/logout', protectRoute, logoutUser);

// Ingredient routes (protected - require authentication)
app.post('/api/ingredients', protectRoute, createIngredient);
app.get('/api/ingredients', protectRoute, getUserIngredients);
app.put('/api/ingredients/:ingredientId', protectRoute, updateIngredient);
app.delete('/api/ingredients/:ingredientId', protectRoute, deleteIngredient);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
