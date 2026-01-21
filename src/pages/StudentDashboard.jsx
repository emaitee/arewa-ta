import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../contexts/AuthContext'
import { useModal } from '../contexts/ModalContext'
import StudentProfile from '../components/StudentProfile'
import StudentNav from '../components/StudentNav'

const StudentDashboard = () => {
  return (
    <div className="min-h-screen bg-neutral-50">
      <StudentNav />
      <div className="container mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<StudentHome />} />
          <Route path="/profile" element={<StudentProfile />} />
          <Route path="/timetable" element={<StudentTimetable />} />
        </Routes>
      </div>
    </div>
  )
}

const StudentHome = () => {
  const { user } = useAuth()
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-neutral-800">Welcome, {user?.fullName}</h1>
        <p className="text-neutral-600 mt-1">Ready to master the art of trading? Let's get started!</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card-arewa p-6 border-l-4 border-primary-500">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-800">Program Info</h2>
            <div className="p-2 bg-primary-100 rounded-full">
              <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <p><span className="text-neutral-600">Batch:</span> <span className="font-medium text-neutral-800">{user?.batch?.name || 'Not assigned'}</span></p>
            <p><span className="text-neutral-600">Class Type:</span> <span className="font-medium text-neutral-800">{user?.classType}</span></p>
            <p><span className="text-neutral-600">Student ID:</span> <span className="font-medium text-primary-600">{user?.studentId}</span></p>
            <p><span className="text-neutral-600">Status:</span> <span className="font-medium text-primary-600">{user?.batch?.status || 'Active'}</span></p>
          </div>
        </div>
        
        <div className="card-arewa p-6 border-l-4 border-accent-500">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-800">Quick Actions</h2>
            <div className="p-2 bg-accent-100 rounded-full">
              <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <div className="space-y-2">
            <button className="w-full text-left p-2 hover:bg-accent-50 hover:text-accent-700 rounded transition-colors text-sm text-neutral-600">
              📅 View Class Schedule
            </button>
            <button className="w-full text-left p-2 hover:bg-accent-50 hover:text-accent-700 rounded transition-colors text-sm text-neutral-600">
              🆔 Download Student ID
            </button>
            <button className="w-full text-left p-2 hover:bg-accent-50 hover:text-accent-700 rounded transition-colors text-sm text-neutral-600">
              📊 View Attendance
            </button>
            <button className="w-full text-left p-2 hover:bg-accent-50 hover:text-accent-700 rounded transition-colors text-sm text-neutral-600">
              📚 Trading Resources
            </button>
          </div>
        </div>

        <div className="card-arewa p-6 border-l-4 border-neutral-500">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-800">Progress</h2>
            <div className="p-2 bg-neutral-100 rounded-full">
              <svg className="w-5 h-5 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-neutral-600">Course Progress</span>
                <span className="font-medium text-neutral-800">25%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div className="bg-primary-600 h-2 rounded-full" style={{ width: '25%' }}></div>
              </div>
            </div>
            <div className="text-xs text-neutral-500">
              Keep up the great work! 📈
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Classes */}
      <div className="card-arewa p-6">
        <h2 className="text-xl font-semibold text-neutral-800 mb-4">Today's Schedule</h2>
        <div className="text-center py-8 text-neutral-500">
          <svg className="w-12 h-12 mx-auto mb-3 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4m-4 8a4 4 0 11-8 0V7a4 4 0 118 0v4z" />
          </svg>
          <p>No classes scheduled for today</p>
          <p className="text-sm mt-1">Check your full timetable for upcoming sessions</p>
        </div>
      </div>
    </div>
  )
}

const StudentTimetable = () => {
  const [timetable, setTimetable] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const { showError } = useModal()

  useEffect(() => {
    fetchTimetable()
  }, [])

  const fetchTimetable = async () => {
    try {
      const response = await axios.get('/api/students/timetable')
      setTimetable(response.data)
    } catch (error) {
      console.error('Failed to fetch timetable:', error)
      if (error.response?.status === 404) {
        // Timetable not found is not an error to show to user
        setTimetable(null)
      } else {
        showError('Error', 'Failed to load your class timetable. Please try again later.')
      }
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
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral-800">Class Timetable</h1>
        <p className="text-neutral-600 mt-1">Your {user?.classType} class schedule</p>
      </div>

      {timetable ? (
        <div className="card-arewa p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-neutral-800">
                {timetable.batchId?.name} - {timetable.classType} Classes
              </h2>
              <p className="text-sm text-neutral-600">Weekly Schedule</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              timetable.classType === 'online' 
                ? 'bg-primary-100 text-primary-800' 
                : 'bg-accent-100 text-accent-800'
            }`}>
              {timetable.classType} Classes
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-neutral-200">
                  <th className="text-left py-3 text-neutral-700 font-semibold">Day</th>
                  <th className="text-left py-3 text-neutral-700 font-semibold">Time</th>
                  <th className="text-left py-3 text-neutral-700 font-semibold">Topic/Subject</th>
                </tr>
              </thead>
              <tbody>
                {timetable.schedule
                  .filter(day => day.startTime && day.endTime && day.topic)
                  .map((day, index) => (
                  <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50">
                    <td className="py-4 text-neutral-800 font-medium">{day.day}</td>
                    <td className="py-4 text-neutral-800">
                      <span className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-sm">
                        {day.startTime} - {day.endTime}
                      </span>
                    </td>
                    <td className="py-4 text-neutral-800">{day.topic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {timetable.schedule.filter(day => day.startTime && day.endTime && day.topic).length === 0 && (
            <div className="text-center py-8 text-neutral-500">
              <p>No scheduled classes found</p>
            </div>
          )}
        </div>
      ) : (
        <div className="card-arewa p-12 text-center">
          <svg className="w-16 h-16 text-neutral-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4m-4 8a4 4 0 11-8 0V7a4 4 0 118 0v4z" />
          </svg>
          <h3 className="text-lg font-medium text-neutral-800 mb-2">No Timetable Available</h3>
          <p className="text-neutral-600 mb-4">
            Your class timetable hasn't been created yet. Please contact the admin or check back later.
          </p>
          <p className="text-sm text-neutral-500">
            Class Type: <span className="font-medium">{user?.classType}</span> • 
            Batch: <span className="font-medium">{user?.batch?.name || 'Not assigned'}</span>
          </p>
        </div>
      )}
    </div>
  )
}

export default StudentDashboard
