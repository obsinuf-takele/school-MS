# Installation Guide

## Step-by-Step Installation Instructions

### Prerequisites Checklist

Before starting, make sure you have:
- ✅ Node.js installed (version 14 or higher)
- ✅ npm installed (comes with Node.js)
- ✅ MongoDB installed and running
- ✅ A code editor (VS Code recommended)
- ✅ Git (optional)

### 1. Install Node.js

**Download and install Node.js:**
- Visit: https://nodejs.org/
- Download the LTS version
- Install with default options
- Verify installation:
```bash
node --version
npm --version
```

### 2. Install MongoDB

**Download and install MongoDB:**
- Visit: https://www.mongodb.com/try/download/community
- Download for Windows
- Install with default options
- **Important**: Add MongoDB to your PATH during installation

**Start MongoDB:**
- Open Command Prompt as Administrator
- Run: `mongod`
- Leave this window open (MongoDB is now running)

**Alternative**: Install MongoDB Compass (GUI tool) and start MongoDB from there

**Verify MongoDB:**
- Open a new terminal
- Run: `mongo` or `mongosh`
- You should see the MongoDB shell

### 3. Setup Backend

Open a terminal in the `school MS` folder:

```bash
# Navigate to backend folder
cd "school MS\backend"

# Install dependencies
npm install

# This will install:
# - express
# - mongoose
# - bcryptjs
# - jsonwebtoken
# - cors
# - dotenv
# - validator
# - nodemon (dev dependency)
```

**Create `.env` file:**

Create a new file called `.env` in the `backend` folder with this content:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_ms
JWT_SECRET=my_super_secret_jwt_key_change_in_production_12345
NODE_ENV=development
```

**Start the backend:**

```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected
```

✅ **Backend is running!** Leave this terminal open.

### 4. Setup Frontend

Open a **NEW terminal** in the `school MS` folder:

```bash
# Navigate to frontend folder
cd "school MS\frontend"

# Install dependencies
npm install

# This will install:
# - react
# - react-dom
# - react-router-dom
# - axios
# - react-scripts
# - and other dependencies
```

**Note**: This may take a few minutes. Be patient!

**Start the frontend:**

```bash
npm start
```

✅ **Frontend is starting!** A browser window should automatically open to http://localhost:3000

### 5. First Launch

**You should now see:**
- Backend running on port 5000
- Frontend running on port 3000
- Browser open to http://localhost:3000

**First Steps:**
1. Click "Register" on the login page
2. Fill in the registration form:
   - Name: Your name
   - Email: your@email.com
   - Role: **Select "Admin"** for full access
   - Password: (at least 6 characters)
   - Confirm Password: (must match)
3. Click "Register"
4. You should be logged in automatically!

**Explore:**
- Dashboard to see statistics
- Students, Teachers, Courses sections
- Try marking attendance

## Troubleshooting

### Backend Issues

**Problem**: "Cannot find module..."
**Solution**: 
```bash
cd "school MS\backend"
npm install
```

**Problem**: "MongoDB connection error"
**Solution**: 
- Make sure MongoDB is running
- Run `mongod` in a separate terminal
- Check that MONGODB_URI in .env is correct

**Problem**: "Port 5000 already in use"
**Solution**:
- Change PORT in backend/.env to 5001
- Update frontend/package.json proxy to http://localhost:5001

### Frontend Issues

**Problem**: "Module not found"
**Solution**:
```bash
cd "school MS\frontend"
# Delete node_modules folder
rmdir /s node_modules
# Reinstall
npm install
```

**Problem**: "Cannot connect to backend"
**Solution**:
- Make sure backend is running on port 5000
- Check backend terminal for errors
- Restart both frontend and backend

**Problem**: "Port 3000 already in use"
**Solution**:
- React will ask if you want to use a different port
- Type 'Y' and press Enter
- Browser will open to the new port

### MongoDB Issues

**Problem**: "mongod is not recognized"
**Solution**:
- Add MongoDB to your PATH
- Or use full path: `C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe`
- Or install MongoDB Compass and start from there

**Problem**: "MongoDB won't start"
**Solution**:
- Run Command Prompt as Administrator
- Check if port 27017 is already in use
- Try restarting your computer
- Reinstall MongoDB if necessary

## Quick Start Commands

**Starting the project:**

Terminal 1 (Backend):
```bash
cd "school MS\backend"
npm run dev
```

Terminal 2 (Frontend):
```bash
cd "school MS\frontend"
npm start
```

**Stopping the project:**
- Press `Ctrl + C` in both terminals
- Close the terminals

## Need More Help?

1. Check QUICKSTART.md for a quick reference
2. Check README.md for detailed documentation
3. Check PROJECT_SUMMARY.md for an overview
4. Check backend/README.md for API documentation

## Development Tips

**Hot Reload:**
- Backend: Changes automatically reload (nodemon)
- Frontend: Changes automatically reload in browser

**Database Access:**
- Use MongoDB Compass to view data
- Connect to: mongodb://localhost:27017
- Database name: school_ms

**Testing:**
- Create different users with different roles
- Test all CRUD operations
- Check role-based access

## Next Steps

After successful installation:
1. Create admin, teacher, and student accounts
2. Add sample courses
3. Enroll students in courses
4. Mark attendance
5. Explore all features
6. Customize and extend as needed!

---

**Installation Complete!** 🎉

Enjoy your School Management System!

