import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import {jwtDecode} from 'jwt-decode'
import moment from 'moment'
import { useLocalStorage } from '../hooks/common/useLocalStorage' 
import FullScreenLoader from '../components/loaders/fullScreenLoader'

export default function ProtectRoutes() {
  const [token, setToken] = useLocalStorage('auth-token', null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const location = useLocation()
  const validateToken=()=>{
       if (token) {
      try {
        const { exp } = jwtDecode(token)
        const isExpired = moment().isAfter(moment.unix(exp))

        if (isExpired) {
          setToken(null)
          setIsAuthenticated(false)
        } else {
          setIsAuthenticated(true)
        }
      } catch (err) {
        console.error('Invalid token:', err)
        setToken(null)
        setIsAuthenticated(false)
      }
    } else {
      setIsAuthenticated(false)
    }

    setIsLoading(false)
  }
  useEffect(() => {
    validateToken()
  }, [token])

  if (isLoading) {
    return <FullScreenLoader/>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <Outlet />
}
