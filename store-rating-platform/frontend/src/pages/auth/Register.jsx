import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../../services/auth.service';
import { ArrowRight } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', address: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Frontend Validation matching Backend Rules
    if (formData.name.length < 20 || formData.name.length > 60) {
      return setError('Name must be between 20 and 60 characters.');
    }
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;
    if (!passwordRegex.test(formData.password)) {
      return setError('Password must be 8-16 chars, include 1 uppercase & 1 special character.');
    }

    setLoading(true);
    try {
      await authService.register(formData);
      navigate('/login'); // Redirect to login on success
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-md border border-faint bg-surface p-8 shadow-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight mb-2">Register.</h1>
          <p className="text-sm text-gray-500">Create a new user profile.</p>
        </div>

        {error && (
          <div className="mb-6 p-3 border border-red-200 bg-red-50 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">Full Name (20-60 chars)</label>
            <input name="name" type="text" required minLength={20} maxLength={60}
              className="w-full border border-faint p-2 text-sm focus:border-ultramarine focus:ring-1 focus:ring-ultramarine outline-none transition-colors"
              value={formData.name} onChange={handleChange}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">Email</label>
            <input name="email" type="email" required
              className="w-full border border-faint p-2 text-sm focus:border-ultramarine focus:ring-1 focus:ring-ultramarine outline-none transition-colors"
              value={formData.email} onChange={handleChange}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">Password</label>
            <input name="password" type="password" required
              className="w-full border border-faint p-2 text-sm focus:border-ultramarine focus:ring-1 focus:ring-ultramarine outline-none transition-colors"
              value={formData.password} onChange={handleChange}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">Address (Max 400 chars)</label>
            <textarea name="address" maxLength={400} rows={3}
              className="w-full border border-faint p-2 text-sm focus:border-ultramarine focus:ring-1 focus:ring-ultramarine outline-none transition-colors"
              value={formData.address} onChange={handleChange}
            />
          </div>

          <button type="submit" disabled={loading}
            className="w-full flex items-center justify-between bg-ink text-surface p-3 mt-4 text-sm font-semibold hover:bg-ultramarine transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Create Account'}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        <div className="mt-6 text-center text-sm border-t border-faint pt-6">
          <span className="text-gray-500">Already have an account? </span>
          <Link to="/login" className="font-semibold hover:text-ultramarine transition-colors">Sign in</Link>
        </div>
      </div>
    </div>
  );
}