# Luminary Task Dashboard (MERN Stack)

A modern, full-stack task management application designed for productivity. The application features a beautiful, responsive UI built with React and Tailwind CSS, powered by a robust REST API using Node.js, Express, and MongoDB.

## 🚀 Tech Stack: What, Where, and Why

This project is built using the **MERN** stack (MongoDB, Express, React, Node.js). We intentionally avoided over-engineering the application, choosing tools that provide maximum developer velocity, performance, and clean code.

### Frontend (Client-Side)
*Located in the root `/src` directory.*

* **React (UI Library):** Used to build reusable, stateful components. React's component-based architecture keeps the UI modular and easy to maintain.
* **Vite (Build Tool):** Used instead of Create React App for blazing-fast local development server start times and optimized production builds.
* **Tailwind CSS (Styling):** Used for all UI styling. Tailwind's utility-first approach allowed us to rapidly build a custom design system (supporting dark/light themes and custom color palettes) without writing messy, globally scoped CSS files.
* **React Router DOM (Navigation):** Used for client-side routing (e.g., navigating between Dashboard, Tasks, and Settings) without triggering full page reloads, ensuring a smooth, app-like experience.
* **React Context API (State Management):** Used to manage global state (User Data, Theme Preferences, Notification Settings, and active Tasks). We used Context instead of Redux because the state complexity is relatively low, avoiding unnecessary boilerplate.
* **Axios (HTTP Client):** Used to handle all asynchronous API requests to the backend. Axios provides a cleaner syntax for handling JSON data and HTTP errors compared to the native `fetch` API.
* **Lucide React (Icons):** Used for all UI iconography. It provides a highly customizable, clean set of SVG icons.

### Backend (Server-Side)
*Located in the `/server` directory.*

* **Node.js & Express.js (Server & API):** Used to build the RESTful API. Express was chosen for its minimalist, unopinionated routing capabilities, allowing us to build lightweight, fast HTTP endpoints.
* **MongoDB Atlas & Mongoose (Database & ODM):** 
  * **MongoDB** is a NoSQL database used to store our tasks. Its document-based structure maps perfectly to our JavaScript objects.
  * **Mongoose** is an Object Data Modeling (ODM) library used to enforce strict schemas (ensuring tasks always have titles, valid priorities, and correct statuses) before data hits the database.
* **express-validator (Validation):** Middleware used to validate incoming HTTP requests (e.g., ensuring a POST request contains a valid `title` string) before the controller logic executes, preventing database crashes.
* **cors (Cross-Origin Resource Sharing):** Middleware used to allow the React frontend (running on port 5173) to securely communicate with the Express backend (running on port 5000).
* **dotenv (Environment Variables):** Used to securely store secrets like the MongoDB connection string and server ports outside of the source code.

---

## 📂 Project Structure

```text
luminary-task-dashboard/
│
├── server/                     # Backend Directory
│   ├── config/db.js            # MongoDB connection logic
│   ├── controllers/            # Business logic (Task CRUD operations)
│   ├── middleware/             # Error handling & request validation
│   ├── models/                 # Mongoose Database Schemas (Task.js)
│   ├── routes/                 # Express API URL routing
│   ├── app.js                  # Express application configuration
│   └── server.js               # Backend entry point
│
├── src/                        # Frontend Directory
│   ├── api/                    # Axios client & API wrapper functions
│   ├── components/             # Reusable UI components (Cards, Modals)
│   ├── context/                # Global State (AppContext.jsx)
│   ├── layouts/                # Wrapper layouts (Sidebar + Main Content)
│   └── pages/                  # Route views (Dashboard, Tasks, Settings)
│
├── index.html                  # HTML entry point
├── tailwind.config.js          # Tailwind theme and styling configuration
└── vite.config.js              # Vite bundler configuration
```

---

## 🛠️ How to Run Locally

Because this is a full-stack application, you must run both the backend server and the frontend client simultaneously.

### 1. Start the Backend Server
Open a terminal and navigate to the `server` folder:
```bash
cd server
npm install
npm start
```
*Note: Ensure your `server/.env` file is configured with a valid `MONGO_URI`.*

### 2. Start the Frontend Client
Open a second, separate terminal in the root project directory:
```bash
npm install
npm run dev
```

The frontend will start on `http://localhost:5173` and will communicate with the backend running on `http://localhost:5000`.
