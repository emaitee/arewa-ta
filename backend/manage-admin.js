const mongoose = require('mongoose')
const User = require('./models/User')
require('dotenv').config()

async function manageAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')
    
    // List all users
    const users = await User.find({}).select('fullName email role studentId createdAt')
    console.log('\n📋 ALL USERS IN DATABASE:')
    console.log('==========================================')
    users.forEach((user, index) => {
      console.log(`${index + 1}. ${user.fullName}`)
      console.log(`   Email: ${user.email}`)
      console.log(`   Role: ${user.role}`)
      console.log(`   Student ID: ${user.studentId || 'N/A'}`)
      console.log(`   Created: ${user.createdAt}`)
      console.log('   ---')
    })
    
    // Check for dedicated admin
    const dedicatedAdmin = await User.findOne({ 
      email: 'admin@arewatrading.com',
      role: 'admin' 
    })
    
    if (dedicatedAdmin) {
      console.log('\n✅ Dedicated admin user exists:')
      console.log('Email: admin@arewatrading.com')
      console.log('Password: ArewaAdmin2026!')
      await mongoose.disconnect()
      return
    }
    
    // Create dedicated admin
    const adminData = {
      fullName: 'AREWA Administrator',
      email: 'admin@arewatrading.com',
      phone: '+234-800-AREWA-1',
      password: 'ArewaAdmin2026!',
      role: 'admin',
      bioDataCompleted: true,
      paymentStatus: 'completed'
    }
    
    const admin = new User(adminData)
    await admin.save()
    
    console.log('\n✅ NEW ADMIN USER CREATED!')
    console.log('\n🔐 ADMIN CREDENTIALS:')
    console.log('==========================================')
    console.log('Email: admin@arewatrading.com')
    console.log('Password: ArewaAdmin2026!')
    console.log('Full Name: AREWA Administrator')
    console.log('Role: admin')
    console.log('==========================================')
    console.log('\n📝 LOGIN INSTRUCTIONS:')
    console.log('1. Go to http://localhost:3000/login')
    console.log('2. Enter email: admin@arewatrading.com')
    console.log('3. Enter password: ArewaAdmin2026!')
    console.log('4. You will be redirected to /admin dashboard')
    console.log('\n⚠️  SECURITY NOTE:')
    console.log('Please change this password after first login!')
    
    await mongoose.disconnect()
    console.log('\n✅ Database connection closed')
    
  } catch (error) {
    console.error('❌ Error:', error.message)
    if (error.code === 11000) {
      console.log('\n✅ Admin already exists with email: admin@arewatrading.com')
      console.log('Credentials: admin@arewatrading.com / ArewaAdmin2026!')
    }
    process.exit(1)
  }
}

manageAdmin()