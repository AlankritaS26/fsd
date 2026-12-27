import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/products';

export default function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const r = await fetch(API);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();
      setProducts(data);
      setError('');
    } catch (err) {
      setError('Cannot reach backend at http://localhost:5000. Make sure backend/server.js is running.');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    if (e) e.preventDefault();
    if (!name.trim() || price === '') return;
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), price: +price }),
      });
      if (!res.ok) throw new Error('Failed to add product');
      setName('');
      setPrice('');
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="page">
      <div className="container">
        <header className="hero">
          <span className="eyebrow">BCSL504 • Experiment 8</span>
          <h1>Express &amp; React Product Store</h1>
          <p className="subtitle">
            RESTful CRUD API on port <code>5000</code> connected to a React client on port <code>3000</code>.
          </p>
        </header>

        <section className="card">
          <form className="form-row" onSubmit={add}>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              required
            />
            <input
              className="input input-price"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price"
              required
            />
            <button className="btn btn-primary" type="submit">Add</button>
          </form>

          {error && <div className="error-banner">{error}</div>}

          <div className="list-header">
            <h2>Inventory</h2>
            <span className="count-badge">{products.length} item{products.length === 1 ? '' : 's'}</span>
          </div>

          {products.length === 0 ? (
            <p className="empty">No products yet. Add one above!</p>
          ) : (
            <ul className="product-list">
              {products.map((p) => (
                <li className="product-item" key={p.id}>
                  <div className="product-info">
                    <span className="product-id">#{p.id}</span>
                    <span className="product-name">{p.name}</span>
                    <span className="product-sep">-</span>
                    <span className="product-price">₹{Number(p.price).toLocaleString('en-IN')}</span>
                  </div>
                  <button className="btn btn-danger" onClick={() => remove(p.id)}>
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
