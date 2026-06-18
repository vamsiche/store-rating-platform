import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="border-b border-faint bg-surface sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/stores" className="font-serif font-bold text-xl tracking-tight text-ink">
          Urban Ledger.
        </Link>
        
        {user && (
          <div className="flex items-center gap-6">
            <div className="text-sm">
              <span className="text-gray-500">Logged in as </span>
              <span className="font-semibold text-ink">{user.name}</span>
              <span className="ml-2 px-2 py-0.5 bg-faint text-xs font-mono uppercase rounded-sm">
                {user.role}
              </span>
            </div>
            
            <div className="flex items-center gap-4 border-l border-faint pl-6">
              <Link to="/change-password" className="text-sm font-semibold text-gray-500 hover:text-ultramarine transition-colors">
                Security
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-ink transition-colors">
                <LogOut size={16} /> Sign out
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}