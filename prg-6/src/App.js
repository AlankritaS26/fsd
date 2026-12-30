import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([
    { text: 'Complete FSD record', done: true }
  ]);

  function addTask() {
    if (!task.trim()) return;

    setTasks([...tasks, { text: task, done: false }]);
    setTask('');
  }

  return (
    <div>
      <h2>Task Manager - React State &amp; Hooks</h2>

      <h3>Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <h3>Add a Task</h3>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add Task</button>

      <p>Live preview: You typed - {task}</p>

      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <ul>
          {tasks.map((t, i) => (
            <li key={i}>
              {t.text} {t.done ? '[Done]' : '[Pending]'}
            </li>
          ))}
        </ul>
      )}

      {tasks.some((t) => !t.done) && (
        <p style={{ color: 'red' }}>Pending tasks exist!</p>
      )}
    </div>
  );
}

export default App;
