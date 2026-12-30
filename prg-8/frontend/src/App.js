import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/products';

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [message, setMessage] = useState('');

  async function loadProducts() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error('Could not load products');
      setProducts(await response.json());
    } catch (error) {
      setMessage('Start the backend server, then refresh this page.');
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function addProduct() {
    if (!name.trim() || price === '') {
      setMessage('Enter a product name and price.');
      return;
    }

    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price: Number(price) })
      });

      if (!response.ok) throw new Error('Could not add product');

      setName('');
      setPrice('');
      setMessage('');
      loadProducts();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteProduct(id) {
    try {
      const response = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Could not delete product');
      loadProducts();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h2>Product Store</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Price"
      />
      <button onClick={addProduct}>Add</button>

      <p>{message}</p>

      {products.map((product) => (
        <p key={product.id}>
          {product.name} - {product.price}{' '}
          <button onClick={() => deleteProduct(product.id)}>Delete</button>
        </p>
      ))}
    </div>
  );
}

export default App;
