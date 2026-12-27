const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let products = [{ id: 1, name: 'Laptop', price: 55000 }];
let nextId = 2;

app.get('/api/products', (req, res) => res.json(products));

app.get('/api/products/:id', (req, res) => {
  const p = products.find((x) => x.id === +req.params.id);
  if (!p) return res.status(404).json({ error: 'Product not found' });
  res.json(p);
});

app.post('/api/products', (req, res) => {
  const { name, price } = req.body;
  if (!name || String(name).trim() === '' || Number.isNaN(+price)) {
    return res.status(400).json({ error: 'Valid name and price are required' });
  }
  const p = { id: nextId++, name: String(name).trim(), price: +price };
  products.push(p);
  res.status(201).json(p);
});

app.put('/api/products/:id', (req, res) => {
  const p = products.find((x) => x.id === +req.params.id);
  if (!p) return res.status(404).json({ error: 'Product not found' });
  Object.assign(p, req.body);
  res.json(p);
});

app.delete('/api/products/:id', (req, res) => {
  products = products.filter((x) => x.id !== +req.params.id);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Express Products API running on http://localhost:${PORT}`);
});
