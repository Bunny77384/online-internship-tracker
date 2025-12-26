# 🚀 Deployment Guide

Follow these steps to deploy your Internship Tracker to the web using **Vercel**
and **MongoDB Atlas**.

## Phase 1: Database Setup (MongoDB Atlas)

1. **Create Account**: Go to
   [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign up/login.
2. **Create Cluster**: Create a new "Shared" cluster (FREE tier).
3. **Create User**:
   - Go to **Database Access**.
   - Add New Database User.
   - Username: `admin` (or your choice).
   - Password: `your_strong_password` (Save this!).
4. **Network Access**:
   - Go to **Network Access**.
   - Add IP Address -> **Allow Access from Anywhere** (`0.0.0.0/0`). (Required
     for Vercel).
5. **Get Connection String**:
   - Go to **Database** -> **Connect** -> **Drivers**.
   - Copy the connection string. It looks like:
     `mongodb+srv://admin:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority`
   - Replace `<password>` with your actual password.

## Phase 2: Backend Deployment (Vercel)

1. **Install Vercel CLI** (if not installed) or use the Dashboard.
   - We will use the **Vercel Dashboard** (easier).
   - Push your code to **GitHub** first if you haven't.
2. **Deploy Server**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard) -> **Add New** ->
     **Project**.
   - Import your GitHub Repository.
   - **Root Directory**: Click "Edit" and select `server`.
   - **Environment Variables**: Add the following:
     - `MONGO_URI`: (Paste your MongoDB Atlas connection string from Phase 1)
     - `JWT_SECRET`: (Create a strong random secret, e.g., `mysecretkey123`)
     - `CLIENT_URL`: `https://your-frontend-project.vercel.app` (You will update
       this _after_ deploying frontend, or set it to `*` for now).
   - Click **Deploy**.
3. **Get Backend URL**:
   - Once deployed, copy the domain (e.g.,
     `https://intern-tracker-server.vercel.app`).
   - **Important**: Test it by visiting
     `https://intern-tracker-server.vercel.app/`. You should see "API is
     running...".

## Phase 3: Frontend Deployment (Vercel)

1. **Deploy Client**:
   - Go to Vercel Dashboard -> **Add New** -> **Project**.
   - Import the _Same_ GitHub Repository.
   - **Root Directory**: Click "Edit" and select `client`.
   - **Environment Variables**:
     - `VITE_API_URL`: `https://your-backend-url.vercel.app/api` (Paste the URL
       from Phase 2 and append `/api`).
   - Click **Deploy**.

## Phase 4: Final Connect

1. **Update Backend CORS**:
   - Go back to your **Backend Project** in Vercel -> **Settings** ->
     **Environment Variables**.
   - Edit `CLIENT_URL` to match your actual Frontend URL (e.g.,
     `https://internship-tracker-frontend.vercel.app`).
   - **Redeploy** the Backend (Go to Deployments -> Redeploy) for the change to
     take effect.

## 🎉 Done!

Your app is now live!

- **Frontend**: Accessible via the Vercel Frontend URL.
- **Backend**: Running serverless on Vercel.
- **Database**: Hosted securely on MongoDB Atlas.
