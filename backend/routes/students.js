const express = require('express')
const User = require('../models/User')
const Batch = require('../models/Batch')
const Attendance = require('../models/Attendance')
const Timetable = require('../models/Timetable')
const auth = require('../middleware/auth')

const router = express.Router()

// Complete bio data
router.post('/bio-data', async (req, res) => {
  try {
    const {
      userId,
      telegramUsername,
      dateOfBirth,
      gender,
      address,
      city,
      state,
      guardianName,
      guardianRelationship,
      guardianPhone,
      guardianEmail,
      password,
      confirmPassword
    } = req.body
    
    // Validate password if provided
    if (password) {
      if (password !== confirmPassword) {
        return res.status(400).json({ error: 'Passwords do not match' })
      }
      
      if (password.length < 8) {
        return res.status(400).json({ error: 'Password must be at least 8 characters long' })
      }
    }
    
    const updateData = {
      telegramUsername,
      dateOfBirth,
      gender,
      address,
      city,
      state,
      guardianName,
      guardianRelationship,
      guardianPhone,
      guardianEmail,
      bioDataCompleted: true
    }
    
    // Add password to update if provided
    if (password) {
      updateData.password = password
    }
    
    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    ).populate('batchId')
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    
    // Generate JWT token for auto-login
    const jwt = require('jsonwebtoken')
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )
    
    console.log(`Bio-data completed for user: ${user.fullName} (${user.studentId})`)
    
    res.json({ 
      success: true, 
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        classType: user.classType,
        batch: user.batchId,
        bioDataCompleted: user.bioDataCompleted,
        studentId: user.studentId
      },
      message: 'Bio-data completed successfully'
    })
  } catch (error) {
    console.error('Bio-data completion error:', error)
    res.status(500).json({ error: 'Failed to update bio data', details: error.message })
  }
})

// Get student profile
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate('batchId')
      .select('-password')
    
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' })
  }
})

// Get student attendance
router.get('/attendance', auth, async (req, res) => {
  try {
    const attendance = await Attendance.find({ studentId: req.userId })
      .populate('batchId', 'name')
      .sort({ date: -1 })
    
    res.json(attendance)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch attendance' })
  }
})

// Get student timetable
router.get('/timetable', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('batchId')
    if (!user || !user.batchId) {
      return res.status(404).json({ error: 'Student batch not found' })
    }
    
    const timetable = await Timetable.findOne({
      batchId: user.batchId._id,
      classType: user.classType
    }).populate('batchId', 'name')
    
    if (!timetable) {
      return res.status(404).json({ error: 'Timetable not found for your class type' })
    }
    
    res.json(timetable)
  } catch (error) {
    console.error('Timetable fetch error:', error)
    res.status(500).json({ error: 'Failed to fetch timetable' })
  }
})

module.exports = router
