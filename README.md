# University Hostel Management System

A comprehensive web application for managing university hostel operations, featuring student accommodation requests, payment processing, and administrative finance dashboards. Built with the MERN stack (MongoDB, Express.js, React, Node.js).

## 🚀 Features

### User Features (Students)
- **User Authentication**: Secure registration and login.
- **Payment Portal**: Calculate hostel fees and submit payments with proof of payment uploads.
- **Status Tracking**: View payment status and history.

### Admin Features
- **Finance Dashboard**: Overview of all payments and financial summaries.
- **Payment Management**: Verify and update payment statuses (Pending, Verified, Rejected).

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router DOM, Axios
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Authentication**: JWT (JSON Web Tokens)
- **File Uploads**: Multer

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Atlas)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd hostel02_10
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following variables:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm start
```
*Note: The frontend is configured to run on port 5000 via Vite (proxying to backend if configured).*

## 🔗 API Endpoints

### Users
- `POST /api/users` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/me` - Get current user profile (Protected)

### Payments
- `POST /api/payments/calculate` - Calculate hostel fees (Protected)
- `POST /api/payments` - Submit payment with proof (Protected, Multipart/Form-Data)
- `GET /api/payments` - Get all payments (Admin) or user payments (Student)
- `GET /api/payments/summary` - Get finance summary (Admin)
- `PUT /api/payments/:id` - Update payment status (Admin)

## 📂 Project Structure

```
hostel02_10/
├── backend/            # Express.js backend
│   ├── config/         # Database configuration
│   ├── controllers/    # Route logic
│   ├── middleware/     # Auth and error handling
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── uploads/        # Uploaded payment proofs
│   └── server.js       # Entry point
│
├── frontend/           # React frontend (Vite)
│   ├── src/
│   │   ├── pages/      # Application pages
│   │   ├── components/ # Reusable components
│   │   ├── App.jsx     # Main component with routes
│   │   └── main.jsx    # Entry point
│   └── vite.config.js  # Vite configuration
│
└── README.md           # Project documentation
```
