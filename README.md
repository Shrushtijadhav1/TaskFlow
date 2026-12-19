# TaskFlow – Task Management System

TaskFlow is a MERN stack-based task management application developed to help users organize, manage, and track their daily tasks through a simple and user-friendly dashboard.

## 1. Project Overview

Managing multiple tasks can become difficult without proper organization. TaskFlow provides a centralized platform where users can create, update, delete, search, filter, and track their tasks efficiently.

The application provides a dashboard to monitor task progress and helps users manage their work based on priority, status, and due dates.

## 2. Objectives

- To develop a simple and user-friendly task management application.
- To provide CRUD operations for managing tasks.
- To organize tasks according to priority and status.
- To track pending, completed, and overdue tasks.
- To store task information in a MongoDB database.
- To implement input validation and error handling.

## 3. Features

- **Create Tasks:** Add new tasks with title, description, priority, and due date.
- **Edit Tasks:** Modify existing task details.
- **Delete Tasks:** Remove tasks when they are no longer required.
- **Task Status:** Manage tasks as Pending, In Progress, or Completed.
- **Priority Management:** Assign Low, Medium, or High priority.
- **Search:** Search tasks using their titles.
- **Filters:** Filter tasks according to status and priority.
- **Sorting:** Sort tasks by creation date, due date, and priority.
- **Dashboard:** View total, pending, in-progress, completed, and overdue task counts.
- **Validation:** Prevent invalid task information.
- **Responsive Design:** Access the application through different screen sizes.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime environment |
| Express.js | Backend framework and REST API |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| JavaScript | Application logic |
| CSS | User interface styling |
| Vite | Frontend development and build tool |
| Git and GitHub | Version control and project hosting |
| CodeZero | AI-assisted development and code review |

## 5. Project Architecture

TaskFlow follows the MERN stack architecture.

- **Frontend:** React provides the user interface and handles user interactions.
- **Backend:** Node.js and Express.js process API requests and application logic.
- **Database:** MongoDB stores task information.
- **Mongoose:** Defines the task schema and communicates with MongoDB.

### Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── ...
│   └── package.json
│
├── screenshots/
│   ├── Dashboard.png
│   ├── Create Task.png
│   ├── Search n Filters.png
│   └── TaskList.png
│
├── .gitignore
└── README.md
```

## 6. Application Screenshots

### Dashboard

Displays task statistics, including total tasks, pending tasks, in-progress tasks, completed tasks, and overdue tasks.

![Dashboard](screenshots/Dashboard.png)

### Create Task

Allows users to create a task by entering its title, description, priority, status, and due date.

![Create Task](screenshots/Create%20Task.png)

### Task List

Displays the tasks with their details and available management actions.

![Task List](screenshots/TaskList.png)

### Search and Filters

Allows users to search and filter tasks according to their requirements.

![Search and Filters](screenshots/Search%20n%20Filters.png)

## 7. Installation and Setup

Follow these steps to run TaskFlow locally.

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Shrushtijadhav1/TaskFlow.git
```

Navigate to the project folder:

```bash
cd TaskFlow
```

### Step 2: Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection string. Never upload your actual `.env` file or database credentials to GitHub.

Start the backend server:

```bash
npm start
```

The backend server runs on:

`http://localhost:5000`

### Step 3: Frontend Setup

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the URL displayed in the terminal, usually:

`http://localhost:5173`

## 8. API Endpoints

The backend provides REST API endpoints to perform task operations.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Task Data Fields

| Field | Description |
|---|---|
| title | Name of the task |
| description | Details about the task |
| priority | Low, Medium, or High |
| status | Pending, In Progress, or Completed |
| dueDate | Task deadline |
| createdAt | Task creation timestamp |
| updatedAt | Last update timestamp |

## 9. Validation and Error Handling

TaskFlow includes validation to maintain correct task information.

