const express = require('express');
const cors = require('cors');
const fs = require('fs');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const DATA_PATH = './data/tasks.json';

function readTasks() {
  try {
    return JSON.parse(fs.readFileSync(DATA_PATH));
  } catch (err) {
    return [];
  }
}

function writeTasks(tasks) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(tasks, null, 2));
}

// POST /api/tasks
app.post('/api/tasks', (req, res) => {
  const { title, description, priority } = req.body;
  const validPriorities = ['low', 'medium', 'high', 'urgent'];
  if (!title || !priority || !validPriorities.includes(priority)) {
    return res.status(400).json({ error: 'Invalid task data.' });
  }
  const newTask = {
    taskId: `TASK-${Date.now()}`,
    title,
    description,
    priority,
    status: "pending",
    createdAt: Date.now()
  };
  const tasks = readTasks();
  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
});

// GET /api/tasks
app.get('/api/tasks', (req, res) => {
  try {
    const tasks = readTasks();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'File not found or corrupted.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
