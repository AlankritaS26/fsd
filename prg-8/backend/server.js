const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', price: 55000 },
  { id: 2, name: 'Mouse', price: 600 }
];
let nextId = 3;

// READ ALL
app.get('/api/products', (req, res) => {
  res.json(products);
});

// READ ONE
app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// CREATE
app.post('/api/products', (req, res) => {
  const { name, price } = req.body;
  if (!name || price === '' || Number.isNaN(Number(price))) {
    return res.status(400).json({ message: 'Enter a name and price' });
  }

  const product = { id: nextId++, name: name.trim(), price: Number(price) };
  products.push(product);
  res.status(201).json(product);
});

// UPDATE
app.put('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });

  Object.assign(product, req.body);
  res.json(product);
});

// DELETE
app.delete('/api/products/:id', (req, res) => {
  products = products.filter((p) => p.id !== Number(req.params.id));
  res.json({ message: 'Deleted' });
});

app.listen(5000, () => {
  console.log('Server running at http://localhost:5000');
});
