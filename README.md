# 🚀 GigFlow — The Ultimate Full-Stack Freelance Marketplace

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?logo=javascript&style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)






GigFlow is a premium, state-of-the-art freelance and gig marketplace that connects clients looking for talent with professional freelancers looking for work. Built with a robust modern technology stack, it supports real-time notifications via Socket.io, unified state management via Redux Toolkit, and secure token-based authentication.

---

## 🎨 Technology Stack

GigFlow is architected with a separation of concerns, featuring a high-performance backend API and a fast, responsive single-page application (SPA) frontend.

| Layer | Technologies | Key Role |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite, Redux Toolkit, React Router v7, Axios, Socket.io-client | Client-side application, reactive UI state, global store |
| **Styling** | Tailwind CSS v3, PostCSS, Glassmorphism, CSS Transitions | Modern typography, fluid grids, premium custom animations |
| **Backend** | Node.js, Express.js (v5), Mongoose (v9) | RESTful API routing, business logic, MongoDB object modeling |
| **Real-time** | Socket.io (v4) | Bid alerts, hiring notifications, socket-room communications |
| **Database** | MongoDB | Persistent JSON storage for users, gigs, and proposals |

---

## ✨ Features

- 🔐 **Secure Authentication:** Cookie-based JWT authentication with session persistence on page refresh.
- 💼 **Freelancer Flow:** Browse available gigs, submit proposals/cover letters, name pricing, and receive real-time hired alerts.
- 🎯 **Client Flow:** Post new gigs, review incoming proposals, hire the best fit, and automatically notify the hired freelancer.
- 📈 **Personalized Dashboards:** Stats overview showing posted gigs count, total proposals received, and active hires.
- 💬 **Real-time Socket Rooms:** Instant user notifications when chosen for a project.
- 🛡️ **Defensive Security:** Fixed Mongoose password double-hashing bug, secure route checks, and unified error handler.

---

## 📂 Project Architecture

```
full-stack-assignment/
├── backend/
│   ├── src/
│   │   ├── config/          # Database & Socket.io setup
│   │   ├── controllers/     # Auth, Gig, and Bid controllers
│   │   ├── middleware/      # Auth protection & Global error handling
│   │   ├── models/          # User, Gig, and Bid schemas
│   │   ├── routes/          # Express route definitions
│   │   └── server.js        # Main entry point
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/             # Axios instance configuration
    │   ├── components/      # Reusable UI cards, lists, forms
    │   ├── pages/           # Pages (Home, Login, Register, Dashboard, GigDetail)
    │   ├── store/           # Redux Toolkit store and slices
    │   ├── App.jsx          # Root component and router
    │   ├── index.css        # Global CSS stylesheet
    │   └── socket.js        # Socket.io connection setup
    ├── tailwind.config.js
    └── package.json
```

---

## 🔧 Installation & Local Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Server running locally or an Atlas connection URI

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Update the variables inside `.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/gigflow
   JWT_SECRET=your_super_secure_jwt_secret_key_change_me
   JWT_EXPIRE=30d
   NODE_ENV=development
   CLIENT_URL=http://localhost:5173
   ```
5. Launch the development server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Access the web app at `http://localhost:5173`.

---

## 🛡️ Audit & Remediation Notes

During development, a comprehensive end-to-end audit was conducted to resolve bugs and performance bottlenecks:

- **Security:** Patched the password pre-save Mongoose hook in `User.js` by adding an early-return statement to prevent duplicate hashing on profile saves.
- **REST Protocol Alignment:** Unified endpoints so that the frontend Axios requests match backend routes (e.g. converting nested `/api/gigs/:id/bids` routes to standard `/api/bids` and matching `PATCH` verbs for hiring).
- **Session Restoring:** Added automatic session retrieval via `GET /auth/me` on mount inside `App.jsx`, preventing Redux state loss on manual page refreshes.
- **Routing UX:** Swapped standard anchor tags (`<a>`) for React Router's `<Link>` component to maintain Single Page App state.
- **Socket Rooms:** Mapped socket channels to authentic User ObjectIds rather than resolving as `undefined`.