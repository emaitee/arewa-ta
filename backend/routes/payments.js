const express = require('express')
const axios = require('axios')
const User = require('../models/User')
const Batch = require('../models/Batch')
const QRCode = require('qrcode')

const router = express.Router()

// Initialize payment
router.post('/initialize', async (req, res) => {
  try {
    const { fullName, email, phone, classType, amount } = req.body
    
    const paymentData = {
      email,
      amount: amount * 100, // Paystack expects amount in kobo
      callback_url: `${process.env.FRONTEND_URL}/payment-success`,
      metadata: {
        fullName,
        phone,
        classType
      }
    }
    
    const response = await axios.post(
      'https://api.paystack.co/transaction/initialize',
      paymentData,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    )
    
    res.json(response.data.data)
  } catch (error) {
    res.status(500).json({ error: 'Payment initialization failed' })
  }
})

// Test payment (for development only)
router.post('/test-success', async (req, res) => {
  try {
    const { fullName, email, phone, classType } = req.body
    
    console.log('Processing test payment for:', email)
    
    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      console.log('User already exists:', existingUser._id)
      return res.json({ success: true, userId: existingUser._id })
    }
    
    // Find active batch
    const activeBatch = await Batch.findOne({ status: 'open' })
    if (!activeBatch) {
      return res.status(400).json({ error: 'No active batch found' })
    }
    
    // Generate student ID
    const studentCount = await User.countDocuments({ role: 'student' })
    const studentId = `ARW${String(studentCount + 1).padStart(4, '0')}`
    
    // Generate QR code
    const qrData = `${studentId}:${activeBatch._id}`
    const qrCode = await QRCode.toDataURL(qrData)
    
    // Create user
    const user = new User({
      fullName,
      email,
      phone,
      password: Math.random().toString(36).slice(-8),
      classType,
      batchId: activeBatch._id,
      paymentStatus: 'completed',
      studentId,
      qrCode
    })
    
    console.log('Creating test user:', user.fullName)
    await user.save()
    
    // Add student to batch
    activeBatch.students.push(user._id)
    await activeBatch.save()
    
    console.log(`Test user created: ${user.fullName} (${studentId})`)
    res.json({ success: true, userId: user._id })
  } catch (error) {
    console.error('Test payment error:', error.message)
    res.status(500).json({ error: 'Test payment failed', details: error.message })
  }
})

// Verify payment
router.post('/verify/:reference', async (req, res) => {
  try {
    const { reference } = req.params
    
    console.log('Verifying payment for reference:', reference)
    
    // Handle test payments
    if (reference.startsWith('test_')) {
      console.log('Processing test payment verification')
      
      // For test payments, we need to find the user that was just created or already exists
      // We can extract the timestamp from the reference to find recent users
      const timestamp = reference.split('_')[1]
      const testTime = new Date(parseInt(timestamp))
      const fiveMinutesAgo = new Date(testTime.getTime() - 5 * 60 * 1000)
      
      // Find the most recent user created around the test time
      const recentUser = await User.findOne({ 
        paymentStatus: 'completed',
        createdAt: { $gte: fiveMinutesAgo }
      }).sort({ createdAt: -1 })
      
      if (recentUser) {
        console.log('Found recent test user:', recentUser._id)
        return res.json({ success: true, userId: recentUser._id })
      } else {
        console.log('No recent test user found, this might be a duplicate verification')
        // Try to find any completed payment user as fallback
        const anyUser = await User.findOne({ paymentStatus: 'completed' }).sort({ createdAt: -1 })
        if (anyUser) {
          console.log('Using most recent user as fallback:', anyUser._id)
          return res.json({ success: true, userId: anyUser._id })
        }
        return res.status(400).json({ error: 'Test user not found' })
      }
    }
    
    // Verify with Paystack for real payments
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
        }
      }
    )
    
    console.log('Paystack verification response:', response.data)
    
    const { data } = response.data
    
    if (data.status === 'success') {
      const { metadata } = data
      
      console.log('Payment successful, creating user with metadata:', metadata)
      
      // Find active batch
      const activeBatch = await Batch.findOne({ status: 'open' })
      if (!activeBatch) {
        console.error('No active batch found')
        return res.status(400).json({ error: 'No active batch available' })
      }
      
      console.log('Found active batch:', activeBatch.name)
      
      // Check if user already exists
      const existingUser = await User.findOne({ email: data.customer.email })
      if (existingUser) {
        console.log('User already exists:', existingUser._id)
        return res.json({ success: true, userId: existingUser._id })
      }
      
      // Generate student ID
      const studentCount = await User.countDocuments({ role: 'student' })
      const studentId = `ARW${String(studentCount + 1).padStart(4, '0')}`
      
      console.log('Generated student ID:', studentId)
      
      // Generate QR code
      const qrData = `${studentId}:${activeBatch._id}`
      const qrCode = await QRCode.toDataURL(qrData)
      
      // Create user
      const user = new User({
        fullName: metadata.fullName,
        email: data.customer.email,
        phone: metadata.phone,
        password: Math.random().toString(36).slice(-8), // Temporary password
        classType: metadata.classType,
        batchId: activeBatch._id,
        paymentStatus: 'completed',
        studentId,
        qrCode
      })
      
      console.log('Creating user:', user.fullName)
      await user.save()
      
      // Add student to batch
      activeBatch.students.push(user._id)
      await activeBatch.save()
      
      console.log(`New student registered: ${user.fullName} (${studentId})`)
      
      res.json({ success: true, userId: user._id })
    } else {
      console.log('Payment verification failed - status not success:', data.status)
      res.status(400).json({ error: 'Payment verification failed' })
    }
  } catch (error) {
    console.error('Payment verification error:', error.message)
    console.error('Error details:', error.response?.data || error)
    res.status(500).json({ 
      error: 'Payment verification failed',
      details: error.message 
    })
  }
})

module.exports = router
