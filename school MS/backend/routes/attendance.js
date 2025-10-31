const express = require('express');
const Attendance = require('../models/Attendance');
const { authMiddleware, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all attendance records
router.get('/', authMiddleware, async (req, res) => {
  try {
    const attendance = await Attendance.find()
      .populate('student', 'user studentId grade')
      .populate('course', 'courseCode courseName')
      .populate('markedBy', 'user')
      .sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get attendance by course
router.get('/course/:courseId', authMiddleware, async (req, res) => {
  try {
    const attendance = await Attendance.find({ course: req.params.courseId })
      .populate('student', 'user studentId grade')
      .sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get attendance by student
router.get('/student/:studentId', authMiddleware, async (req, res) => {
  try {
    const attendance = await Attendance.find({ student: req.params.studentId })
      .populate('course', 'courseCode courseName')
      .sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark attendance
router.post('/', authMiddleware, authorize('teacher', 'admin'), async (req, res) => {
  try {
    const attendance = await Attendance.create({
      ...req.body,
      markedBy: req.user._id
    });
    
    const populatedAttendance = await Attendance.findById(attendance._id)
      .populate('student', 'user studentId grade')
      .populate('course', 'courseCode courseName');
    
    res.status(201).json(populatedAttendance);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Attendance already marked for this student and date' });
    }
    res.status(500).json({ message: error.message });
  }
});

// Update attendance
router.put('/:id', authMiddleware, authorize('teacher', 'admin'), async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('student', 'user studentId grade')
      .populate('course', 'courseCode courseName');
    
    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete attendance
router.delete('/:id', authMiddleware, authorize('teacher', 'admin'), async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndDelete(req.params.id);
    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }
    res.json({ message: 'Attendance deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

