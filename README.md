# Task Management Web Application

A full-stack task management application. This app allows users to create, view, update, and delete tasks with a modern, responsive UI. It includes backend API integration, database persistence, and optional features like authentication and filtering.

## Dashboard
<img width="1755" height="954" alt="image" src="https://github.com/user-attachments/assets/4f882237-1717-4bf4-8919-6c82c1be6f4b" />

## Add Task

<img width="1755" height="840" alt="image" src="https://github.com/user-attachments/assets/3650a59b-854b-4a87-ac9d-e997af50712f" />

## Status - 'Pending'

<img width="1755" height="840" alt="image" src="https://github.com/user-attachments/assets/d7d1487a-8626-4457-8eea-d7455c4cad20" />

## Status - 'In Progress'

<img width="1755" height="840" alt="image" src="https://github.com/user-attachments/assets/d7a4dc1c-ee85-486b-9fcf-f0fd64a21e80" />



## Features

### Core Functionality
- **Task Management**: Create, read, update, and delete (CRUD) tasks.
- **Task Fields**: Title, Description, and Status (Pending, In Progress, Completed).
- **Responsive UI**: Modern, mobile-friendly interface using HTML, CSS, and JavaScript with Bootstrap for styling.
- **Task List**: Displays tasks in a card-based layout with status indicators.
- **Add Task Form**: Dedicated page for creating new tasks.

### Bonus Features
- **Authentication**: JWT-based user authentication (optional; can be enabled for multi-user support).
- **Filtering**: Filter tasks by status (e.g., show only "Completed" tasks).
- **Deployment**: Ready for deployment to platforms like Heroku.
- **Testing**: Includes automated tests for backend routes and manual test cases for end-to-end functionality.

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript (vanilla JS with Bootstrap for styling)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Atlas for cloud, or local instance)
- **Authentication**: JWT (JSON Web Tokens) with bcrypt for password hashing
- **Other Tools**: Mongoose (ODM), CORS, dotenv, Jest (for testing), Nodemon (dev server)

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher) installed on your machine.
- MongoDB Atlas account (for cloud database) or local MongoDB installation.
- Git for cloning the repository.

### Steps
1. **Clone the Repository**:
   ```
   git clone https://github.com/your-username/task-manager.git
   cd task-manager
   ```

2. **Set Up Backend**:
   - Navigate to the backend folder:
     ```
     cd backend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Create a `.env` file in `backend/` with the following (replace with your values):
     ```
     MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
     JWT_SECRET=your_secret_key_here
     PORT=5000
     ```
     - Get `MONGO_URI` from MongoDB Atlas (Clusters > Connect > Connect your application).
     - Ensure your IP is whitelisted in Atlas Network Access.
   - Start the backend server:
     ```
     npm run dev
     ```
     - Server runs on `http://localhost:5000`. You should see "MongoDB connected" and "Server running on port 5000".

3. **Set Up Frontend**:
   - The frontend is static files in the `frontend/` folder. Serve it using a local server to avoid CORS issues:
     ```
     npx serve frontend
     ```
     - Or use any static server (e.g., Live Server in VS Code).
     - Frontend runs on `http://localhost:3000` (or your server's port).

4. **Access the App**:
   - Open `http://localhost:3000/index.html` in your browser.
   - Add tasks via "Add Task" button, view/edit/delete them, and filter by status.

## Usage

### Frontend
- **Task List Page** (`index.html`): View all tasks, filter by status, edit, or delete.
- **Add Task Page** (`add-task.html`): Fill the form to create a new task.
- Responsive design works on desktop, tablet, and mobile.

### Backend API
The REST API handles all CRUD operations. Base URL: `http://localhost:5000/api/tasks`.

#### Endpoints
- **GET /api/tasks**: Retrieve all tasks (optional query: `?status=Completed` for filtering).
- **POST /api/tasks**: Create a new task. Body: `{ "title": "string", "description": "string", "status": "Pending|In Progress|Completed" }`.
- **PUT /api/tasks/:id**: Update a task by ID. Body: Partial task object.
- **DELETE /api/tasks/:id**: Delete a task by ID.

#### Authentication (Bonus)
- Include `Authorization: Bearer <token>` in headers.
- Login endpoint (implemented): `POST /api/auth/login` with `{ "email": "string", "password": "string" }`.

### Testing
- **Automated Tests**: Run `npm test` in `backend/` (uses Jest for route testing).
- **Manual Tests**: Refer to the included test cases (e.g., add tasks, filter, edit/delete). Use Postman for API testing.
- Example tasks are provided in the project for quick testing.

## License
This project is for educational purposes. Feel free to use and modify.

For issues or questions, open a GitHub issue or contact the maintainer.
