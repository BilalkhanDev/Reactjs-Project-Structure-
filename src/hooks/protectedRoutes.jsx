import { useEffect, useRef, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import moment from 'moment';
import { useLocalStorage } from './useLocalStorage';
import FullScreenLoader from 'components/loaders/fullScreenLoader';


import authService from '../auth/service/auth.service';

const STORAGE_KEY = 'auth:user';

export default function ProtectedRoutes() {
  const [token, setToken] = useLocalStorage('auth-token', null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

 
  const verifyingRef = useRef(false);

  
  useEffect(() => {
    const validateToken = () => {
      if (token) {
        try {
          const { exp }= jwtDecode(token);
          const isExpired = moment().isAfter(moment.unix(exp));
          if (isExpired) {
            setToken(null);
            setIsAuthenticated(false);
          } else {
            setIsAuthenticated(true);
          }
        } catch (err) {
          console.error('Invalid token:', err);
          setToken(null);
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
      }
      setIsLoading(false);
    };
    validateToken();
  }, [token, setToken]);

  
  useEffect(() => {
    
    if (!isAuthenticated || !token) return;
    (async () => {
      if (verifyingRef.current) return;
      verifyingRef.current = true;

      try {
        const cachedRaw = localStorage.getItem(STORAGE_KEY);
        const cached = cachedRaw ? safeParse(cachedRaw) : null;
        const res = await authService.me(); 
        const apiUser = res?.data ?? res;

        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(apiUser));

        
        if (verifyUser(apiUser, cached)) {
         
          // hardLogout();
        }
      } catch (err) {
        console.error('Session verification failed:', err);
        hardLogout();
      } finally {
        verifyingRef.current = false;
      }
    })();

   
  }, [location.pathname, isAuthenticated, token]);

  
  const hardLogout = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setToken(null);
    } catch {}
  };

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

function verifyUser(apiUser, cached) {
  if (!apiUser || !cached) return true;
  
  return (
    String(apiUser._id ?? apiUser.id) === String(cached._id ?? cached.id) &&
    String(apiUser.email ?? '') === String(cached.email ?? '')
    // && String(apiUser.role ?? '') === String(cached.role ?? '')
  );
}

function safeParse(str) {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}
