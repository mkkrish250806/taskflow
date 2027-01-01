# TaskFlow – Task Management Application

A simple and responsive full-stack task management application built using HTML, CSS, JavaScript, Node.js and Express.js.

## Preview

![TaskFlow Screenshot](screenshots/taskflow.png)

## Features

- View all available tasks.
- Add new tasks dynamically.
- Retrieve individual tasks using their ID.
- REST API integration between frontend and backend.
- Responsive frontend design.
- Input validation and error handling.

## Tech Stack

**Frontend**
- HTML5
- CSS3 (Flexbox)
- JavaScript
- Fetch API

**Backend**
- Node.js
- Express.js
- CORS

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Thunder Client

## Project Structure

```text
taskflow/
├── client/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── server/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── screenshots/
│   └── taskflow.png
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd taskflow
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Start the Express server

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 4. Test the API

Health check:

`http://localhost:5000/api/health`

Get all tasks:

`http://localhost:5000/api/tasks`

### 5. Run the frontend

Open `client/index.html` using the VS Code Live Server extension.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server status |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| POST | `/api/tasks` | Create a new task |

## Data Storage

Tasks are currently stored in an in-memory JavaScript array. Data resets when the backend server restarts.

## Author

**MOHANAKRISHNA C**

B.Tech Computer Science and Engineering

GitHub: [Your GitHub Profile](https://github.com/YOUR_USERNAME)

---

*Built as a full-stack development project to practice frontend development, REST APIs and backend integration.*