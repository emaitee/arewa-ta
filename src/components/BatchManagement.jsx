import { useState, useEffect } from 'react'
import axios from 'axios'
import { useModal } from '../contexts/ModalContext'

const BatchManagement = () => {
  const [batches, setBatches] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    onlinePrice: '',
    physicalPrice: '',
    startDate: '',
    endDate: ''
  })
  const { showSuccess, showError } = useModal()

  useEffect(() => {
    fetchBatches()
  }, [])

  const fetchBatches = async () => {
    try {
      const response = await axios.get('/api/admin/batches')
      setBatches(response.data)
    } catch (error) {
      console.error('Failed to fetch batches')
      showError(
        'Failed to Load Batches',
        'Could not retrieve batch information. Please refresh the page and try again.',
        {
          confirmText: 'Refresh',
          onConfirm: () => window.location.reload()
        }
      )
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/admin/batches', formData)
      setShowForm(false)
      setFormData({ name: '', onlinePrice: '', physicalPrice: '', startDate: '', endDate: '' })
      fetchBatches()
      
      showSuccess(
        'Batch Created Successfully!',
        `${formData.name} has been created and is now available for student enrollment.`,
        {
          confirmText: 'Great!',
          duration: 4000
        }
      )
    } catch (error) {
      console.error('Failed to create batch:', error)
      showError(
        'Failed to Create Batch',
        error.response?.data?.message || 'Could not create the batch. Please check your information and try again.',
        {
          confirmText: 'Try Again'
        }
      )
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-neutral-800">Batch Management</h1>
        <button
          onClick={() => setShowForm(true)}
          className="btn-arewa-primary"
        >
          Create Batch
        </button>
      </div>

      {showForm && (
        <div className="card-arewa p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-neutral-800">Create New Batch</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Batch Name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              required
              className="px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
            />
            <input
              type="number"
              placeholder="Online Price"
              value={formData.onlinePrice}
              onChange={(e) => setFormData(prev => ({ ...prev, onlinePrice: e.target.value }))}
              required
              className="px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
            />
            <input
              type="number"
              placeholder="Physical Price"
              value={formData.physicalPrice}
              onChange={(e) => setFormData(prev => ({ ...prev, physicalPrice: e.target.value }))}
              required
              className="px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
            />
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
              required
              className="px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
            />
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
              required
              className="px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
            />
            <div className="flex gap-2">
              <button type="submit" className="btn-arewa-primary">
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card-arewa overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-50">
            <tr>
              <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Name</th>
              <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Status</th>
              <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Online Price</th>
              <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Physical Price</th>
              <th className="px-6 py-3 text-left text-neutral-700 font-semibold">Students</th>
            </tr>
          </thead>
          <tbody>
            {batches.map(batch => (
              <tr key={batch._id} className="border-t border-neutral-200">
                <td className="px-6 py-4 text-neutral-800">{batch.name}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-sm font-medium ${
                    batch.status === 'open' ? 'bg-primary-100 text-primary-800' : 'bg-neutral-100 text-neutral-800'
                  }`}>
                    {batch.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-neutral-800">₦{batch.onlinePrice?.toLocaleString()}</td>
                <td className="px-6 py-4 text-neutral-800">₦{batch.physicalPrice?.toLocaleString()}</td>
                <td className="px-6 py-4 text-neutral-800">{batch.students?.length || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default BatchManagement