- Task title is required.
- Task title must contain at least 2 characters.
- Task title cannot exceed 100 characters.
- Description cannot exceed 500 characters.
- Priority must be Low, Medium, or High.
- Status must be Pending, In Progress, or Completed.
- Invalid task IDs are handled by the backend.
- API errors are returned with appropriate messages.
- Frontend displays error messages when requests fail.

## 10. Testing

Manual testing was performed to verify the major application functionalities.

| Test Case | Expected Result | Result |
|---|---|---|
| Retrieve tasks (GET) | Existing tasks are displayed | Passed |
| Create task (POST) | New task is created | Passed |
| Update task (PUT) | Existing task is updated | Passed |
| Delete task (DELETE) | Selected task is deleted | Passed |
| Empty title validation | Invalid task is rejected | Passed |
| Frontend production build | Build completes successfully | Passed |

The frontend production build was checked using:

```bash
npm run build
```

Backend JavaScript syntax was checked using:

```bash
node --check server.js
node --check routes/taskRoutes.js
```

## 11. AI Development Experience – CodeZero

CodeZero VS Code Extension was used during the development of TaskFlow as an AI-assisted development and code review tool.

### Activity 1: Understanding and Reviewing the Project

**Task:** Review the complete MERN stack application.

- Used CodeZero to review the frontend, backend, database integration, and project structure.
- Examined the overall application architecture and implementation.
- Identified areas that could be improved.

**Independent Verification:** Manually reviewed the existing project files and checked application functionality.

**Outcome:** Understood the project's strengths and identified areas requiring improvement.

### Activity 2: Backend Validation and API Review

**Task:** Review backend API routes and input validation.

- Used CodeZero to identify possible improvements in task creation and update operations.
- Reviewed validation for task titles and descriptions.
- Examined error handling for invalid requests and task IDs.

**Independent Verification:** Updated the backend route implementation and checked JavaScript syntax. Manually tested GET, POST, PUT, DELETE, and invalid-title requests.

**Outcome:** Improved backend validation and verified the major API operations.

### Activity 3: Frontend Error Handling and User Experience

**Task:** Review frontend error handling.

- Used CodeZero's review findings to identify improvements in frontend error messages.
- Reviewed how the application handles failed API requests.
- Considered validation and user experience improvements.

**Independent Verification:** Updated the React application and successfully ran the production build.

**Outcome:** Improved frontend error handling and verified that the application builds successfully.

### Activity 4: Security and Environment Configuration Review

**Task:** Review application configuration and security-related settings.

- Used CodeZero to identify improvements in CORS configuration.
- Reviewed environment variable configuration.
- Checked the handling of database credentials.

**Independent Verification:** Updated the backend CORS configuration and verified that the actual `.env` file remained excluded from Git tracking.

**Outcome:** Improved configuration practices and protected private database credentials.

### Independent Verification and Learning

CodeZero was used primarily for project understanding, code review, identifying issues, and suggesting improvements. The recommendations were independently reviewed before implementation.

- Checked backend JavaScript syntax.
- Successfully built the frontend.
- Manually tested GET, POST, PUT, and DELETE operations.
- Verified empty task title validation.
- Committed and pushed the updated code to GitHub.

## 12. Future Enhancements

The following features can be added in future versions:

- User registration and login.
- Authentication and authorization.
- Individual user task management.
- Email and task deadline notifications.
- Automated unit and integration testing.
- Task analytics and productivity reports.

## 13. Conclusion

TaskFlow is a MERN stack-based task management application that provides essential features for organizing and tracking daily tasks. It demonstrates the implementation of CRUD operations, REST APIs, database integration, input validation, and frontend-backend communication.

The project helped in understanding full-stack web development and practical application development using modern technologies.

## 14. Author

**Shrushti Jadhav**

Computer Science and Design Engineering Student

## 15. GitHub Repository

[TaskFlow – Task Management System](https://github.com/Shrushtijadhav1/TaskFlow)