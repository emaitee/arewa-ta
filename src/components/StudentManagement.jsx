import { useState, useEffect } from 'react'
import axios from 'axios'
import { useModal } from '../contexts/ModalContext'

const StudentManagement = () => {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBatch, setFilterBatch] = useState('')
  const [filterClassType, setFilterClassType] = useState('')
  const [batches, setBatches] = useState([])
  const { showSuccess, showError } = useModal()

  useEffect(() => {
    fetchStudents()
    fetchBatches()
  }, [])

  const fetchStudents = async () => {
    try {
      const response = await axios.get('/api/admin/students')
      setStudents(response.data)
    } catch (error) {
      console.error('Failed to fetch students')
      showError('Error', 'Failed to load students. Please refresh the page.')
    } finally {
      setLoading(false)
    }
  }

  const fetchBatches = async () => {
    try {
      const response = await axios.get('/api/admin/batches')
      setBatches(response.data)
    } catch (error) {
      console.error('Failed to fetch batches')
    }
  }

  const downloadStudentId = async (studentId) => {
    try {
      const response = await axios.get(`/api/admin/students/${studentId}/id-card`, {
        responseType: 'blob'
      })
      
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `student-id-${studentId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      
      showSuccess('Success', 'Student ID card downloaded successfully!')
    } catch (error) {
      console.error('Failed to download ID card:', error)
      showError('Error', 'Failed to download student ID card. Please try again.')
    }
  }

  const downloadCertificate = async (studentId) => {
    try {
      const response = await axios.get(`/api/admin/students/${studentId}/certificate`, {
        responseType: 'blob'
      })
      
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `certificate-${studentId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      
      showSuccess('Success', 'Certificate downloaded successfully!')
    } catch (error) {
      console.error('Failed to download certificate:', error)
      showError('Error', 'Failed to download certificate. Please try again.')
    }
  }

  const exportAllStudents = async () => {
    try {
      const response = await axios.get('/api/admin/students/export', {
        responseType: 'blob'
      })
      
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `students-export-${new Date().toISOString().split('T')[0]}.xlsx`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      
      showSuccess('Success', 'Student data exported successfully!')
    } catch (error) {
      console.error('Failed to export students:', error)
      showError('Error', 'Failed to export student data. Please try again.')
    }
  }

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBatch = !filterBatch || student.batchId?._id === filterBatch
    const matchesClassType = !filterClassType || student.classType === filterClassType
    
    return matchesSearch && matchesBatch && matchesClassType
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-800">Student Management</h1>
          <p className="text-neutral-600 mt-1">Manage student records, download ID cards and certificates</p>
        </div>
        <button
          onClick={exportAllStudents}
          className="btn-arewa-primary flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Export All</span>
        </button>
      </div>

      {/* Filters */}
      <div className="card-arewa p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Search Students</label>
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus-arewa"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Filter by Batch</label>
            <select
              value={filterBatch}
              onChange={(e) => setFilterBatch(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus-arewa"
            >
              <option value="">All Batches</option>
              {batches.map(batch => (
                <option key={batch._id} value={batch._id}>{batch.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Filter by Class Type</label>
            <select
              value={filterClassType}
              onChange={(e) => setFilterClassType(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus-arewa"
            >
              <option value="">All Types</option>
              <option value="online">Online</option>
              <option value="physical">Physical</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('')
                setFilterBatch('')
                setFilterClassType('')
              }}
              className="w-full px-4 py-2 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="card-arewa overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Student</th>
                <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Contact</th>
                <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Class Type</th>
                <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Batch</th>
                <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Status</th>
                <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(student => (
                <tr key={student._id} className="border-t border-neutral-200 hover:bg-neutral-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-semibold text-sm">
                          {student.fullName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-neutral-800">{student.fullName}</p>
                        <p className="text-sm text-neutral-600">{student.studentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-neutral-800">{student.email}</p>
                      <p className="text-sm text-neutral-600">{student.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm font-medium ${
                      student.classType === 'online' 
                        ? 'bg-primary-100 text-primary-800' 
                        : 'bg-accent-100 text-accent-800'
                    }`}>
                      {student.classType}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-800">
                    {student.batchId?.name || 'Not assigned'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm font-medium ${
                      student.paymentStatus === 'completed' 
                        ? 'bg-primary-100 text-primary-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {student.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => downloadStudentId(student._id)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                        title="Download ID Card"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V4a2 2 0 114 0v2m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-6 0" />
                        </svg>
                      </button>
                      <button
                        onClick={() => downloadCertificate(student._id)}
                        className="p-2 text-accent-600 hover:bg-accent-50 rounded-lg transition-colors"
                        title="Download Certificate"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-12 h-12 text-neutral-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
            <p className="text-neutral-600">No students found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-arewa p-4 text-center">
          <p className="text-2xl font-bold text-primary-600">{filteredStudents.length}</p>
          <p className="text-sm text-neutral-600">Total Students</p>
        </div>
        <div className="card-arewa p-4 text-center">
          <p className="text-2xl font-bold text-primary-600">
            {filteredStudents.filter(s => s.paymentStatus === 'completed').length}
          </p>
          <p className="text-sm text-neutral-600">Paid Students</p>
        </div>
        <div className="card-arewa p-4 text-center">
          <p className="text-2xl font-bold text-accent-600">
            {filteredStudents.filter(s => s.classType === 'online').length}
          </p>
          <p className="text-sm text-neutral-600">Online Students</p>
        </div>
      </div>
    </div>
  )
}

export default StudentManagement
