// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
  // const authData = JSON.parse(localStorage.getItem('auth'));
  const authData = {
    "token": "bharatjanigr1234",
    "user": {
      "id": "123",
      "role": "ADMIN",
    }
  }

  const isAuthenticated = authData?.token;
  const userRole = authData?.user?.role;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
