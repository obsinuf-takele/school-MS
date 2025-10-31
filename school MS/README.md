# School Management System

A comprehensive web application for managing school operations including students, teachers, courses, and attendance.

## Tech Stack

**Backend:**

- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcryptjs

**Frontend:**

- React.js
- React Router
- Axios
- Font Awesome

## Features

- 🔐 User authentication and authorization
- 👥 Student management
- 👨‍🏫 Teacher management
- 📚 Course management
- ✅ Attendance tracking
- 📊 Dashboard with statistics
- 🎨 Modern and responsive UI
- 🔒 Role-based access control

## Installation & Setup

### 🚫 Can't Install Apps?

**No installation needed!** Use cloud solutions:

- **`NOT_INSTALL_REQUIRED.md`** ← Use GitHub Codespaces, Replit, or other cloud options

### ⚠️ First Time Setup?

**If you don't have Node.js or MongoDB installed**, please read:

- **`SETUP_GUIDE.md`** - Complete installation guide with troubleshooting
- **`INSTALLATION.md`** - Detailed setup instructions
- **`START_HERE.md`** - Quick start guide

### Prerequisites

- Node.js (v14 or higher)
- MongoDB installed and running
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

```bash
cd "school MS/backend"
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_ms
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

4. Start the backend server:

```bash
npm run dev
```

The backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd "school MS/frontend"
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The frontend will run on http://localhost:3000

## Default Roles

- **Admin**: Full system access
- **Teacher**: Can manage courses and attendance
- **Student**: Can view courses and attendance

## Usage

1. Open your browser and go to http://localhost:3000
2. Register a new account or login
3. Explore the dashboard and features based on your role

## Project Structure

```
school MS/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Entry point
│   └── package.json
└── frontend/
    ├── public/          # Static files
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── App.js       # Main app
    │   └── index.js     # Entry point
    └── package.json
```

## API Documentation

See `backend/README.md` for detailed API endpoint documentation.

## Security Notes

- Change the JWT_SECRET in production
- Use environment variables for sensitive data
- Implement HTTPS in production
- Add input validation and sanitization
- Regular security updates

## License

MIT License

## Contributing

Feel free to fork and submit pull requests for any improvements.

## Support

For issues or questions, please create an issue in the repository.
