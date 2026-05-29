import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, token } = useAuth()

  if (!token) {
    return <Navigate to="/login" />
  }

  if (!user) {
    return null
  }

  if (requireAdmin && user.role !== 'Admin') {
    return <Navigate to="/" />
  }

  return children
}

export default ProtectedRoute