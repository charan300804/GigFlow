# GigFlow Backend

Backend API for the GigFlow freelance marketplace. Built with Node.js, Express, MongoDB, and Socket.io.

## Tech Stack

- **Node.js & Express**: API framework
- **MongoDB & Mongoose**: Database and ODM
- **JWT**: Authentication (HttpOnly cookies)
- **Socket.io**: Real-time notifications
- **Bcrypt**: Password hashing

## Prerequisites

- Node.js (v14+)
- MongoDB (Running as a Replica Set for transactions)

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Rename `.env.example` to `.env` and update values if needed.
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/gigflow
   JWT_SECRET=your_strong_secret
   ```

3. **MongoDB Transactions**
   The hiring logic uses MongoDB transactions. Ensure your MongoDB instance is running as a Replica Set.
   - For local development: [Convert Standalone to Replica Set](https://www.mongodb.com/docs/manual/tutorial/convert-standalone-to-replica-set/)
   - Or use MongoDB Atlas (supported by default).

## Scripts

- `npm run dev`: Run in development mode with nodemon
- `npm start`: Run in production mode

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/logout`
- `GET /api/auth/me`

### Gigs
- `POST /api/gigs` (Auth required)
- `GET /api/gigs` (Public, supports `?search=term`)
- `GET /api/gigs/:id`

### Bids
- `POST /api/bids` (Auth required)
- `GET /api/bids/:gigId` (Owner only)
- `PATCH /api/bids/:bidId/hire` (Owner only, Atomic Transaction)

## Real-Time Events (Socket.io)

- **Event**: `notification`
- **Payload**: `{ message: "You have been hired...", gigId: "...", gigTitle: "..." }`
- **Room**: User's ID (frontend should emit `join_user` event with userId upon login)
