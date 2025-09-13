// server.js
const express = require('express');
const app = express();
const PORT = 5000;

// ✅ Middleware to parse incoming JSON request bodies
app.use(express.json());

// ✅ In-memory tasks array (temporary storage)
let tasks = [
  { id: 1, text: 'Learn Node.js' },
  { id: 2, text: 'Build a REST API' },
  { id: 3, text: 'Deploy the server' }
];

// ✅ GET /api/tasks → Retrieve all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// ✅ POST /api/tasks → Add a new task
app.post('/api/tasks', (req, res) => {
  const { text } = req.body;

  // Validation: check if "text" exists and is not empty
  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Task text is required.' });
  }

  // Generate new ID
  const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

  // Create new task object
  const newTask = { id: newId, text: text.trim() };

  // Push into array
  tasks.push(newTask);

  // Respond with created task
  res.status(201).json(newTask);
});

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
