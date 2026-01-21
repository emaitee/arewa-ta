import { useState, useEffect } from 'react'
import axios from 'axios'

const StudentProfile = () => {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/students/profile')
      setProfile(response.data)
    } catch (error) {
      console.error('Failed to fetch profile')
    }
  }

  if (!profile) return <div>Loading...</div>

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <div className="space-y-3">
            <p><strong>Name:</strong> {profile.fullName}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Phone:</strong> {profile.phone}</p>
            <p><strong>Student ID:</strong> {profile.studentId}</p>
            <p><strong>Program Type:</strong> {profile.classType} Trading Course</p>
            <p><strong>Gender:</strong> {profile.gender}</p>
            <p><strong>Date of Birth:</strong> {new Date(profile.dateOfBirth).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">QR Code</h2>
          <div className="text-center">
            {profile.qrCode && (
              <img src={profile.qrCode} alt="Student QR Code" className="mx-auto mb-4" />
            )}
            <p className="text-sm text-gray-600">Show this QR code for attendance</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Address</h2>
          <div className="space-y-2">
            <p>{profile.address}</p>
            <p>{profile.city}, {profile.state}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Guardian Information</h2>
          <div className="space-y-2">
            <p><strong>Name:</strong> {profile.guardianName}</p>
            <p><strong>Relationship:</strong> {profile.guardianRelationship}</p>
            <p><strong>Phone:</strong> {profile.guardianPhone}</p>
            <p><strong>Email:</strong> {profile.guardianEmail}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentProfile
