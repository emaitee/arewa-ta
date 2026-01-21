import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react'
import { useModal } from '../contexts/ModalContext'

const Modal = () => {
  const { modal, closeModal } = useModal()

  const getIcon = () => {
    switch (modal.type) {
      case 'success':
        return <CheckCircle className="text-primary-500" size={48} />
      case 'error':
        return <XCircle className="text-accent-500" size={48} />
      case 'warning':
        return <AlertTriangle className="text-yellow-500" size={48} />
      case 'info':
        return <Info className="text-blue-500" size={48} />
      default:
        return <CheckCircle className="text-primary-500" size={48} />
    }
  }

  const getColors = () => {
    switch (modal.type) {
      case 'success':
        return {
          bg: 'bg-primary-50',
          border: 'border-primary-200',
          button: 'btn-arewa-primary'
        }
      case 'error':
        return {
          bg: 'bg-accent-50',
          border: 'border-accent-200',
          button: 'btn-arewa-secondary'
        }
      case 'warning':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          button: 'bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200'
        }
      case 'info':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          button: 'bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200'
        }
      default:
        return {
          bg: 'bg-primary-50',
          border: 'border-primary-200',
          button: 'btn-arewa-primary'
        }
    }
  }

  const handleConfirm = () => {
    if (modal.onConfirm) {
      modal.onConfirm()
    }
    closeModal()
  }

  const handleCancel = () => {
    if (modal.onCancel) {
      modal.onCancel()
    }
    closeModal()
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal()
    }
  }

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeModal()
      }
    }

    if (modal.isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [modal.isOpen, closeModal])

  const colors = getColors()

  return (
    <AnimatePresence>
      {modal.isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={handleBackdropClick}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" />
          
          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.3 }}
            className={`relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden ${colors.border} border-2`}
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Header with colored background */}
            <div className={`${colors.bg} px-6 pt-6 pb-4`}>
              <div className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring" }}
                  className="mb-4"
                >
                  {getIcon()}
                </motion.div>
                
                {modal.title && (
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl font-bold text-neutral-800 mb-2"
                  >
                    {modal.title}
                  </motion.h3>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="px-6 pb-6">
              {modal.message && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-neutral-600 text-center mb-6 leading-relaxed"
                >
                  {modal.message}
                </motion.p>
              )}

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className={`flex gap-3 ${modal.showCancel ? 'justify-between' : 'justify-center'}`}
              >
                {modal.showCancel && (
                  <button
                    onClick={handleCancel}
                    className="flex-1 py-2 px-4 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors duration-200 font-medium"
                  >
                    {modal.cancelText}
                  </button>
                )}
                
                <button
                  onClick={handleConfirm}
                  className={`${modal.showCancel ? 'flex-1' : 'px-8'} ${colors.button}`}
                >
                  {modal.confirmText}
                </button>
              </motion.div>
            </div>

            {/* Progress bar for auto-close */}
            {modal.autoClose && !modal.showCancel && (
              <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: modal.duration / 1000, ease: "linear" }}
                className={`h-1 ${modal.type === 'success' ? 'bg-primary-500' : 
                  modal.type === 'error' ? 'bg-accent-500' : 
                  modal.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'}`}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Modal