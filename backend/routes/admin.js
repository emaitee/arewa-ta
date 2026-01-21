const express = require('express')
const Batch = require('../models/Batch')
const User = require('../models/User')
const Attendance = require('../models/Attendance')
const Timetable = require('../models/Timetable')
const { adminAuth } = require('../middleware/auth')
const PDFDocument = require('pdfkit')
const QRCode = require('qrcode')
const ExcelJS = require('exceljs')

const router = express.Router()

// Dashboard stats
router.get('/dashboard-stats', adminAuth, async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' })
    const activeBatches = await Batch.countDocuments({ status: 'open' })
    const onlineStudents = await User.countDocuments({ role: 'student', classType: 'online' })
    const physicalStudents = await User.countDocuments({ role: 'student', classType: 'physical' })
    const completedPayments = await User.countDocuments({ role: 'student', paymentStatus: 'completed' })
    
    // Calculate total revenue
    const paidStudents = await User.find({ role: 'student', paymentStatus: 'completed' }).populate('batchId')
    const totalRevenue = paidStudents.reduce((sum, student) => {
      if (student.batchId) {
        const price = student.classType === 'online' ? student.batchId.onlinePrice : student.batchId.physicalPrice
        return sum + (price || 0)
      }
      return sum
    }, 0)

    res.json({
      totalStudents,
      activeBatches,
      totalRevenue,
      onlineStudents,
      physicalStudents,
      completedPayments
    })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    res.status(500).json({ error: 'Failed to fetch dashboard stats' })
  }
})

// Recent students
router.get('/recent-students', adminAuth, async (req, res) => {
  try {
    const recentStudents = await User.find({ role: 'student' })
      .sort({ createdAt: -1 })
      .limit(10)
      .select('fullName email classType createdAt')
    
    res.json(recentStudents)
  } catch (error) {
    console.error('Recent students error:', error)
    res.status(500).json({ error: 'Failed to fetch recent students' })
  }
})

// Get all batches
router.get('/batches', adminAuth, async (req, res) => {
  try {
    const batches = await Batch.find().populate('students', 'fullName email')
    res.json(batches)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch batches' })
  }
})

// Create batch
router.post('/batches', adminAuth, async (req, res) => {
  try {
    const batch = new Batch(req.body)
    await batch.save()
    res.json(batch)
  } catch (error) {
    res.status(500).json({ error: 'Failed to create batch' })
  }
})

// Get all students
router.get('/students', adminAuth, async (req, res) => {
  try {
    const students = await User.find({ role: 'student' })
      .populate('batchId', 'name')
      .select('-password')
      .sort({ createdAt: -1 })
    res.json(students)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch students' })
  }
})

// Export students to Excel
router.get('/students/export', adminAuth, async (req, res) => {
  try {
    const students = await User.find({ role: 'student' })
      .populate('batchId', 'name')
      .select('-password')
      .sort({ createdAt: -1 })

    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet('Students')

    // Add headers
    worksheet.columns = [
      { header: 'Student ID', key: 'studentId', width: 15 },
      { header: 'Full Name', key: 'fullName', width: 25 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Class Type', key: 'classType', width: 12 },
      { header: 'Batch', key: 'batch', width: 20 },
      { header: 'Payment Status', key: 'paymentStatus', width: 15 },
      { header: 'Bio Data Completed', key: 'bioDataCompleted', width: 18 },
      { header: 'Date of Birth', key: 'dateOfBirth', width: 15 },
      { header: 'Gender', key: 'gender', width: 10 },
      { header: 'State', key: 'state', width: 15 },
      { header: 'City', key: 'city', width: 15 },
      { header: 'Guardian Name', key: 'guardianName', width: 25 },
      { header: 'Guardian Phone', key: 'guardianPhone', width: 15 },
      { header: 'Enrollment Date', key: 'createdAt', width: 18 }
    ]

    // Add data
    students.forEach(student => {
      worksheet.addRow({
        studentId: student.studentId,
        fullName: student.fullName,
        email: student.email,
        phone: student.phone,
        classType: student.classType,
        batch: student.batchId?.name || 'Not assigned',
        paymentStatus: student.paymentStatus,
        bioDataCompleted: student.bioDataCompleted ? 'Yes' : 'No',
        dateOfBirth: student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString() : '',
        gender: student.gender || '',
        state: student.state || '',
        city: student.city || '',
        guardianName: student.guardianName || '',
        guardianPhone: student.guardianPhone || '',
        createdAt: new Date(student.createdAt).toLocaleDateString()
      })
    })

    // Style the header row
    worksheet.getRow(1).font = { bold: true }
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE6F3FF' }
    }

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    res.setHeader('Content-Disposition', `attachment; filename=students-export-${new Date().toISOString().split('T')[0]}.xlsx`)

    await workbook.xlsx.write(res)
    res.end()
  } catch (error) {
    console.error('Export error:', error)
    res.status(500).json({ error: 'Failed to export students' })
  }
})

