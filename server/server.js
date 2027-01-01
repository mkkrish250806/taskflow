
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Initial task data
let tasks = [
    {
        id: 1,
        title: 'Read the mission brief',
        done: true
    }
];

// API 1: Get all tasks
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// API 2: Get task by ID
app.get('/api/tasks/:id', (req, res) => {

    const task = tasks.find(
        t => t.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            error: 'Task not found'
        });
    }

    res.json(task);
});

// API 3: Create a new task
app.post('/api/tasks', (req, res) => {

    const title = req.body?.title;

    // Validate task title
    if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
            error: 'title is required'
        });
    }

    // Create task
    const task = {
        id: tasks.length
            ? Math.max(...tasks.map(t => t.id)) + 1
            : 1,
        title: title.trim(),
        done: false
    };

    tasks.push(task);

    res.status(201).json(task);
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`TaskFlow server running at http://localhost:${PORT}`);
});
