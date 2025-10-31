# School Management System - Backend

A Node.js and Express backend API for the School Management System.

## Features

- User Authentication (JWT)
- Role-based access control (Admin, Teacher, Student)
- Student management
- Teacher management
- Course management
- Attendance tracking

## Technologies

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_ms
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

3. Make sure MongoDB is running on your system.

4. Start the server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The server will run on http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user (protected)

### Students
- `GET /api/students` - Get all students (protected)
- `GET /api/students/:id` - Get student by ID (protected)
- `PUT /api/students/:id` - Update student (protected)
- `DELETE /api/students/:id` - Delete student (admin only)

### Teachers
- `GET /api/teachers` - Get all teachers (protected)
- `GET /api/teachers/:id` - Get teacher by ID (protected)
- `PUT /api/teachers/:id` - Update teacher (protected)
- `DELETE /api/teachers/:id` - Delete teacher (admin only)

### Courses
- `GET /api/courses` - Get all courses (protected)
- `GET /api/courses/:id` - Get course by ID (protected)
- `POST /api/courses` - Create course (admin, teacher)
- `PUT /api/courses/:id` - Update course (admin, teacher)
- `DELETE /api/courses/:id` - Delete course (admin only)
- `POST /api/courses/:id/enroll` - Enroll student (admin, teacher)

### Attendance
- `GET /api/attendance` - Get all attendance records (protected)
- `GET /api/attendance/course/:courseId` - Get attendance by course
- `GET /api/attendance/student/:studentId` - Get attendance by student
- `POST /api/attendance` - Mark attendance (teacher, admin)
- `PUT /api/attendance/:id` - Update attendance (teacher, admin)
- `DELETE /api/attendance/:id` - Delete attendance (teacher, admin)

