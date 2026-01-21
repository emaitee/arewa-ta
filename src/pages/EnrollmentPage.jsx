import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Monitor, Building2, ArrowLeft, CreditCard, User, Mail, Phone, BookOpen } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useModal } from '../contexts/ModalContext'
import Logo from '../components/Logo'

const EnrollmentPage = () => {
  const [step, setStep] = useState(1)
  const [classType, setClassType] = useState('')
  const [pricing, setPricing] = useState({ online: 55600, physical: 100000 })
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    classType: ''
  })
  const navigate = useNavigate()
  const { showError, showSuccess } = useModal()

  useEffect(() => {
    fetchPricing()
  }, [])

  const fetchPricing = async () => {
    try {
      const response = await axios.get('/api/pricing')
      setPricing(response.data)
    } catch (error) {
      console.error('Failed to fetch pricing')
    }
  }

  const handleClassSelection = (type) => {
    setClassType(type)
    setFormData(prev => ({ ...prev, classType: type }))
    setStep(2)
  }

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleTestPayment = async () => {
    try {
      const response = await axios.post('/api/payment/test-success', formData)
      if (response.data.success) {
        showSuccess(
          'Test Payment Successful!',
          'Your test enrollment has been processed. You will now be redirected to complete your bio-data.',
          {
            onConfirm: () => navigate(`/payment-success?reference=test_${Date.now()}`),
            confirmText: 'Continue',
            duration: 3000
          }
        )
      }
    } catch (error) {
      console.error('Test payment error:', error)
      showError(
        'Test Payment Failed',
        error.response?.data?.details || 'Test payment could not be processed. Please try again.',
        {
          confirmText: 'Try Again'
        }
      )
    }
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    
    try {
      const amount = classType === 'online' ? pricing.online : pricing.physical
      
      console.log('Initializing payment:', { ...formData, amount })
      
      const response = await axios.post('/api/payment/initialize', {
        ...formData,
        amount
      })
      
      console.log('Payment initialization response:', response.data)
      
      // Redirect to Paystack
      if (response.data.authorization_url) {
        window.location.href = response.data.authorization_url
      } else {
        showError(
          'Payment Initialization Failed',
          'Could not initialize payment. No authorization URL received from payment provider.',
          {
            confirmText: 'Try Again'
          }
        )
      }
    } catch (error) {
      console.error('Payment initialization error:', error)
      showError(
        'Payment Failed',
        error.response?.data?.message || 'Payment initialization failed. Please check your information and try again.',
        {
          confirmText: 'Try Again'
        }
      )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Logo size="medium" showText={true} linkTo="/" />
            <div className="flex items-center space-x-2 text-sm text-neutral-600">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary-600 text-white' : 'bg-neutral-200'}`}>1</span>
              <span className="w-8 h-0.5 bg-neutral-300"></span>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary-600 text-white' : 'bg-neutral-200'}`}>2</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {step === 1 && (
            <div className="p-8 md:p-12">
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="w-20 h-20 bg-arewa-gradient rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <BookOpen className="text-white" size={32} />
                </motion.div>
                <h2 className="text-4xl font-bold text-neutral-800 mb-4">Choose Your Trading Program</h2>
                <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
                  Select the learning format that best fits your schedule and learning style
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleClassSelection('online')}
                  className="relative border-2 border-neutral-200 rounded-2xl p-8 cursor-pointer hover:border-primary-500 hover:shadow-lg transition-all duration-300 group bg-gradient-to-br from-primary-50 to-primary-100"
                >
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <Monitor className="text-white" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-800 mb-3">Online Trading Course</h3>
                    <p className="text-neutral-600 mb-6 leading-relaxed">
                      Learn crypto trading from anywhere with live interactive sessions, recorded materials, and 24/7 support
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center justify-center text-sm text-neutral-600">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                        Live Trading Sessions
                      </div>
                      <div className="flex items-center justify-center text-sm text-neutral-600">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                        Recorded Materials
                      </div>
                      <div className="flex items-center justify-center text-sm text-neutral-600">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                        Community Access
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-primary-600 mb-2">
                      ₦{pricing.online.toLocaleString()}
                    </div>
                    <div className="text-sm text-neutral-500">One-time payment</div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleClassSelection('physical')}
                  className="relative border-2 border-neutral-200 rounded-2xl p-8 cursor-pointer hover:border-accent-500 hover:shadow-lg transition-all duration-300 group bg-gradient-to-br from-accent-50 to-accent-100"
                >
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-6 h-6 bg-accent-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <Building2 className="text-white" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-800 mb-3">Physical Trading Course</h3>
                    <p className="text-neutral-600 mb-6 leading-relaxed">
                      In-person intensive training at our modern facility with hands-on practice and direct mentorship
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center justify-center text-sm text-neutral-600">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                        Face-to-face Training
                      </div>
                      <div className="flex items-center justify-center text-sm text-neutral-600">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                        Direct Mentorship
                      </div>
                      <div className="flex items-center justify-center text-sm text-neutral-600">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                        Networking Opportunities
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-accent-600 mb-2">
                      ₦{pricing.physical.toLocaleString()}
                    </div>
                    <div className="text-sm text-neutral-500">One-time payment</div>
                  </div>
                </motion.div>
              </div>

              <div className="text-center mt-12">
                <p className="text-neutral-500 text-sm">
                  Both programs include lifetime access to our trading community and resources
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-8 md:p-12">
              <div className="flex items-center mb-8">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center text-neutral-600 hover:text-neutral-800 transition-colors"
                >
                  <ArrowLeft size={20} className="mr-2" />
                  Back to program selection
                </button>
              </div>

              <div className="text-center mb-10">
                <h2 className="text-4xl font-bold text-neutral-800 mb-4">Complete Your Registration</h2>
                <p className="text-neutral-600 text-lg">
                  Just a few details to get you started on your trading journey
                </p>
              </div>
              
              <div className="max-w-2xl mx-auto">
                <form onSubmit={handlePayment} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-neutral-700 mb-3">
                        <User size={16} className="mr-2 text-primary-600" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus-arewa transition-all"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-neutral-700 mb-3">
                        <Mail size={16} className="mr-2 text-primary-600" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus-arewa transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-neutral-700 mb-3">
                        <Phone size={16} className="mr-2 text-primary-600" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus-arewa transition-all"
                        placeholder="+234 xxx xxx xxxx"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-neutral-700 mb-3">
                        <BookOpen size={16} className="mr-2 text-primary-600" />
                        Selected Program
                      </label>
                      <input
                        type="text"
                        value={`${classType.charAt(0).toUpperCase() + classType.slice(1)} Trading Course`}
                        readOnly
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl bg-neutral-50 text-neutral-600"
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-primary-50 to-accent-50 p-6 rounded-2xl border border-primary-100">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-semibold text-neutral-700">Program Fee:</span>
                      <span className="text-3xl font-bold text-primary-600">
                        ₦{(classType === 'online' ? pricing.online : pricing.physical).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-sm text-neutral-600 space-y-1">
                      <p>✓ Lifetime access to trading materials</p>
                      <p>✓ Community membership</p>
                      <p>✓ Certificate upon completion</p>
                      <p>✓ 30-day money-back guarantee</p>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-arewa-gradient text-white rounded-xl font-semibold text-lg hover:from-primary-700 hover:to-accent-700 transition-all duration-300 flex items-center justify-center"
                  >
                    <CreditCard size={20} className="mr-2" />
                    Proceed to Secure Payment
                  </motion.button>

                  {/* Test button for development */}
                  <button
                    type="button"
                    onClick={handleTestPayment}
                    className="w-full py-2 bg-neutral-500 text-white rounded-xl text-sm hover:bg-neutral-600 transition-all"
                  >
                    Test Payment (Development Only)
                  </button>

                  <div className="text-center text-sm text-neutral-500">
                    <p>🔒 Your payment is secured by Paystack encryption</p>
                  </div>
                </form>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default EnrollmentPage
