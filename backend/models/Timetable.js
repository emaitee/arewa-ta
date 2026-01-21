const mongoose = require('mongoose')

const timetableSchema = new mongoose.Schema({
  batchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Batch',
    required: true
  },
  classType: {
    type: String,
    enum: ['online', 'physical'],
    required: true
  },
  schedule: [{
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      required: true
    },
    startTime: {
      type: String,
      required: true
    },
    endTime: {
      type: String,
      required: true
    },
    topic: {
      type: String,
      required: true
    }
  }]
}, {
  timestamps: true
})

// Ensure unique timetable per batch and class type
timetableSchema.index({ batchId: 1, classType: 1 }, { unique: true })

module.exports = mongoose.model('Timetable', timetableSchema)