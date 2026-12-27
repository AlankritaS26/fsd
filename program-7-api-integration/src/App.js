import { useState, useEffect } from 'react';

export default function App() {
  // 1. S - Three States
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. F - Fetch API inside useEffect
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 3. C - Check Loading & Error
  if (loading) {
    return (
      <div className="page center-screen">
        <div className="state-card">
          <div className="spinner" aria-hidden="true" />
          <h2>Loading...</h2>
          <p>Fetching user directory from JSONPlaceholder API</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page center-screen">
        <div className="state-card state-error">
          <h2>Error: {error}</h2>
          <p>Check your internet connection and reload the page.</p>
        </div>
      </div>
    );
  }

  // 4. M - Map & Render Users
  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <div>
            <span className="eyebrow">BCSL504 • Program 7</span>
            <h2>User Dashboard</h2>
            <p className="subtitle">
              Live data fetched via <code>useEffect</code> &amp; <code>fetch()</code>
            </p>
          </div>
          <span className="count-pill">{users.length} Users Loaded</span>
        </header>

        <div className="user-grid">
          {users.map((u) => {
            const initials = u.name
              .split(' ')
              .slice(0, 2)
              .map((part) => part[0])
              .join('')
              .toUpperCase();

            return (
              <article className="user-card" key={u.id}>
                <div className="user-top">
                  <div className="avatar" aria-hidden="true">{initials}</div>
                  <div>
                    <h3>{u.name}</h3>
                    <span className="username">@{u.username}</span>
                  </div>
                </div>
                <p className="user-meta">
                  {u.email} | {u.address.city}
                </p>
                {u.company?.name && (
                  <div className="company-tag">{u.company.name}</div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
