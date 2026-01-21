const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/auth')
const studentRoutes = require('./routes/students')
const batchRoutes = require('./routes/batches')
const paymentRoutes = require('./routes/payments')
const adminRoutes = require('./routes/admin')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/batches', batchRoutes)
app.use('/api/payment', paymentRoutes)
app.use('/api/admin', adminRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// Pricing endpoint
app.get('/api/pricing', async (req, res) => {
  try {
    const Batch = require('./models/Batch')
    const activeBatch = await Batch.findOne({ status: 'open' })
    
    if (activeBatch) {
      res.json({
        online: activeBatch.onlinePrice,
        physical: activeBatch.physicalPrice
      })
    } else {
      res.json({ online: 55600, physical: 100000 })
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pricing' })
  }
})

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err))

const PORT = process.env.PORT || 5560
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
