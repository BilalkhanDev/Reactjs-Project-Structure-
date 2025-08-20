import { useEffect, useRef, useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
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
  const navigate=useNavigate()
  const isUser= useRef(false)
 const validateToken = async () => {
    try {
      setIsAuthenticated(true);
      const resp =await dispatch(fetchUserProfileEffect());
      if (resp?.type === 'user/me/rejected') {
        setIsAuthenticated(false);
        setIsLoading(false);
        dispatch(clearUserProfile());

        navigate('/login');
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      setIsAuthenticated(false);
      setIsLoading(false);

      // Handle the case when token validation fails
      dispatch(clearUserProfile());
      navigate('/login');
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
