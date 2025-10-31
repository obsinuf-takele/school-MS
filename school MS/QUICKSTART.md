# Quick Start Guide

## 1. Backend Setup

Open a terminal and run:

```bash
cd "school MS/backend"
npm install
```

Create a `.env` file in the backend folder with this content:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_ms
JWT_SECRET=my_super_secret_jwt_key_12345
NODE_ENV=development
```

**Important:** Make sure MongoDB is installed and running on your system!

Start the backend:
```bash
npm run dev
```

You should see: `Server running on port 5000` and `MongoDB connected`

## 2. Frontend Setup

Open a NEW terminal and run:

```bash
cd "school MS/frontend"
npm install
```

Start the frontend:
```bash
npm start
```

The browser should automatically open to http://localhost:3000

## 3. First Use

1. Register a new account (choose Admin role for full access)
2. Login with your credentials
3. Explore the dashboard and features!

## Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is installed and running
- Try: `mongod` in a separate terminal
- Or install MongoDB Compass to start it

**Port Already in Use:**
- Change PORT in backend/.env to something else (like 5001)
- Update frontend/package.json proxy to match

**Module Not Found:**
- Delete `node_modules` folder
- Run `npm install` again

## Need Help?

Check the README.md files in each folder for detailed documentation!

