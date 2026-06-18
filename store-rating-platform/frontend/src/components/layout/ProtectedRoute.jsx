import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

export default function ProtectedRoute({ allowedRoles }) {
  const { user, token } = useAuthStore();

  // If not logged in, boot them to login page
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // If they are logged in but don't have the right role, boot them to the generic stores page
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/stores" replace />;
  }

  // If everything is fine, render the requested page
  return <Outlet />;
}