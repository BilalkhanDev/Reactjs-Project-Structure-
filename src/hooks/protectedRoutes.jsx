// hooks/ProtectRoutes.jsx
import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

export default function ProtectRoutes() {
  const [isAuthenticated, setIsAuthenticated] = useState(null)
  const location = useLocation()
  
  useEffect(() => {
    const token = localStorage.getItem('auth-token')
    setIsAuthenticated(!!token)
  }, [])
  
  if (isAuthenticated === null) {
    return <div className="p-4 text-sm text-gray-500">Checking authentication...</div>
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  
  return <Outlet />
}