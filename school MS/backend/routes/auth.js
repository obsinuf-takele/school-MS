const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'your_jwt_secret_key_change_in_production', {
    expiresIn: '30d',
  });
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, ...additionalData } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({ name, email, password, role });

    // Create role-specific profile
    if (role === 'student') {
      await Student.create({
        user: user._id,
        studentId: additionalData.studentId || `STU${Date.now()}`,
        grade: additionalData.grade || '',
        ...additionalData
      });
    } else if (role === 'teacher') {
      await Teacher.create({
        user: user._id,
        teacherId: additionalData.teacherId || `TCH${Date.now()}`,
        department: additionalData.department || '',
        ...additionalData
      });
    }

    const token = generateToken(user._id);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user with password
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current user
router.get('/me', authMiddleware, async (req, res) => {
  try {
    let profile = null;
    
    // Get role-specific profile
    if (req.user.role === 'student') {
      profile = await Student.findOne({ user: req.user._id }).populate('user');
    } else if (req.user.role === 'teacher') {
      profile = await Teacher.findOne({ user: req.user._id }).populate('user');
    }

    res.json({
      user: req.user,
      profile
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

