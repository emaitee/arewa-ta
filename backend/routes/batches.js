const express = require('express')
const Batch = require('../models/Batch')

const router = express.Router()

// Get active batches
router.get('/active', async (req, res) => {
  try {
    const batches = await Batch.find({ status: 'open' })
    res.json(batches)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch batches' })
  }
})

module.exports = router
