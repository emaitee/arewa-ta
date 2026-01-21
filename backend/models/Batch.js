const mongoose = require('mongoose')

const batchSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, enum: ['open', 'closed', 'completed'], default: 'open' },
  onlinePrice: { type: Number, required: true },
  physicalPrice: { type: Number, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  
  // Links
  whatsappLink: String,
  telegramLink: String,
  
  // Timetable
  timetable: [{
    day: String,
    time: String,
    subject: String,
    sessionLink: String
  }],
  
  // Students
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, {
  timestamps: true
})

module.exports = mongoose.model('Batch', batchSchema)
