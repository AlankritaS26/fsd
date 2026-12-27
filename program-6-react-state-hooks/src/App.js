import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([{ text: 'Complete FSD record', done: true }]);

  const addTask = (e) => {
    if (e) e.preventDefault();
    if (!task.trim()) return;
    setTasks([...tasks, { text: task.trim(), done: false }]);
    setTask('');
  };

  const toggleTask = (index) => {
    setTasks(tasks.map((t, i) => (i === index ? { ...t, done: !t.done } : t)));
  };

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div className="page">
      <div className="container">
        <header className="hero">
          <span className="eyebrow">BCSL504 • Program 6</span>
          <h1>React State &amp; Hooks</h1>
          <p className="subtitle">
            Interactive counter &amp; task manager powered by <code>useState</code>, controlled inputs, and conditional rendering.
          </p>
        </header>

        <div className="grid">
          <section className="card counter-card">
            <div className="card-header">
              <h2>Counter: <span className="counter-value">{count}</span></h2>
              <span className="pill">useState(0)</span>
            </div>
            <p className="card-desc">Update state synchronously with functional triggers.</p>
            <div className="btn-group">
              <button className="btn btn-primary" onClick={() => setCount(count + 1)}>+</button>
              <button className="btn btn-secondary" onClick={() => setCount(count - 1)}>-</button>
              <button className="btn btn-ghost" onClick={() => setCount(0)}>Reset</button>
            </div>
          </section>

          <section className="card tasks-card">
            <div className="card-header">
              <h2>Tasks</h2>
              <span className="pill">{completedCount}/{tasks.length} Done</span>
            </div>

            <form className="task-form" onSubmit={addTask}>
              <input
                className="input"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Task"
              />
              <button className="btn btn-primary" type="submit">Add</button>
            </form>

            <p className="preview-box">
              <span className="preview-label">Preview:</span>{' '}
              <span className="preview-text">{task || <em>Start typing to see live controlled state...</em>}</span>
            </p>

            {tasks.length === 0 ? (
              <p className="empty-state">No tasks yet</p>
            ) : (
              <ul className="task-list">
                {tasks.map((t, i) => (
                  <li
                    key={i}
                    className={`task-item ${t.done ? 'is-done' : 'is-pending'}`}
                    onClick={() => toggleTask(i)}
                    title="Click to toggle status"
                  >
                    <span className="task-text">{t.text}</span>
                    <span className={`badge ${t.done ? 'badge-done' : 'badge-pending'}`}>
                      {t.done ? '[Done]' : '[Pending]'}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {tasks.some((t) => !t.done) && (
              <p className="alert-banner">Pending tasks exist!</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
