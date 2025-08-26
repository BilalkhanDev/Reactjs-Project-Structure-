import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { routesConfig } from "../shared/role-base-routing/routing.service";

export const canAccess = (allowedRoles = [], userRoles = []) => {
  if (!allowedRoles || allowedRoles.length === 0) return true; // public
  if (!userRoles || userRoles.length === 0) return false;
  return allowedRoles.some((r) => userRoles?.includes(r));
};
export const hasRouteAccess = (pathname, userRoles) => {
  const route = routesConfig.find(r => {
    if (r.path.includes(':')) {
      // Convert route pattern to regex
      const pattern = r.path.replace(/:[^\s/]+/g, '[^/]+');
      const regex = new RegExp(`^${pattern}$`);
      return regex.test(pathname);
    }
    return r?.path === pathname;
  });

  if (!route) return false;
  if (route?.roles?.includes('*')) return true;
  
  const userRoleArray = Array.isArray(userRoles) ? userRoles : [userRoles];
  return route?.roles?.some(role => userRoleArray?.includes(role));
};

export const useNavigation = () => {
  const navigate = useNavigate();
  const userProfile = useSelector((state) => state.user.profile);
  const userRoles = userProfile?.role?.type || "";
  
  const navigateTo = (path) => {
    if (hasRouteAccess(path, userRoles)) {
      navigate(path);
    } else {
      console.warn(`Access denied to ${path}`);
      navigate('/403');
    }
  };

  const canAccess = (path) => {
    return hasRouteAccess(path, userRoles);
  };

  return { navigateTo, canAccess, userRoles };
};