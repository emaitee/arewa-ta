const mongoose = require('mongoose')

const attendanceSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
  date: { type: Date, required: true },
  session: String,
  present: { type: Boolean, default: true }
}, {
  timestamps: true
})

module.exports = mongoose.model('Attendance', attendanceSchema)
