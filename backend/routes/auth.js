const express = require('express')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const auth = require('../middleware/auth')

const router = express.Router()

// Login
router.post('/login', async (req, res) => {
  try {
    const { identifier, password, email } = req.body
    
    // Support both old format (email) and new format (identifier)
    const loginField = identifier || email
    
    if (!loginField || !password) {
      return res.status(400).json({ error: 'Please provide email/student ID and password' })
    }
    
    // Try to find user by email or student ID
    let user = null
    
    // Check if it's an email (contains @) or student ID
    if (loginField.includes('@')) {
      user = await User.findOne({ email: loginField }).populate('batchId')
    } else {
      // Try to find by student ID
      user = await User.findOne({ studentId: loginField.toUpperCase() }).populate('batchId')
    }
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid email/student ID or password' })
    }
    
    // Check password
    const isValidPassword = await user.comparePassword(password)
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email/student ID or password' })
    }
    
    // Update last login
    user.lastLogin = new Date()
    await user.save()
    
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )
    
    console.log(`User logged in: ${user.fullName} (${user.studentId || user.email})`)
    
    res.json({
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
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Login failed', details: error.message })
  }
})

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('batchId').select('-password')
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' })
  }
})

module.exports = router
