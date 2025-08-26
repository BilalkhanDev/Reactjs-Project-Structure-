import { useEffect, useRef, useState } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useLocalStorage } from "./useLocalStorage";
import FullScreenLoader from "components/loaders/fullScreenLoader";
import { useDispatch, useSelector } from "react-redux";
import { clearUserProfile } from "../store/slices/userSlice";
import { fetchUserProfileEffect } from "../store/effects/user.effects";
import { hasRouteAccess } from "../utils/validateAccess";


export default function ProtectedRoutes() {
  const [token] = useLocalStorage("accessToken", null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isUser = useRef(false);

  const userProfile = useSelector((state) => state.user.profile);
  const userRoles = userProfile?.role?.type || userProfile?.roles || userProfile?.role || [];

  const validateToken = async () => {
    try {
      const resp = await dispatch(fetchUserProfileEffect());
      if (resp?.type === "user/me/rejected") {
        setIsAuthenticated(false);
        dispatch(clearUserProfile());
        navigate("/login");
      } else {
        setIsAuthenticated(true);
      }
    } catch (error) {
      setIsAuthenticated(false);
      dispatch(clearUserProfile());
      navigate("/login");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isUser.current && token) {
      isUser.current = true;
      validateToken();
    } else if (!token) {
      setIsLoading(false);
    }
  }, [token]);

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!token || !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check route access
  if (!hasRouteAccess(location.pathname, userRoles)) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
}