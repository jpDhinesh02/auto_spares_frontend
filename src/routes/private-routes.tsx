import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../services/hooks/useauth';

interface PrivateRouteProps {
  isAuthenticated: boolean;
  redirectPath: string;
  adminOnly?: boolean;
}

const PrivateRoutes: React.FC<PrivateRouteProps> = ({
  redirectPath,
  isAuthenticated,
  adminOnly = false,
}) => {
  const location = useLocation();
  const { isAdmin } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={redirectPath} replace state={{ from: location, message: "Login to continue." }} />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace state={{ from: location, message: "Admin access required." }} />;
  }

  return <Outlet />;
};

export default PrivateRoutes;
