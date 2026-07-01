# 🚀 Deployment Guide for Luminary Task Dashboard

Deploying a MERN stack application requires deploying the **Frontend** and the **Backend** separately, and ensuring they can securely communicate with each other.

Here is the step-by-step guide to get your project live on the internet!

---

## Step 1: Deploy the Backend (Node.js/Express)
Since your backend is a Node.js server, it needs to run on a service that supports continuous server environments. **Render** or **Railway** are great free/cheap options.

### Instructions (Using Render.com):
1. Create a free account on [Render](https://render.com/).
2. Push your entire project to a GitHub repository.
3. In Render, click **New +** and select **Web Service**.
4. Connect your GitHub repository.
5. **Configuration:**
   * **Root Directory:** Type `server` (since your backend code is inside the `server/` folder).
   * **Build Command:** `npm install`
   * **Start Command:** `node server.js`
6. **Environment Variables:**
   * You MUST add your MongoDB connection string here.
   * Key: `MONGO_URI`
   * Value: `mongodb+srv://...` (Your Atlas Connection string)
7. Click **Deploy**. Render will give you a live URL (e.g., `https://luminary-api.onrender.com`). **Copy this URL!**

---

## Step 2: Deploy the Frontend (React + Vite)
Static frontends like React apps are best deployed on highly optimized Content Delivery Networks (CDNs) like **Vercel** or **Netlify**.

### Instructions (Using Vercel.com):
1. Create a free account on [Vercel](https://vercel.com/).
2. Click **Add New...** -> **Project** and import your GitHub repository.
3. **Configuration:**
   * **Framework Preset:** Vercel should automatically detect **Vite**.
   * **Root Directory:** Leave this blank (the default `./`), because your frontend is in the root directory.
4. **Environment Variables:**
   * This is the most important step! You need to tell your React app where the newly deployed backend lives.
   * Key: `VITE_API_URL`
   * Value: `https://luminary-api.onrender.com/api` (The URL you copied from Render in Step 1, plus `/api` at the end).
5. Click **Deploy**. 

---

## Step 3: Secure your MongoDB Atlas Cluster
Right now, your MongoDB Atlas cluster might only be allowing connections from your personal computer's IP address. You need to allow your Render backend to connect to it.

1. Go to your [MongoDB Atlas Dashboard](https://cloud.mongodb.com/).
2. On the left sidebar, click **Network Access**.
3. Click **Add IP Address**.
4. Click **Allow Access from Anywhere** (which inserts `0.0.0.0/0`).
   * *Note: For strict production security, you would instead whitelist only the specific IP addresses provided by your hosting provider (Render), but "Anywhere" is standard for getting started.*
5. Click **Confirm**.

---

## 🛑 Important Reminders for Production

* **CORS Errors:** If your frontend tries to fetch data and gets a "CORS Blocked" error in the browser console, you need to update `server/app.js`. 
  Change `app.use(cors());` to explicitly allow your Vercel URL:
  ```javascript
  app.use(cors({ origin: 'https://your-vercel-app-url.vercel.app' }));
  ```
* **Environment Variables:** Never commit your `.env` files to GitHub. They are safely excluded by your `.gitignore` file, which is why you must manually enter them in the Render and Vercel dashboards.
