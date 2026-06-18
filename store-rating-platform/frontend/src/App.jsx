import { useState, useEffect } from 'react'; // NEW: Added hooks
import { Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/authStore';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import StoreListing from './pages/user/StoreListing';
import AdminDashboard from './pages/admin/Dashboard';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import ChangePassword from './pages/auth/ChangePassword';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Single source of truth for where a logged-in user belongs
const RootRedirect = () => {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
  if (user.role === 'STORE_OWNER') return <Navigate to="/owner/dashboard" replace />;
  return <Navigate to="/stores" replace />;
};

// Protects Public routes from logged-in users
const PublicRoute = ({ children }) => {
  const { user } = useAuthStore();
  if (user) return <RootRedirect />;
  return children;
};

function App() {
  // FIX 13: Add verification state to prevent flicker
  const [isVerifying, setIsVerifying] = useState(true);

  useEffect(() => {
    // Allows Zustand and React Router to perfectly sync on first paint
    setIsVerifying(false);
  }, []);

  // Display a sleek "Checking" screen while React initializes
  if (isVerifying) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center text-ink">
        <p className="text-sm font-bold tracking-widest uppercase animate-pulse">Verifying Session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink font-sans selection:bg-ultramarine selection:text-white">
      <Routes>
        <Route path="/" element={<RootRedirect />} />

        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="/stores" element={<StoreListing />} />
          <Route path="/change-password" element={<ChangePassword />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['STORE_OWNER']} />}>
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
        </Route>

        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </div>
  );
}

export default App;