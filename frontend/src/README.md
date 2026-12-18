# TaskFlow – Task Management System

A full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js and Node.js). TaskFlow helps users organize their work, manage priorities, track progress and monitor deadlines through a simple dashboard.

## Features

- **Dashboard:** View total, pending, in-progress, completed and overdue tasks.
- **Task Management:** Create, view, edit and delete tasks.
- **Task Details:** Add a title, description, priority, status and due date.
- **Search:** Find tasks using their title or description.
- **Filters:** Filter tasks by status and priority.
- **Sorting:** Sort tasks by creation date, due date or priority.
- **Overdue Tracking:** Identify tasks whose due dates have passed.
- **Data Persistence:** Store tasks in MongoDB Atlas.
- **Validation and Error Handling:** Validate task inputs and display useful error messages.
- **Responsive Interface:** Use the dashboard on desktop and smaller screens.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API | REST API |
| Development Tools | Visual Studio Code, Code0 |

## Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── ...
│   ├── package.json
│   └── ...
│
└── README.md
```

## Application Architecture

TaskFlow follows a client-server architecture.

1. The React frontend provides the dashboard and task management interface.
2. The frontend sends HTTP requests to the Express REST API.
3. The Express backend processes requests and performs validation.
4. Mongoose communicates with MongoDB Atlas to store and retrieve task data.
5. The backend returns responses to the frontend, which updates the displayed tasks.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
```

Replace the placeholder with your own MongoDB Atlas connection string. Never commit this file or share database credentials.

Start the backend:

```bash
node server.js
```

The backend runs at:

`http://localhost:5000`

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## Testing

The following functionality should be tested before submission:

- Creating a task with valid details.
- Rejecting an empty or too-short task title.
- Editing task details.
- Updating task status.
- Deleting a task.
- Searching and filtering tasks.
- Sorting tasks.
- Identifying overdue tasks.
- Refreshing the browser to verify database persistence.
- Handling unavailable backend or database connections.

## Screenshots

Add screenshots of the working application in a folder named `screenshots`.

Suggested screenshots:

1. Dashboard overview.
2. Create task form.
3. Task list showing different priorities and statuses.
4. Search and filter results.
5. Edit task interface.
6. Overdue task example.

## Code0 Usage

Code0 was used as a development assistance tool during the project. Document only activities actually performed with the tool.

For each activity, record:

- **Activity:** What development task was performed.
- **Code0 assistance:** What suggestion or help it provided.
- **Independent verification:** How the suggested result was checked.
- **Final outcome:** What was implemented or corrected.

## Future Enhancements

- User authentication and individual accounts.
- Task categories and labels.
- Notifications and reminders.
- Team collaboration.
- Unit and integration testing.

## Author

Developed as a full-stack MERN project for a Software Developer Intern assessment.

**Project:** TaskFlow – Task Management System
