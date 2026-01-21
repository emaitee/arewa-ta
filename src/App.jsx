import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ModalProvider } from './contexts/ModalContext'
import Modal from './components/Modal'
import LandingPage from './pages/LandingPage'
import EnrollmentPage from './pages/EnrollmentPage'
import PaymentSuccess from './pages/PaymentSuccess'
import BioDataPage from './pages/BioDataPage'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <ModalProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-neutral-50">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/enroll" element={<EnrollmentPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/payment-success" element={<PaymentSuccess />} />
              <Route path="/bio-data" element={<BioDataPage />} />
              <Route 
                path="/student/*" 
                element={
                  <ProtectedRoute role="student">
                    <StudentDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/*" 
                element={
                  <ProtectedRoute role="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
            </Routes>
            <Modal />
          </div>
        </Router>
      </AuthProvider>
    </ModalProvider>
  )
}

export default App
