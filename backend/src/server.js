import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import userRoutes from './routes/user.route.js';
import ingredientRoutes from './routes/ingredient.route.js';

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
app.use('/api/users', userRoutes);

// Ingredient routes (protected - require authentication)
app.use('/api/ingredients', ingredientRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
