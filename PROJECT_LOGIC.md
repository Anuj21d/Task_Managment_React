# Detailed Project Logic Breakdown

This document provides an in-depth explanation of how the Luminary Task Dashboard works under the hood. It explains the flow of data from the frontend User Interface all the way down to the MongoDB database.

---

## 1. The Frontend Logic (React + Context API)

The frontend is responsible for rendering the UI and maintaining the state of the application so that it feels fast and responsive.

### Global State (`src/context/AppContext.jsx`)
Instead of passing data down through multiple levels of components (prop drilling), we use the **React Context API**. 
* **State Management**: `AppContext` holds the master list of `tasks`, the current `user` data, `theme` (dark/light), and `notificationSettings`.
* **Hybrid Storage**: 
  * Simple user preferences (like Dark Mode and Notification Toggles) are saved synchronously in the browser's **Local Storage** because they don't require database persistence across devices.
  * The `tasks` are fetched asynchronously from the backend server when the app loads.

### Dynamic Rendering & Filtering (`src/pages/Tasks.jsx`)
When a user types in the search bar or changes the priority filter, we don't want to make a slow request to the database every single time.
* **`useMemo` Hook**: We use `useMemo` to locally filter the master list of tasks that already exist in `AppContext`. This ensures that searching and filtering are mathematically optimized and happen instantly on the user's device without requiring a loading screen.

---

## 2. The API Layer (Connecting Frontend to Backend)

When a user interacts with a task (e.g., clicking "Save Task" in the modal), the frontend needs to talk to the backend. It does this using **Axios**.

### The Axios Client (`src/api/axios.js`)
We configured a reusable HTTP client that automatically prefixes all requests with `http://localhost:5000/api` (the URL of our backend server) and ensures that all data sent is formatted as `application/json`.

### API Functions (`src/api/taskApi.js`)
This file contains the individual JavaScript functions that trigger network requests.
* **`getTasks()`**: Sends a `GET` request.
* **`createTask(data)`**: Sends a `POST` request with the new task data attached to the "body" of the request.
* **`updateTask(id, data)`**: Sends a `PUT` request to a specific task's URL (e.g., `/api/tasks/12345`).
* **`deleteTask(id)`**: Sends a `DELETE` request.

---

## 3. The Backend Logic (Node.js + Express)

The backend listens on Port 5000. When it receives an HTTP request from Axios, it processes it in three stages: Middleware, Routing, and Controllers.

### Stage 1: Middleware (`server/app.js` & `server/middleware/`)
Before the server even looks at what the user wants to do, the request passes through middleware.
* **CORS**: Allows the frontend (running on port 5173) to securely talk to the backend (running on port 5000).
* **Express.json()**: Converts the incoming text data into a readable JavaScript Object.
* **express-validator**: Checks the incoming data. For example, if a user tries to send a `POST` request to create a task but forgets to include a `title`, the validator rejects it with a `400 Bad Request` error before it ever reaches the database.

### Stage 2: Routing (`server/routes/taskRoutes.js`)
The router acts as a traffic director.
* If a request is `GET /api/tasks`, the router sends it to the `getTasks` controller function.
* If a request is `POST /api/tasks`, the router sends it to the `createTask` controller function.

### Stage 3: Controllers & Database (`server/controllers/taskController.js`)
The controllers contain the actual business logic. They use **Mongoose** (an Object Data Modeling library) to securely interact with the MongoDB Atlas database.

Here is exactly how the 4 main API requests work:

#### 1. GET (Read Tasks)
* **Trigger**: App loads -> `useEffect` in `AppContext.jsx` runs.
* **Backend**: The `getTasks` controller runs `Task.find().sort({ createdAt: -1 })`.
* **Database**: MongoDB searches the `task_tracker` database, retrieves all documents in the `tasks` collection, sorts them from newest to oldest, and returns them.
* **Result**: The backend replies with a `200 OK` status and the JSON list of tasks. The frontend updates React state, and the UI displays the task cards.

#### 2. POST (Create Task)
* **Trigger**: User clicks "Create Task" in the UI modal.
* **Backend**: The `createTask` controller receives the task details in `req.body`. It runs `Task.create(req.body)`.
* **Database**: Mongoose checks the data against the `Task.js` schema (ensuring `priority` is valid, etc.). Once validated, MongoDB saves the new document.
* **Result**: The backend replies with a `201 Created` status and sends back the newly saved task (which now has a MongoDB `_id`). The frontend injects this new task directly into the React state array, causing the new card to instantly appear on the screen.

#### 3. PUT (Update Task)
* **Trigger**: User edits a task OR clicks the checkbox to complete it.
* **Backend**: The `updateTask` controller looks at the ID in the URL (`req.params.id`) and the new data in `req.body`. It runs `Task.findByIdAndUpdate()`.
* **Database**: MongoDB finds the specific document and securely replaces its old values with the new ones.
* **Result**: The backend replies with `200 OK` and the updated task. The frontend uses a `.map()` function to find the old task in the React state and swap it out for the new one.

#### 4. DELETE (Remove Task)
* **Trigger**: User clicks the red "Delete Task" button.
* **Backend**: The `deleteTask` controller reads the ID from the URL. It runs `Task.findById()` to ensure the task actually exists, then runs `task.deleteOne()`.
* **Database**: MongoDB permanently erases the document from the cluster.
* **Result**: The backend replies with `200 OK`. The frontend uses a `.filter()` function to completely remove the task from the React state, instantly removing the card from the UI.
