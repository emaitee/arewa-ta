import { useState, useEffect } from 'react'
import axios from 'axios'
import { useModal } from '../contexts/ModalContext'

const TimetableManagement = () => {
  const [timetables, setTimetables] = useState([])
  const [batches, setBatches] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingTimetable, setEditingTimetable] = useState(null)
  const [formData, setFormData] = useState({
    batchId: '',
    classType: 'online',
    schedule: [
      { day: 'Monday', startTime: '', endTime: '', topic: '' },
      { day: 'Tuesday', startTime: '', endTime: '', topic: '' },
      { day: 'Wednesday', startTime: '', endTime: '', topic: '' },
      { day: 'Thursday', startTime: '', endTime: '', topic: '' },
      { day: 'Friday', startTime: '', endTime: '', topic: '' }
    ]
  })
  const { showSuccess, showError } = useModal()

  useEffect(() => {
    fetchTimetables()
    fetchBatches()
  }, [])

  const fetchTimetables = async () => {
    try {
      const response = await axios.get('/api/admin/timetables')
      setTimetables(response.data)
    } catch (error) {
      console.error('Failed to fetch timetables:', error)
      showError('Error', 'Failed to load timetables. Please refresh the page.')
    }
  }

  const fetchBatches = async () => {
    try {
      const response = await axios.get('/api/admin/batches')
      setBatches(response.data.filter(batch => batch.status === 'open'))
    } catch (error) {
      console.error('Failed to fetch batches:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate that at least one day has schedule
    const hasSchedule = formData.schedule.some(day => 
      day.startTime && day.endTime && day.topic
    )
    
    if (!hasSchedule) {
      showError('Validation Error', 'Please add at least one scheduled class.')
      return
    }

    try {
      if (editingTimetable) {
        await axios.put(`/api/admin/timetables/${editingTimetable._id}`, formData)
        showSuccess('Success', 'Timetable updated successfully!')
      } else {
        await axios.post('/api/admin/timetables', formData)
        showSuccess('Success', 'Timetable created successfully!')
      }
      
      setShowForm(false)
      setEditingTimetable(null)
      resetForm()
      fetchTimetables()
    } catch (error) {
      console.error('Failed to save timetable:', error)
      showError('Error', error.response?.data?.message || 'Failed to save timetable. Please try again.')
    }
  }

  const handleEdit = (timetable) => {
    setEditingTimetable(timetable)
    setFormData({
      batchId: timetable.batchId._id,
      classType: timetable.classType,
      schedule: timetable.schedule
    })
    setShowForm(true)
  }

  const handleDelete = async (timetableId) => {
    if (!window.confirm('Are you sure you want to delete this timetable?')) return
    
    try {
      await axios.delete(`/api/admin/timetables/${timetableId}`)
      showSuccess('Success', 'Timetable deleted successfully!')
      fetchTimetables()
    } catch (error) {
      console.error('Failed to delete timetable:', error)
      showError('Error', 'Failed to delete timetable. Please try again.')
    }
  }

  const resetForm = () => {
    setFormData({
      batchId: '',
      classType: 'online',
      schedule: [
        { day: 'Monday', startTime: '', endTime: '', topic: '' },
        { day: 'Tuesday', startTime: '', endTime: '', topic: '' },
        { day: 'Wednesday', startTime: '', endTime: '', topic: '' },
        { day: 'Thursday', startTime: '', endTime: '', topic: '' },
        { day: 'Friday', startTime: '', endTime: '', topic: '' }
      ]
    })
  }

  const updateScheduleDay = (dayIndex, field, value) => {
    const newSchedule = [...formData.schedule]
    newSchedule[dayIndex][field] = value
    setFormData(prev => ({ ...prev, schedule: newSchedule }))
  }

  const addScheduleDay = () => {
    const days = ['Saturday', 'Sunday']
    const availableDays = days.filter(day => 
      !formData.schedule.some(s => s.day === day)
    )
    
    if (availableDays.length > 0) {
      setFormData(prev => ({
        ...prev,
        schedule: [...prev.schedule, { day: availableDays[0], startTime: '', endTime: '', topic: '' }]
      }))
    }
  }

  const removeScheduleDay = (dayIndex) => {
    setFormData(prev => ({
      ...prev,
      schedule: prev.schedule.filter((_, index) => index !== dayIndex)
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-800">Timetable Management</h1>
          <p className="text-neutral-600 mt-1">Create and manage separate timetables for online and physical classes</p>
        </div>
        <button
          onClick={() => {
            setShowForm(true)
            setEditingTimetable(null)
            resetForm()
          }}
          className="btn-arewa-primary flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Create Timetable</span>
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card-arewa p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-neutral-800">
              {editingTimetable ? 'Edit Timetable' : 'Create New Timetable'}
            </h2>
            <button
              onClick={() => {
                setShowForm(false)
                setEditingTimetable(null)
                resetForm()
              }}
              className="text-neutral-500 hover:text-neutral-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Batch</label>
                <select
                  value={formData.batchId}
                  onChange={(e) => setFormData(prev => ({ ...prev, batchId: e.target.value }))}
                  required
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus-arewa"
                >
                  <option value="">Select Batch</option>
                  {batches.map(batch => (
                    <option key={batch._id} value={batch._id}>{batch.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Class Type</label>
                <select
                  value={formData.classType}
                  onChange={(e) => setFormData(prev => ({ ...prev, classType: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus-arewa"
                >
                  <option value="online">Online Classes</option>
                  <option value="physical">Physical Classes</option>
                </select>
              </div>
            </div>

            {/* Schedule */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-medium text-neutral-700">Weekly Schedule</label>
                {formData.schedule.length < 7 && (
                  <button
                    type="button"
                    onClick={addScheduleDay}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    + Add Day
                  </button>
                )}
              </div>
              
              <div className="space-y-4">
                {formData.schedule.map((day, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 bg-neutral-50 rounded-lg">
                    <div>
                      <label className="block text-xs font-medium text-neutral-600 mb-1">Day</label>
                      <select
                        value={day.day}
                        onChange={(e) => updateScheduleDay(index, 'day', e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-neutral-300 rounded focus-arewa"
                      >
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600 mb-1">Start Time</label>
                      <input
                        type="time"
                        value={day.startTime}
                        onChange={(e) => updateScheduleDay(index, 'startTime', e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-neutral-300 rounded focus-arewa"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600 mb-1">End Time</label>
                      <input
                        type="time"
                        value={day.endTime}
                        onChange={(e) => updateScheduleDay(index, 'endTime', e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-neutral-300 rounded focus-arewa"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-600 mb-1">Topic/Subject</label>
                      <input
                        type="text"
                        value={day.topic}
                        onChange={(e) => updateScheduleDay(index, 'topic', e.target.value)}
                        placeholder="e.g., Forex Basics"
                        className="w-full px-2 py-1 text-sm border border-neutral-300 rounded focus-arewa"
                      />
                    </div>
                    <div className="flex items-end">
                      {formData.schedule.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeScheduleDay(index)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button type="submit" className="btn-arewa-primary">
                {editingTimetable ? 'Update Timetable' : 'Create Timetable'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingTimetable(null)
                  resetForm()
                }}
                className="px-4 py-2 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Timetables List */}
      <div className="grid gap-6">
        {timetables.map(timetable => (
          <div key={timetable._id} className="card-arewa p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-neutral-800">
                  {timetable.batchId?.name} - {timetable.classType} Classes
                </h3>
                <p className="text-sm text-neutral-600">
                  Created {new Date(timetable.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleEdit(timetable)}
                  className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="Edit Timetable"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={() => handleDelete(timetable._id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete Timetable"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-200">
                    <th className="text-left py-2 text-sm font-medium text-neutral-700">Day</th>
                    <th className="text-left py-2 text-sm font-medium text-neutral-700">Time</th>
                    <th className="text-left py-2 text-sm font-medium text-neutral-700">Topic</th>
                  </tr>
                </thead>
                <tbody>
                  {timetable.schedule
                    .filter(day => day.startTime && day.endTime && day.topic)
                    .map((day, index) => (
                    <tr key={index} className="border-b border-neutral-100">
                      <td className="py-2 text-sm text-neutral-800">{day.day}</td>
                      <td className="py-2 text-sm text-neutral-800">
                        {day.startTime} - {day.endTime}
                      </td>
                      <td className="py-2 text-sm text-neutral-800">{day.topic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {timetables.length === 0 && (
        <div className="text-center py-12">
          <svg className="w-12 h-12 text-neutral-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4m-4 8a4 4 0 11-8 0V7a4 4 0 118 0v4z" />
          </svg>
          <p className="text-neutral-600">No timetables created yet</p>
          <p className="text-sm text-neutral-500 mt-1">Create your first timetable to get started</p>
        </div>
      )}
    </div>
  )
}

export default TimetableManagement