import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import AdminNav from '../components/AdminNav'
import BatchManagement from '../components/BatchManagement'
import StudentManagement from '../components/StudentManagement'
import TimetableManagement from '../components/TimetableManagement'

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-neutral-50">
      <AdminNav />
      <div className="container mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<AdminHome />} />
          <Route path="/batches" element={<BatchManagement />} />
          <Route path="/students" element={<StudentManagement />} />
          <Route path="/timetable" element={<TimetableManagement />} />
        </Routes>
      </div>
    </div>
  )
}

const AdminHome = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeBatches: 0,
    totalRevenue: 0,
    onlineStudents: 0,
    physicalStudents: 0,
    completedPayments: 0
  })
  const [recentStudents, setRecentStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [statsRes, studentsRes] = await Promise.all([
        axios.get('/api/admin/dashboard-stats'),
        axios.get('/api/admin/recent-students')
      ])
      
      setStats(statsRes.data)
      setRecentStudents(studentsRes.data)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-800">Admin Dashboard</h1>
          <p className="text-neutral-600 mt-1">Welcome back! Here's what's happening at AREWA Trading Academy.</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-neutral-500">Last updated</p>
          <p className="text-sm font-medium text-neutral-700">{new Date().toLocaleString()}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card-arewa p-6 border-l-4 border-primary-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-neutral-600">Total Students</h3>
              <p className="text-3xl font-bold text-neutral-800 mt-2">{stats.totalStudents}</p>
            </div>
            <div className="p-3 bg-primary-100 rounded-full">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-primary-600 font-medium">{stats.onlineStudents} Online</span>
            <span className="text-neutral-400 mx-2">•</span>
            <span className="text-accent-600 font-medium">{stats.physicalStudents} Physical</span>
          </div>
        </div>

        <div className="card-arewa p-6 border-l-4 border-accent-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-neutral-600">Active Batches</h3>
              <p className="text-3xl font-bold text-neutral-800 mt-2">{stats.activeBatches}</p>
            </div>
            <div className="p-3 bg-accent-100 rounded-full">
              <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-neutral-600">Currently enrolling</span>
          </div>
        </div>

        <div className="card-arewa p-6 border-l-4 border-primary-600">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-neutral-600">Total Revenue</h3>
              <p className="text-3xl font-bold text-neutral-800 mt-2">₦{stats.totalRevenue.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-primary-100 rounded-full">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-primary-600 font-medium">{stats.completedPayments} payments completed</span>
          </div>
        </div>

        <div className="card-arewa p-6 border-l-4 border-neutral-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-neutral-600">This Month</h3>
              <p className="text-3xl font-bold text-neutral-800 mt-2">{recentStudents.length}</p>
            </div>
            <div className="p-3 bg-neutral-100 rounded-full">
              <svg className="w-6 h-6 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-neutral-600">New enrollments</span>
          </div>
        </div>
      </div>

      {/* Recent Students */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card-arewa p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-neutral-800">Recent Enrollments</h2>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentStudents.slice(0, 5).map(student => (
              <div key={student._id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold text-sm">
                      {student.fullName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-neutral-800">{student.fullName}</p>
                    <p className="text-sm text-neutral-600">{student.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    student.classType === 'online' 
                      ? 'bg-primary-100 text-primary-800' 
                      : 'bg-accent-100 text-accent-800'
                  }`}>
                    {student.classType}
                  </span>
                  <p className="text-xs text-neutral-500 mt-1">
                    {new Date(student.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card-arewa p-6">
          <h2 className="text-xl font-semibold text-neutral-800 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors group">
              <div className="text-primary-600 mb-2">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <p className="text-sm font-medium text-neutral-800">Create Batch</p>
            </button>
            
            <button className="p-4 bg-accent-50 hover:bg-accent-100 rounded-lg transition-colors group">
              <div className="text-accent-600 mb-2">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4m-4 8a4 4 0 11-8 0V7a4 4 0 118 0v4z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-neutral-800">Set Timetable</p>
            </button>
            
            <button className="p-4 bg-neutral-50 hover:bg-neutral-100 rounded-lg transition-colors group">
              <div className="text-neutral-600 mb-2">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-neutral-800">Export Data</p>
            </button>
            
            <button className="p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors group">
              <div className="text-primary-600 mb-2">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-neutral-800">Generate Reports</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
