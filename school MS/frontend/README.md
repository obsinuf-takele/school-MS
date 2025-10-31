# School Management System - Frontend

A modern React frontend for the School Management System.

## Features

- Responsive UI with modern design
- User authentication
- Role-based dashboards
- Student management
- Teacher management
- Course management
- Attendance tracking

## Technologies

- React 18
- React Router DOM
- Axios for API calls
- Font Awesome icons
- Modern CSS

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Make sure the backend server is running on http://localhost:5000

3. Start the development server:
```bash
npm start
```

The application will open at http://localhost:3000

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
src/
├── components/      # Reusable components
│   └── Navbar.js
├── pages/          # Page components
│   ├── Login.js
│   ├── Register.js
│   ├── Dashboard.js
│   ├── Students.js
│   ├── Teachers.js
│   ├── Courses.js
│   └── Attendance.js
├── App.js          # Main app component
├── App.css         # App styles
├── index.js        # Entry point
└── index.css       # Global styles
```

## User Roles

### Student
- View courses
- View attendance records

### Teacher
- Manage students
- Manage courses
- Mark attendance

### Admin
- Full system access
- Manage all entities
- Delete records

