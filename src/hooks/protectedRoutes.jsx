// /src/hooks/ProtectedRoutes.js
import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { useLocalStorage } from './useLocalStorage';
import FullScreenLoader from 'components/loaders/fullScreenLoader';
import { useDispatch } from 'react-redux';
import { clearUserProfile } from '../store/slices/userSlice';
import moment from 'moment';

export default function ProtectedRoutes() {
  const [token, setToken] = useLocalStorage('auth-token', null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();

  const validateToken = () => {
    // If no token, redirect to login
    if (!token) {
      setIsAuthenticated(false);
      dispatch(clearUserProfile());
      setIsLoading(false);
      return;
    }

    try {
      // Check if token is expired
      const { exp } = jwtDecode(token);
      const isExpired = moment().isAfter(moment.unix(exp));

      if (isExpired) {
        console.log('Token expired, clearing auth');
        setToken(null);
        setIsAuthenticated(false);
        dispatch(clearUserProfile());
      } else {
        // Token is valid
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Token validation failed:', error);
      setToken(null);
      setIsAuthenticated(false);
      dispatch(clearUserProfile());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    validateToken();
  }, [token]);

  // Show loader while checking authentication
  if (isLoading) {
    return <FullScreenLoader />;
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}