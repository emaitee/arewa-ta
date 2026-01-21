import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { CheckCircle, AlertCircle, Loader } from 'lucide-react'
import axios from 'axios'
import { useModal } from '../contexts/ModalContext'
import Logo from '../components/Logo'

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState(null)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { showError } = useModal()

  useEffect(() => {
    // Paystack can redirect with different parameters
    const reference = searchParams.get('reference') || searchParams.get('trxref')
    const status = searchParams.get('status')
    
    console.log('Payment redirect params:', { reference, status })
    
    if (reference) {
      verifyPayment(reference)
    } else {
      console.error('No payment reference found')
      setError('No payment reference found')
      setLoading(false)
    }
  }, [searchParams])

  const verifyPayment = async (reference) => {
    try {
      console.log('Verifying payment with reference:', reference)
      const response = await axios.post(`/api/payment/verify/${reference}`)
      console.log('Payment verification response:', response.data)
      setUserId(response.data.userId)
    } catch (error) {
      console.error('Payment verification error:', error)
      const errorMessage = error.response?.data?.details || error.response?.data?.error || 'Payment verification failed'
      setError(errorMessage)
      
      // Also show modal for critical errors
      if (error.response?.status >= 500) {
        showError(
          'Server Error',
          'There was a problem verifying your payment. Please contact support with your payment reference.',
          {
            confirmText: 'Contact Support',
            onConfirm: () => window.location.href = 'mailto:support@arewatrading.com'
          }
        )
      }
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <div className="mb-6">
            <Logo size="large" showText={true} linkTo={null} className="justify-center" />
          </div>
          <Loader className="animate-spin text-primary-600 mx-auto mb-4" size={48} />
          <p className="text-neutral-600">Verifying your payment...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center border border-neutral-200">
          <div className="mb-6">
            <Logo size="medium" showText={true} linkTo="/" className="justify-center" />
          </div>
          <div className="text-accent-500 mb-4 flex justify-center">
            <AlertCircle size={64} />
          </div>
          <h2 className="text-2xl font-bold mb-4 text-neutral-800">Payment Verification Failed</h2>
          <p className="text-neutral-600 mb-6">{error}</p>
          <div className="space-y-3">
            <button
              onClick={() => window.location.reload()}
              className="w-full py-3 btn-arewa-primary"
            >
              Try Again
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full py-3 btn-arewa-outline"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center border border-neutral-200">
        <div className="mb-6">
          <Logo size="medium" showText={true} linkTo="/" className="justify-center" />
        </div>
        <div className="text-primary-500 mb-4 flex justify-center">
          <CheckCircle size={64} />
        </div>
        <h2 className="text-2xl font-bold mb-4 text-neutral-800">Payment Successful!</h2>
        <p className="text-neutral-600 mb-6">Your enrollment has been confirmed. Please complete your bio-data to access the student portal.</p>
        <button
          onClick={() => navigate(`/bio-data?userId=${userId}`)}
          className="w-full py-3 btn-arewa-primary"
        >
          Complete Bio-Data
        </button>
      </div>
    </div>
  )
}

export default PaymentSuccess
