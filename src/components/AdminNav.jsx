import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Logo from './Logo'

const AdminNav = () => {
  const { logout } = useAuth()

  return (
    <nav className="bg-white shadow-sm border-b border-neutral-200">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Logo size="small" showText={false} linkTo="/admin" />
            <div className="border-l border-neutral-300 pl-4">
              <span className="text-lg font-bold text-primary-600">Admin Panel</span>
            </div>
          </div>
          
          <div className="flex space-x-6">
            <Link to="/admin" className="text-neutral-600 hover:text-primary-600 transition-colors">Dashboard</Link>
            <Link to="/admin/batches" className="text-neutral-600 hover:text-primary-600 transition-colors">Batches</Link>
            <Link to="/admin/students" className="text-neutral-600 hover:text-primary-600 transition-colors">Students</Link>
            <Link to="/admin/timetable" className="text-neutral-600 hover:text-primary-600 transition-colors">Timetable</Link>
            <button onClick={logout} className="text-neutral-600 hover:text-accent-600 transition-colors">Logout</button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default AdminNav
