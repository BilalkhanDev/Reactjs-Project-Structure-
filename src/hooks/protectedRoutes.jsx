// hooks/ProtectedRoutes.js
import { useEffect, useState, useRef } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { useLocalStorage } from './useLocalStorage';
import FullScreenLoader from 'components/loaders/fullScreenLoader';
import { api } from '../request/api'; // Ensure API functions are separated
import { useUser } from '../context/authContext'; // Use the context to access user profile
import moment from 'moment';

export default function ProtectedRoutes() {
  const [token, setToken] = useLocalStorage('auth-token', null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  const { userProfile, setProfile, clearProfile } = useUser();  // Access profile from context

  const hasCheckedProfile = useRef(false);  // useRef to track if profile verification has been done

  const validateTokenAndProfile = async () => {
    if (!token) {
      setIsAuthenticated(false);
      clearProfile();
      setIsLoading(false);
      return;
    }

    try {
      // Check if token is expired
      const { exp } = jwtDecode(token);
      const isExpired = moment().isAfter(moment.unix(exp));

      if (isExpired) {
        setToken(null);
        setIsAuthenticated(false);
        clearProfile();
        setIsLoading(false);
        return;
      }

      // Token is valid, now fetch user profile if not available and hasn't been checked yet
      if (!userProfile && !hasCheckedProfile.current) {
        const response = await api.get('/auth/me');  // Call API to fetch profile
        if (response?.data) {
          setProfile(response.data);  // Set profile in context
          setIsAuthenticated(true);
          hasCheckedProfile.current = true;  // Set flag to prevent further API calls
        } else {
          // Handle error if profile is not returned
          setIsAuthenticated(false);
          clearProfile();
        }
      } else {
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Authentication failed:', error);
      setToken(null);
      setIsAuthenticated(false);
      clearProfile();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    validateTokenAndProfile();
  }, [token]);  // Only depend on `token`, and not `userProfile`, to avoid re-running unnecessarily

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!isAuthenticated || !userProfile) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
