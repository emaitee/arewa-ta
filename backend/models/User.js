const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  classType: { type: String, enum: ['online', 'physical'] },
  batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
  paymentStatus: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  bioDataCompleted: { type: Boolean, default: false },
  
  // Bio Data Fields
  telegramUsername: String,
  dateOfBirth: Date,
  gender: { type: String, enum: ['male', 'female'] },
  address: String,
  city: String,
  state: String,
  
  // Parent/Guardian Info
  guardianName: String,
  guardianRelationship: String,
  guardianPhone: String,
  guardianEmail: String,
  
  // QR Code
  qrCode: String,
  studentId: String
}, {
  timestamps: true
})

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

userSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password)
}

module.exports = mongoose.model('User', userSchema)
