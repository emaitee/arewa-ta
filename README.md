# Arewa Trading Academy Management Portal

A comprehensive web-based trading academy management system built with React + Vite frontend and Node.js + MongoDB backend.

## Features

### Public Features
- Landing page with animated hero carousel
- Enrollment system with program selection (Online/Physical Trading Courses)
- Paystack payment integration
- Bio-data collection after payment

### Student Portal
- Dashboard with trading program information
- Profile management with QR code
- Attendance tracking
- Student ID and certificate download
- Trading resources access

### Admin Dashboard
- Batch management (create, configure pricing)
- Student management
- QR-based attendance system
- Certificate generation

## About Arewa Trading Academy

Arewa Trading Academy is Northern Nigeria's premier cryptocurrency trading and investment education center. We provide comprehensive training programs in:

- Cryptocurrency Trading Strategies
- Digital Asset Investment
- Blockchain Technology
- Risk Management
- Portfolio Management
- Technical Analysis

## Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS
- Framer Motion (animations)
- React Router
- Axios

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Paystack Integration
- QR Code generation

## Setup

1. **Clone and install dependencies:**
   ```bash
   ./setup.sh
   ```

2. **Configure environment:**
   - Update `backend/.env` with your MongoDB URI and Paystack keys
   - Ensure MongoDB is running

3. **Create admin user:**
   ```javascript
   // In MongoDB shell or compass
   db.users.insertOne({
     fullName: "Admin User",
     email: "admin@arewa.com",
     password: "$2a$10$...", // bcrypt hash of your password
     role: "admin"
   })
   ```

4. **Start the application:**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev

   # Terminal 2 - Frontend  
   npm run dev
   ```

## Environment Variables

Create `backend/.env`:
```
PORT=5560
MONGODB_URI=mongodb://localhost:27017/arewa-academy
JWT_SECRET=your-super-secret-jwt-key
PAYSTACK_SECRET_KEY=sk_test_your_paystack_secret_key
PAYSTACK_PUBLIC_KEY=pk_test_your_paystack_public_key
FRONTEND_URL=http://localhost:3000
```

## API Endpoints

### Public
- `GET /api/pricing` - Get current pricing
- `POST /api/payment/initialize` - Initialize payment
- `POST /api/payment/verify/:reference` - Verify payment

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Student
- `POST /api/students/bio-data` - Complete bio-data
- `GET /api/students/profile` - Get profile
- `GET /api/students/attendance` - Get attendance

### Admin
- `GET /api/admin/batches` - Get all batches
- `POST /api/admin/batches` - Create batch
- `GET /api/admin/students` - Get all students
- `POST /api/admin/attendance` - Record attendance

## Key Features Implementation

### Payment Flow
1. User selects class type and fills registration
2. Payment initialized with Paystack
3. Server-side verification on success
4. Student record created with QR code
5. Redirect to bio-data completion

### QR Code System
- Generated during payment verification
- Format: `{studentId}:{batchId}`
- Used for attendance tracking
- Displayed in student profile

### Role-based Access
- JWT-based authentication
- Protected routes for student/admin
- Middleware for role verification

## Deployment Notes

- Configure production MongoDB URI
- Set up Paystack webhook for payment verification
- Use environment variables for all secrets
- Enable CORS for production domains
- Set up SSL certificates

## License

MIT License
