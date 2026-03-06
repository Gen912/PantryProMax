import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import Ingredient from './models/ingredient.model.js';
import { registerUser, loginUser } from './controllers/user.controller.js';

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


app.post('/api/ingredients', async (req, res) => {
  try {
    const { name, category, quantity, unit, expiryDate } = req.body;

    const ingredient = new Ingredient({ name, category, quantity, unit, expiryDate });
    const createdIngredient = await ingredient.save();
    res.status(201).json(createdIngredient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


app.post('/api/users/register', registerUser);
app.post('/api/users/login', loginUser);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
