```markdown
# Digital Business Card Generator

This is a full-stack MERN-style application (MongoDB, Express, React, Node) that lets users sign up, log in, and create a shareable digital business card.

Features
- User authentication (Signup / Login) using JWT
- Protected routes for user-specific operations
- Create, read and update functionality for a digital business card
- Frontend built with React + Vite + Tailwind CSS
- RESTful backend API using Express and MongoDB (Mongoose)

Project structure

fullstack-auth-app/
├── backend/
│   ├── package.json            # backend npm manifest (scripts: `dev`, `start`)
│   ├── server.js               # Express server entry
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Logic for signup/login
│   │   └── cardController.js   # Logic for card creation
│   ├── middleware/
│   │   ├── authMiddleware.js   # Verify JWT token
│   ├── models/
│   │   ├── user.js             # user model
│   │   └── BusinessCard.js     # business card model
│   ├── routes/
│   │   ├── authRoutes.js       # Signup/Login routes
│   │   └── cardRoutes.js       # Card page routes
│   └── utils/
│       └── generateToken.js    # JWT generation helper
│
├── frontend/
│   ├── package.json            # frontend npm manifest (scripts: `dev`, `build`, `preview`)
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html 
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── components/
│       │   ├── Header.jsx
│       │   └── ProtectedRoute.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Card.jsx
│       │   ├── Login.jsx
│       │   └── Signup.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       └── services/
│           └── api.js
|
├── readme.md
└── .gitignore

Setup & Installation

Prerequisites
- Node.js (v16+ recommended)
- npm
- MongoDB (local instance)

1) Backend

Open a terminal and run:

```powershell
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following (example):
(Already provided for a localhost in this repository)

```text
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
PORT=5000
```

Start the backend (development):

```powershell
npm run dev
```

This runs `nodemon server.js`. To run without nodemon: `npm start`.

The server defaults to port 5000 (http://localhost:5000) unless `PORT` is set in `.env`.

2) Frontend

Open another terminal and run:

```powershell
cd frontend
npm install
npm run dev
```

This runs the Vite dev server (typically at http://localhost:5173).

Notes
- API routes are mounted under `/api`:
	- Auth: `/api/auth`
	- Card: `/api/card`
- The backend expects a MongoDB connection string and `JWT_SECRET` in `.env`.
- If you add new environment variables, restart the server.

Contributing / Next steps
- Add tests for API endpoints and React components.
- Wire error middleware (uncomment in `server.js`) for production readiness.

```