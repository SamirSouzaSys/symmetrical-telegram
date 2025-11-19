Code Challenge for Senior Fullstack Frontend Engineer (React + Node.js)
Code Challenge

Overview
You will build a small React application with a backend API using Node.js and Express.
The app will display a list of "tasks" fetched from the backend, allow adding new tasks, and mark tasks as completed.
You will also write unit and integration tests for both frontend and backend parts.

This challenge assesses your ability to:
Develop React components using hooks and best practices.

Build and support backend endpoints with Node.js/Express.

Write tests using Jest and React Testing Library.

Debug and handle state updates correctly.

Demonstrate clean, maintainable code and clear communication.

Requirements
Backend (Node.js + Express):

Create an Express server with the following endpoints:

GET /tasks - returns a JSON array of tasks.

POST /tasks - accepts a JSON body with { title: string } and adds a new task with completed: false.

PATCH /tasks/:id - toggles the completed status of the task with the given id.

Tasks can be stored in-memory (no database required).
