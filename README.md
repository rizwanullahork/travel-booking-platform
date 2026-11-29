# AeroStay — Flight & Hotel Travel Booking Platform

A full-stack **MERN** (MongoDB, Express, React, Node.js) web application for searching and booking flights and luxury hotels, complete with interactive seat selection, user booking management, and an Admin dashboard.

## Features

- **Flight Search & Interactive Seat Map**: Search flights by origin, destination, and date; view real-time occupied seats and pick your seat before checkout.
- **Hotel Search & Stay Reservation**: Search hotels by location, view property details and amenities, choose check-in/check-out dates and guest count, and calculate stay totals.
- **Real Checkout & Booking Persistence**: Bookings are persisted in MongoDB with seat availability validation and automatic seat count updates.
- **Authentication & User Dashboard**: JWT-based registration and login, personal booking history, and booking cancellation.
- **Admin Panel**: Manage all platform bookings (update status: `Confirmed`, `Pending`, `Cancelled`), and add or delete flights and hotels.

## Tech Stack

- **Frontend**: React 19, Vite 7, React Router 7, Tailwind CSS v4, Framer Motion, Axios, Lucide React
- **Backend**: Node.js, Express 5, Mongoose 9, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`
- **Database**: MongoDB

## Project Structure

```text
Flight/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── data/            # Seed sample users, flights, and hotels
│   ├── middleware/      # JWT auth & admin guards
│   ├── models/          # Mongoose schemas (User, Flight, Hotel, Booking)
│   ├── routes/          # Express API routes
│   ├── utils/           # JWT token generator
│   ├── .env.example     # Environment variables template
│   ├── seed.js          # Database seed CLI script
│   └── server.js        # Express app entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, Footer, SearchForm, FlightCard, HotelCard
│   │   ├── context/     # AuthContext
│   │   └── pages/       # Home, Results, Details, Checkout, Dashboard, Admin, Auth
│   ├── index.html
│   └── vite.config.js
├── .gitignore
├── package.json         # Root scripts & frontend dependencies
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally or a MongoDB Atlas connection string

### 1. Install Dependencies

```bash
# Install frontend dependencies from root
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Configure Environment Variables

Copy `backend/.env.example` to `backend/.env` and update values as needed:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/travelbooking
JWT_SECRET=your_super_secret_jwt_key_here
```

### 3. Seed Sample Data (Optional)

```bash
npm run seed
```

Demo accounts created by the seed script:
- **Admin**: `admin@travel.com` / `password123`
- **User**: `john@example.com` / `password123`

### 4. Run the Application

Open two terminals in the project root:

```bash
# Terminal 1: Start backend API (port 5000)
npm run server

# Terminal 2: Start frontend Vite dev server (port 5173)
npm run dev
```

## Available Root Scripts

- `npm run dev` — Start Vite frontend dev server
- `npm run build` — Build frontend for production (`frontend/dist`)
- `npm run preview` — Preview production frontend build
- `npm run server` — Run backend with Nodemon
- `npm run backend` — Run backend with Node
- `npm run seed` — Import sample data into MongoDB
- `npm run seed:destroy` — Remove all seeded data from MongoDB
