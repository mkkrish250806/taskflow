
const API_URL = 'http://localhost:5000/api/tasks';

// Select HTML elements
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('list');

// Function to display tasks
function displayTasks(tasks) {

    // Clear existing tasks
    taskList.innerHTML = '';

    tasks.forEach(task => {

        const li = document.createElement('li');
        li.className = 'task-item';

        const span = document.createElement('span');
        span.textContent = task.title;

        li.appendChild(span);

        taskList.appendChild(li);
    });
}

// Function to load tasks from backend
async function loadTasks() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Failed to load tasks');
        }

        const tasks = await response.json();

        displayTasks(tasks);

    } catch (error) {

        console.error('Error loading tasks:', error);
        taskList.textContent = 'Unable to load tasks. Check the server.';
    }
}

// Function to add a new task
async function addTask(title) {

    try {

        const response = await fetch(API_URL, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                title: title
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to add task');
        }

        // Reload tasks after adding
        await loadTasks();

        // Clear input
        taskInput.value = '';

    } catch (error) {

        console.error('Error adding task:', error);
        alert(error.message);
    }
}

// Handle form submission
taskForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        alert('Please enter a task!');
        return;
    }

    addTask(title);

});

// Load tasks when page opens
loadTasks();
