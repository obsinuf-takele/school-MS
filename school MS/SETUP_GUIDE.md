# Complete Setup Guide for School Management System

## ⚠️ Prerequisites Installation

Your system needs Node.js and MongoDB to run this application. Follow these steps carefully.

---

## Step 1: Install Node.js

### Download Node.js

1. Visit: https://nodejs.org/
2. Download the **LTS (Long Term Support)** version
   - Recommended: Latest LTS version (v18.x or v20.x)
   - Windows Installer (.msi) for 64-bit

### Install Node.js

1. Run the downloaded installer
2. Click "Next" through the installation wizard
3. **Important**: Make sure to check "Automatically install the necessary tools" option
4. Click "Install"
5. Wait for installation to complete
6. Click "Finish"

### Verify Installation

Open a **NEW** terminal (close and reopen PowerShell/Command Prompt) and run:

```bash
node --version
npm --version
```

You should see version numbers like:

```
v20.10.0
10.2.3
```

**If you get "command not found" errors:**

- Close and reopen the terminal completely
- Restart your computer
- Reinstall Node.js with "Add to PATH" option checked

---

## Step 2: Install MongoDB

### Option A: MongoDB Community Server (Recommended)

1. Visit: https://www.mongodb.com/try/download/community
2. Select:
   - Version: Latest (7.0 or 6.0)
   - Platform: Windows
   - Package: MSI
3. Click "Download"

### Install MongoDB

1. Run the downloaded installer
2. Choose "Complete" installation
3. **Important**: Check "Install MongoDB as a Service"
4. **Important**: Check "Install MongoDB Compass"
5. Click "Install"
6. Wait for installation to complete
7. Click "Finish"

### Verify MongoDB

1. MongoDB Compass should open automatically
2. Click "Connect" (uses default connection string)
3. You should see the MongoDB interface

**Or manually start MongoDB:**

Open a terminal and run:

```bash
mongod
```

Leave this window open. MongoDB is now running.

---

## Step 3: Setup Backend

Now that Node.js and MongoDB are installed, let's set up the backend!

### 3.1 Navigate to Backend

Open a terminal in the `school MS` folder:

```bash
cd "school MS\backend"
```

### 3.2 Install Dependencies

```bash
npm install
```

This will take 1-2 minutes. You'll see lots of output as packages install.

**Expected output:**

```
added 150 packages, and audited 151 packages in 30s

15 packages are looking for funding
```

### 3.3 Create .env File

**IMPORTANT**: You need to create a `.env` file in the `backend` folder.

**Option 1: Create manually**

1. Open the `backend` folder in File Explorer
2. Look for `env.example` file
3. Create a new file named `.env` (exactly `.env`, not `env.txt`)
4. Copy the contents from `env.example` into `.env`
5. Modify the values:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_ms
JWT_SECRET=my_super_secret_jwt_key_change_in_production_12345
NODE_ENV=development
```

**Option 2: Using Command Line**

In PowerShell:

```powershell
cd "school MS\backend"
Copy-Item env.example .env
```

Then edit `.env` and update the values.

### 3.4 Start Backend Server

```bash
npm run dev
```

**You should see:**

```
Server running on port 5000
MongoDB connected
```

**If you see errors:**

**"MongoDB connection error":**

- Make sure MongoDB is running (`mongod` in another terminal)
- Check your `.env` file has correct MONGODB_URI
- Try restarting MongoDB

**"Port 5000 already in use":**

- Change PORT in `.env` to 5001
- Update frontend/package.json later to match

**"Cannot find module":**

- Run `npm install` again
- Delete `node_modules` folder and run `npm install`

---

## Step 4: Setup Frontend

Open a **NEW TERMINAL** (keep backend running in first terminal).

### 4.1 Navigate to Frontend

```bash
cd "school MS\frontend"
```

### 4.2 Install Dependencies

```bash
npm install
```

This will take **3-5 minutes**. Be patient!

You'll see lots of output. This is normal.

**Expected output:**

```
added 2000 packages, and audited 2001 packages in 2m

