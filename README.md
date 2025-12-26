# Online Internship Tracker with Bunny 🐰

A professional, production-ready Internship Tracker Web Application with AI
features and a glassmorphic UI.

## Features

- **Authentication**: Secure Login/Register with JWT.
- **Dashboard**: Visual stats, recent applications, and motivating insights.
- **Bunny AI Chatbot**: A friendly assistant to answer your questions. 🐰
- **Ghost Application Detector**: Automatically flags applications with no
  response for 30+ days.
- **Glassmorphism UI**: Modern, sleek design with dark mode by default.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express, MongoDB, Mongoose

## Setup Instructions

### 1. Prerequisites

- Node.js installed
- MongoDB locally installed or a MongoDB Atlas URI

### 2. Backend Setup

1. Navigate to `server` folder:
   ```bash
   cd server
   ```
2. Install dependencies (if not done):
   ```bash
   npm install
   ```
3. Configure `.env` if needed (Default provided).
4. Run the server:
   ```bash
   npm run dev
   # OR
   node server.js
   ```
   Server runs on `http://localhost:5000`.

### 3. Frontend Setup

1. Navigate to `client` folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   App runs on `http://localhost:5173`.

## Usage

1. Open the frontend URL.
2. Register a new account.
3. Add internships (Mock data or use API tools like Postman for now to populate
   if UI 'New' button isn't fully wired to a form yet - _Note: The Dashboard UI
   links to `/internships/new` which is a placeholder in this demo version, but
   the backend is fully ready!_)
4. Chat with Bunny in the bottom right corner!
