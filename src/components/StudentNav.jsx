import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Logo from './Logo'

const StudentNav = () => {
  const { logout } = useAuth()

  return (
    <nav className="bg-white shadow-sm border-b border-neutral-200">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <Logo size="medium" showText={true} linkTo="/student" />
          
          <div className="flex space-x-6">
            <Link to="/student" className="text-neutral-600 hover:text-primary-600 transition-colors">Dashboard</Link>
            <Link to="/student/timetable" className="text-neutral-600 hover:text-primary-600 transition-colors">Timetable</Link>
            <Link to="/student/profile" className="text-neutral-600 hover:text-primary-600 transition-colors">Profile</Link>
            <button onClick={logout} className="text-neutral-600 hover:text-accent-600 transition-colors">Logout</button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default StudentNav
