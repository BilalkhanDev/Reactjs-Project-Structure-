import { useEffect, useRef, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useLocalStorage } from './useLocalStorage';
import FullScreenLoader from 'components/loaders/fullScreenLoader';
import { useDispatch } from 'react-redux';
import { clearUserProfile } from '../store/slices/userSlice';
import { fetchUserProfileEffect } from '../store/effects/user.effects';

export default function ProtectedRoutes() {
  const [token, setToken] = useLocalStorage('accessToken', null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();
 const isUser=useRef(false)
  const validateToken = () => {
    if (!token) {
      setIsAuthenticated(false);
      dispatch(clearUserProfile());
      setIsLoading(false);
      return;
    }

    try {
      setIsAuthenticated(true);
      dispatch(fetchUserProfileEffect())
        .then(() => setIsLoading(false)) // Ensure loading is set to false after action completes
        .catch(() => setIsLoading(false)); // Handle failure scenario (e.g., API call failure)
    } catch (error) {
      console.error('Token validation failed:', error);
      setToken(null);
      setIsAuthenticated(false);
      dispatch(clearUserProfile());
    }
  };

  useEffect(() => {
    if(!isUser.current){
      isUser.current=true
      validateToken();
    }
    
  }, [token]);

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
