import { createContext, useContext, useState } from 'react'

const ModalContext = createContext()

export const useModal = () => {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}

export const ModalProvider = ({ children }) => {
  const [modal, setModal] = useState({
    isOpen: false,
    type: 'success', // 'success', 'error', 'warning', 'info'
    title: '',
    message: '',
    onConfirm: null,
    onCancel: null,
    confirmText: 'OK',
    cancelText: 'Cancel',
    showCancel: false,
    autoClose: true,
    duration: 4000
  })

  const showModal = ({
    type = 'success',
    title,
    message,
    onConfirm = null,
    onCancel = null,
    confirmText = 'OK',
    cancelText = 'Cancel',
    showCancel = false,
    autoClose = true,
    duration = 4000
  }) => {
    setModal({
      isOpen: true,
      type,
      title,
      message,
      onConfirm,
      onCancel,
      confirmText,
      cancelText,
      showCancel,
      autoClose,
      duration
    })

    // Auto close if enabled
    if (autoClose && !showCancel) {
      setTimeout(() => {
        closeModal()
      }, duration)
    }
  }

  const closeModal = () => {
    setModal(prev => ({ ...prev, isOpen: false }))
  }

  const showSuccess = (title, message, options = {}) => {
    showModal({
      type: 'success',
      title,
      message,
      ...options
    })
  }

  const showError = (title, message, options = {}) => {
    showModal({
      type: 'error',
      title,
      message,
      autoClose: false,
      ...options
    })
  }

  const showWarning = (title, message, options = {}) => {
    showModal({
      type: 'warning',
      title,
      message,
      ...options
    })
  }

  const showInfo = (title, message, options = {}) => {
    showModal({
      type: 'info',
      title,
      message,
      ...options
    })
  }

  const showConfirm = (title, message, onConfirm, options = {}) => {
    showModal({
      type: 'warning',
      title,
      message,
      onConfirm,
      showCancel: true,
      autoClose: false,
      confirmText: 'Confirm',
      ...options
    })
  }

  const value = {
    modal,
    showModal,
    closeModal,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showConfirm
  }

  return (
    <ModalContext.Provider value={value}>
      {children}
    </ModalContext.Provider>
  )
}