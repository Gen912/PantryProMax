import express from 'express';
import path from 'path';

const PORT = 3000;
const app = express();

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

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
