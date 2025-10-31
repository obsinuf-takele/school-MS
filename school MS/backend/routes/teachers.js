const express = require('express');
const Teacher = require('../models/Teacher');
const { authMiddleware, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all teachers
router.get('/', authMiddleware, async (req, res) => {
  try {
    const teachers = await Teacher.find().populate('user', 'name email avatar');
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get teacher by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id).populate('user', 'name email avatar');
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update teacher
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'name email avatar');
    
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete teacher
router.delete('/:id', authMiddleware, authorize('admin'), async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