found 0 vulnerabilities
```

### 4.3 Start Frontend

```bash
npm start
```

**Your browser should automatically open** to http://localhost:3000

If not, manually open: http://localhost:3000

**You should see:**

- A login page with purple/blue gradient
- Option to Register or Login

---

## Step 5: Create Your First Account

### Register as Admin

1. Click "Register" on the login page
2. Fill in the form:
   - Name: Your name
   - Email: your@email.com (any email works)
   - Role: **Select "Admin"** (important!)
   - Password: yourpassword123
   - Confirm Password: yourpassword123
3. Click "Register"

**You'll be automatically logged in!**

### Explore the Dashboard

You should now see:

- Your dashboard with statistics
- Navigation bar at the top
- Four stat cards (Students, Teachers, Courses, Attendance)

---

## Step 6: Test the System

### Add Sample Data

1. **Add a Student:**

   - Go to "Students" section
   - Click "Add Student"
   - Fill in student details
   - Save

2. **Add a Teacher:**

   - Go to "Teachers" section
   - Click "Add Teacher"
   - Fill in teacher details
   - Save

3. **Create a Course:**

   - Go to "Courses" section
   - Click "Add Course"
   - Fill in course details
   - Select a teacher
   - Save

4. **Mark Attendance:**
   - Go to "Attendance" section
   - Click "Mark Attendance"
   - Select a student and course
   - Mark as "present"
   - Save

---

## Troubleshooting

### Node.js Issues

**"node is not recognized"**

- Reinstall Node.js
- During installation, check "Add to PATH"
- Restart your computer
- Close and reopen terminal

**"npm is not recognized"**

- Node.js didn't install correctly
- Reinstall Node.js
- npm comes with Node.js

**"EACCES permissions error"**

- Run terminal as Administrator
- Or install using nvm (Node Version Manager)

### MongoDB Issues

**"mongod is not recognized"**

- MongoDB not installed or not in PATH
- Reinstall MongoDB
- During installation, check "Install as a Service"
- Restart computer

**"MongoDB connection error"**

- Make sure MongoDB is running
- Open a terminal and run: `mongod`
- Or start it from MongoDB Compass
- Check .env file has correct MONGODB_URI

**"Port 27017 already in use"**

- Another instance of MongoDB is running
- Stop all MongoDB processes
- Restart computer
- Try again

### Frontend Issues

**"Module not found"**

```bash
cd "school MS\frontend"
rmdir /s node_modules
npm install
```

**"Proxy error"**

- Make sure backend is running
- Check backend is on port 5000
- Restart both frontend and backend

**"Port 3000 already in use"**

- React will ask to use another port
- Type Y and press Enter
- Browser will open to new port

### Backend Issues

**"Cannot find module"**

```bash
cd "school MS\backend"
rmdir /s node_modules
npm install
```

**"JWT secret missing"**

- Check your `.env` file exists
- Check .env has JWT_SECRET
- Restart backend

**"Port already in use"**

- Another app is using port 5000
- Change PORT in .env to 5001
- Restart backend

---

## Quick Commands Reference

### Start Project (Every Time)

**Terminal 1 - Backend:**

```bash
cd "school MS\backend"
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd "school MS\frontend"
npm start
```

### Stop Project

Press `Ctrl + C` in both terminals

### Reset Everything

1. Delete `node_modules` in both frontend and backend
2. Delete `package-lock.json` files
3. Run `npm install` in both folders
4. Restart everything

---

## Need More Help?

1. Check `README.md` for full documentation
2. Check `INSTALLATION.md` for detailed steps
3. Check `PROJECT_SUMMARY.md` for overview
4. Check terminal output for specific errors
5. Make sure Node.js and MongoDB are running

---

## Success Checklist

Before starting the application, make sure:

- ✅ Node.js installed and verified (`node --version`)
- ✅ npm installed and verified (`npm --version`)
- ✅ MongoDB installed and running
- ✅ Backend dependencies installed (`npm install` in backend)
- ✅ Frontend dependencies installed (`npm install` in frontend)
- ✅ `.env` file created in backend folder
- ✅ Backend server running on port 5000
- ✅ Frontend server running on port 3000
- ✅ Browser opened to http://localhost:3000

---

**Once all checkboxes are green, you're ready to use the School Management System!** 🎉
