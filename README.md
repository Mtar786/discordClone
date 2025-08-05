# Discord Clone (MERN Stack)

This repository contains a simple Discord‑like chat application built with the **MERN** stack.  It demonstrates how to combine a Node.js/Express backend with a React front end and use MongoDB for persistent data storage and Socket.io for real‑time communication.

## Features

* **User Authentication** – Users can register and log in using an email and password. Passwords are securely hashed with **bcrypt** and authentication is managed via **JWT**.
* **Channel Management** – Authenticated users can create channels and view channels they belong to.
* **Real‑Time Messaging** – Messages are sent and received in real time using **Socket.io**.  Channels act like chat rooms.
* **MERN Stack** – MongoDB, Express, React and Node.js form the core stack.  The front end uses plain React (no routing) for simplicity, but you can easily integrate React Router or Redux.

## Project Structure

```
discord‑clone/
├── README.md       — Project documentation (this file)
├── backend/        — Express API with MongoDB models and Socket.io
│   ├── index.js    — Entry point for the server
│   ├── package.json
│   ├── models/     — Mongoose models (User and Channel)
│   ├── routes/     — Express route handlers (authentication and channels)
│   └── socket.js   — Socket.io setup
└── frontend/       — React application with Socket.io client
    ├── package.json
    └── src/
        ├── index.js
        ├── App.js
        └── services/
            └── api.js
```

## Getting Started

### Prerequisites

* Node.js (v16 or later)
* npm or yarn
* MongoDB running locally on the default port (or adjust the connection string in `backend/index.js`)

### Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server (with automatic reload using nodemon):
   ```bash
   npm run dev
   ```
   The API will be served at `http://localhost:5000`.

### Frontend

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
   The app will open in your default browser at `http://localhost:3000`.

## Usage

1. **Register** – Click the “Register” button in the UI and enter a username, email and password when prompted.
2. **Login** – Click “Login” and provide your email and password.  After logging in, your available channels will load.
3. **Create a Channel** – Use the input field on the left to create a new channel.  The channel will appear in your list and your session will automatically join it.
4. **Send Messages** – Select a channel from the list and type a message.  Messages are sent in real time to all other connected users in the channel.

## Notes

* This application is intentionally minimal to illustrate the basics of a chat app.  You can extend it with additional features like direct messages, user profiles, channel roles and permissions, React Router for navigation, improved styling, and production‑grade deployment.
* The JWT secret used in the demo code (`"your_secret_key_here"`) should be replaced with a strong secret for any real project.  Consider storing secrets in environment variables.
* The API endpoints are prefixed with `/api`.  Routes requiring authentication expect an `Authorization: Bearer <token>` header.

## License

This project is provided for educational purposes.  Feel free to modify and distribute it under the terms of the MIT license.