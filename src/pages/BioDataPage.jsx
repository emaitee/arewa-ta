import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { nigeriaStatesAndLGAs, nigeriaStates } from '../data/nigeriaStatesLGA'
import { useModal } from '../contexts/ModalContext'
import Logo from '../components/Logo'
import PasswordField from '../components/PasswordField'
import PasswordStrengthIndicator from '../components/PasswordStrengthIndicator'

const BioDataPage = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const userId = searchParams.get('userId')
  const { showSuccess, showError } = useModal()
  
  const [formData, setFormData] = useState({
    telegramUsername: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    guardianName: '',
    guardianRelationship: '',
    guardianPhone: '',
    guardianEmail: '',
    password: '',
    confirmPassword: ''
  })

  const [availableLGAs, setAvailableLGAs] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    
    if (name === 'state') {
      // Update available LGAs when state changes
      setAvailableLGAs(nigeriaStatesAndLGAs[value] || [])
      setFormData(prev => ({ ...prev, [name]: value, city: '' })) // Reset city when state changes
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      showError(
        'Password Mismatch',
        'The passwords you entered do not match. Please check and try again.',
        { confirmText: 'Try Again' }
      )
      setIsSubmitting(false)
      return
    }

    // Validate password strength
    if (formData.password.length < 8) {
      showError(
        'Weak Password',
        'Your password must be at least 8 characters long for security.',
        { confirmText: 'Try Again' }
      )
      setIsSubmitting(false)
      return
    }
    
    try {
      const response = await axios.post('/api/students/bio-data', { ...formData, userId })
      
      // Auto-login the user after bio-data completion
      const { token, user } = response.data
      localStorage.setItem('token', token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      
      showSuccess(
        'Welcome to AREWA Trading Academy!',
        'Your account has been created successfully. You can now access your student portal and start your trading journey.',
        {
          onConfirm: () => navigate('/student'),
          confirmText: 'Go to Dashboard',
          duration: 6000
        }
      )
    } catch (error) {
      console.error('Bio-data submission error:', error)
      showError(
        'Submission Failed',
        error.response?.data?.message || 'Failed to save your bio-data. Please check your information and try again.',
        {
          confirmText: 'Try Again'
        }
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="bg-white rounded-lg shadow-lg p-8 border border-neutral-200">
          <div className="text-center mb-8">
            <Logo size="large" showText={true} linkTo="/" className="justify-center" />
          </div>
          
          <h2 className="text-3xl font-bold text-center mb-8 text-neutral-800">Complete Your Bio-Data</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">Telegram Username</label>
                <input
                  type="text"
                  name="telegramUsername"
                  value={formData.telegramUsername}
                  onChange={handleChange}
                  required
                  placeholder="@username"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-neutral-700">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-neutral-700">Residential Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="3"
                placeholder="Enter your full residential address"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">State</label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
                >
                  <option value="">Select State</option>
                  {nigeriaStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">Local Government Area</label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  disabled={!formData.state}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa disabled:bg-neutral-100 disabled:cursor-not-allowed"
                >
                  <option value="">Select LGA</option>
                  {availableLGAs.map(lga => (
                    <option key={lga} value={lga}>{lga}</option>
                  ))}
                </select>
                {!formData.state && (
                  <p className="text-sm text-neutral-500 mt-1">Please select a state first</p>
                )}
              </div>
            </div>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-neutral-800">Account Security</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <PasswordField
                label="Create Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a secure password"
                required
              >
                <PasswordStrengthIndicator 
                  password={formData.password} 
                  showRequirements={true}
                />
              </PasswordField>
              
              <PasswordField
                label="Confirm Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
              >
                {formData.confirmPassword && (
                  <div className="mt-2">
                    {formData.password === formData.confirmPassword ? (
                      <div className="flex items-center space-x-2 text-primary-600 text-sm">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Passwords match</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2 text-accent-600 text-sm">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        <span>Passwords do not match</span>
                      </div>
                    )}
                  </div>
                )}
              </PasswordField>
            </div>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-neutral-800">Parent/Guardian Information</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">Guardian Name</label>
                <input
                  type="text"
                  name="guardianName"
                  value={formData.guardianName}
                  onChange={handleChange}
                  required
                  placeholder="Full name of parent/guardian"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">Relationship</label>
                <select
                  name="guardianRelationship"
                  value={formData.guardianRelationship}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
                >
                  <option value="">Select Relationship</option>
                  <option value="father">Father</option>
                  <option value="mother">Mother</option>
                  <option value="guardian">Guardian</option>
                  <option value="uncle">Uncle</option>
                  <option value="aunt">Aunt</option>
                  <option value="brother">Brother</option>
                  <option value="sister">Sister</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">Guardian Phone</label>
                <input
                  type="tel"
                  name="guardianPhone"
                  value={formData.guardianPhone}
                  onChange={handleChange}
                  required
                  placeholder="+234 xxx xxx xxxx"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">Guardian Email</label>
                <input
                  type="email"
                  name="guardianEmail"
                  value={formData.guardianEmail}
                  onChange={handleChange}
                  required
                  placeholder="guardian@example.com"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 btn-arewa-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit & Access Student Portal'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BioDataPage