// Generate student ID card
router.get('/students/:id/id-card', adminAuth, async (req, res) => {
  try {
    const student = await User.findById(req.params.id).populate('batchId')
    if (!student) {
      return res.status(404).json({ error: 'Student not found' })
    }

    const doc = new PDFDocument({ size: [350, 220], margin: 20 })
    
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', `attachment; filename=student-id-${student.studentId}.pdf`)
    doc.pipe(res)

    // Header
    doc.fontSize(16).font('Helvetica-Bold').text('AREWA TRADING ACADEMY', 20, 20, { align: 'center' })
    doc.fontSize(12).font('Helvetica').text('Student ID Card', 20, 40, { align: 'center' })
    
    // Border
    doc.rect(10, 10, 330, 200).stroke()
    
    // Student info
    doc.fontSize(14).font('Helvetica-Bold').text(student.fullName, 20, 70)
    doc.fontSize(10).font('Helvetica')
      .text(`ID: ${student.studentId}`, 20, 90)
      .text(`Email: ${student.email}`, 20, 105)
      .text(`Phone: ${student.phone}`, 20, 120)
      .text(`Class: ${student.classType?.toUpperCase()}`, 20, 135)
      .text(`Batch: ${student.batchId?.name || 'Not assigned'}`, 20, 150)
    
    // QR Code
    if (student.qrCode) {
      const qrBuffer = await QRCode.toBuffer(student.qrCode, { width: 80 })
      doc.image(qrBuffer, 250, 70, { width: 80 })
    }
    
    // Footer
    doc.fontSize(8).text('Valid for current academic session', 20, 180, { align: 'center' })
    doc.text(`Issued: ${new Date().toLocaleDateString()}`, 20, 195, { align: 'center' })

    doc.end()
  } catch (error) {
    console.error('ID card generation error:', error)
    res.status(500).json({ error: 'Failed to generate ID card' })
  }
})

// Generate certificate
router.get('/students/:id/certificate', adminAuth, async (req, res) => {
  try {
    const student = await User.findById(req.params.id).populate('batchId')
    if (!student) {
      return res.status(404).json({ error: 'Student not found' })
    }

    const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 50 })
    
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', `attachment; filename=certificate-${student.studentId}.pdf`)
    doc.pipe(res)

    // Certificate border
    doc.rect(30, 30, doc.page.width - 60, doc.page.height - 60).stroke()
    doc.rect(40, 40, doc.page.width - 80, doc.page.height - 80).stroke()

    // Header
    doc.fontSize(28).font('Helvetica-Bold')
      .text('CERTIFICATE OF COMPLETION', 0, 100, { align: 'center' })
    
    doc.fontSize(16).font('Helvetica')
      .text('This is to certify that', 0, 160, { align: 'center' })
    
    // Student name
    doc.fontSize(32).font('Helvetica-Bold')
      .text(student.fullName, 0, 200, { align: 'center' })
    
    // Course details
    doc.fontSize(16).font('Helvetica')
      .text('has successfully completed the', 0, 260, { align: 'center' })
    
    doc.fontSize(24).font('Helvetica-Bold')
      .text('FOREX TRADING COURSE', 0, 300, { align: 'center' })
    
    doc.fontSize(16).font('Helvetica')
      .text(`Batch: ${student.batchId?.name || 'N/A'}`, 0, 350, { align: 'center' })
      .text(`Class Type: ${student.classType?.toUpperCase()}`, 0, 375, { align: 'center' })
    
    // Date and signatures
    doc.fontSize(14)
      .text(`Date: ${new Date().toLocaleDateString()}`, 100, 450)
      .text('Director', 600, 450, { align: 'center' })
    
    doc.fontSize(12)
      .text(`Certificate ID: ${student.studentId}-CERT-${Date.now()}`, 0, 500, { align: 'center' })

    doc.end()
  } catch (error) {
    console.error('Certificate generation error:', error)
    res.status(500).json({ error: 'Failed to generate certificate' })
  }
})

// Timetable routes
router.get('/timetables', adminAuth, async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .populate('batchId', 'name')
      .sort({ createdAt: -1 })
    res.json(timetables)
  } catch (error) {
    console.error('Timetables fetch error:', error)
    res.status(500).json({ error: 'Failed to fetch timetables' })
  }
})

router.post('/timetables', adminAuth, async (req, res) => {
  try {
    const timetable = new Timetable(req.body)
    await timetable.save()
    await timetable.populate('batchId', 'name')
    res.json(timetable)
  } catch (error) {
    console.error('Timetable creation error:', error)
    if (error.code === 11000) {
      res.status(400).json({ error: 'A timetable already exists for this batch and class type' })
    } else {
      res.status(500).json({ error: 'Failed to create timetable' })
    }
  }
})

router.put('/timetables/:id', adminAuth, async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('batchId', 'name')
    
    if (!timetable) {
      return res.status(404).json({ error: 'Timetable not found' })
    }
    
    res.json(timetable)
  } catch (error) {
    console.error('Timetable update error:', error)
    res.status(500).json({ error: 'Failed to update timetable' })
  }
})

router.delete('/timetables/:id', adminAuth, async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndDelete(req.params.id)
    if (!timetable) {
      return res.status(404).json({ error: 'Timetable not found' })
    }
    res.json({ success: true })
  } catch (error) {
    console.error('Timetable deletion error:', error)
    res.status(500).json({ error: 'Failed to delete timetable' })
  }
})

// Record attendance
router.post('/attendance', adminAuth, async (req, res) => {
  try {
    const { studentId, batchId, session } = req.body
    
    const attendance = new Attendance({
      studentId,
      batchId,
      date: new Date(),
      session
    })
    
    await attendance.save()
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: 'Failed to record attendance' })
  }
})

module.exports = router
