import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useModal } from '../contexts/ModalContext'
import Logo from '../components/Logo'

const Login = () => {
  const [formData, setFormData] = useState({ identifier: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const { showError } = useModal()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const user = await login(formData.identifier, formData.password)
      
      if (user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/student')
      }
    } catch (error) {
      console.error('Login error:', error)
      showError(
        'Login Failed',
        error.response?.data?.error || 'Invalid email/student ID or password. Please check your credentials and try again.',
        {
          confirmText: 'Try Again'
        }
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 border border-neutral-200">
        <div className="text-center mb-8">
          <Logo size="large" showText={true} linkTo="/" className="justify-center" />
        </div>
        
        <h2 className="text-2xl font-bold text-center mb-6 text-neutral-800">Login</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-neutral-700">Email or Student ID</label>
            <input
              type="text"
              value={formData.identifier}
              onChange={(e) => setFormData(prev => ({ ...prev, identifier: e.target.value }))}
              required
              placeholder="Enter your email or student ID (e.g., ARW0001)"
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
            />
            <p className="text-xs text-neutral-500 mt-1">
              You can use either your email address or student ID to login
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 text-neutral-700">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
              required
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus-arewa"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 btn-arewa-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
