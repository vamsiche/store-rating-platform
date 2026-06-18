import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../../services/auth.service';
import useAuthStore from '../../store/authStore';
import { ArrowRight } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const data = await authService.login({ email, password });
      login(data.user, data.access_token);
      
      // Redirect based on role
      if (data.user.role === 'ADMIN') navigate('/admin/dashboard');
      else if (data.user.role === 'STORE_OWNER') navigate('/owner/dashboard');
      else navigate('/stores');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md border border-faint bg-surface p-8 shadow-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight mb-2">Sign In.</h1>
          <p className="text-sm text-gray-500">Access the store rating directory.</p>
        </div>

        {error && (
          <div className="mb-6 p-3 border border-red-200 bg-red-50 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">Email Address</label>
            <input
              type="email"
              required
              className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine focus:outline-none focus:ring-1 focus:ring-ultramarine transition-colors"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">Password</label>
            <input
              type="password"
              required
              className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine focus:outline-none focus:ring-1 focus:ring-ultramarine transition-colors"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-between bg-ink text-surface p-3 text-sm font-semibold hover:bg-ultramarine transition-colors disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        <div className="mt-6 text-center text-sm border-t border-faint pt-6">
          <span className="text-gray-500">No account? </span>
          <Link to="/register" className="font-semibold hover:text-ultramarine transition-colors">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}