# TasteBook

TasteBook is a full‑stack recipe application built during a learning project. It consists of:

- **`backend/`** – authentication and user management server (Express, MongoDB, JWT).
- **`server/`** – recipe API (Express, MongoDB).
- **`client/`** – React frontend using `react-router-dom` and context for state.

## Features (original starter)
- Static sample recipes displayed on client
- Add new recipes stored in local state / localStorage
- User registration/login handled by backend
- Simple filtering and search on recipes

> Note: The version you are viewing is the original starter; later iterations added database persistence and API calls.

## Getting Started

Make sure you have Node.js and (optionally) MongoDB installed.

### 1. Backend (auth server)
```bash
cd backend
npm install
npm start            # listens on port 5000
```
Create a `.env` file in `backend` containing your `MONGO_URI` if you wish to use MongoDB.

### 2. Recipes server
```bash
cd server
npm install
npm start            # listens on port 5000 by default (see server.js)
```
A `.env` file with `MONGO_URI` can be added to connect to a database; otherwise the app works with hardcoded samples.

### 3. Client
```bash
cd client
npm install
npm start            # launches at http://localhost:3001 or 3002
```

### 4. Navigate
Open your browser to `http://localhost:3001` (or the port printed by the React CLI) to view the application.

## Notes
- Port conflicts are resolved by changing `client/package.json` start script or setting `PORT` manually.
- New recipes are stored temporarily in localStorage unless the server is modified to persist data.
- If using MongoDB, ensure the database is running and the correct URI is set in the corresponding `.env`.

## License
MIT (add your own license if needed)

---
This README was restored/updated to reflect the original project structure after extensive modifications during development. Refer to git history for previous versions.
