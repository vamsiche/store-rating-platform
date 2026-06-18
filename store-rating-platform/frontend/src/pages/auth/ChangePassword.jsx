import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/auth.service';
import Navbar from '../../components/layout/Navbar';

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); // NEW STATE
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return; // FIX 12: Prevent duplicate submissions if they double-click!

    setError(''); setSuccess('');
    
    // FIX 11: Verify passwords match before hitting the API
    if (newPassword !== confirmPassword) {
      return setError('New passwords do not match. Please try again.');
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;
    if (!passwordRegex.test(newPassword)) {
      return setError('New password must be 8-16 chars, include 1 uppercase & 1 special character.');
    }

    setLoading(true);
    try {
      await authService.changePassword({ oldPassword, newPassword });
      setSuccess('Password changed successfully. Redirecting...');
      setOldPassword(''); setNewPassword(''); setConfirmPassword('');
      setTimeout(() => navigate(-1), 2000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to change password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper pb-12">
      <Navbar />
      <main className="max-w-md mx-auto px-6 mt-12">
        <div className="bg-surface border border-faint p-8 shadow-sm">
          <h1 className="text-2xl font-bold tracking-tight mb-2">Change Password.</h1>
          <p className="text-sm text-gray-500 mb-6">Update your security credentials.</p>

          {error && <div className="mb-4 p-3 border border-red-200 bg-red-50 text-red-600 text-sm">{error}</div>}
          {success && <div className="mb-4 p-3 border border-green-200 bg-green-50 text-green-700 text-sm">{success}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-ink">Current Password</label>
              <input type="password" required className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine outline-none"
                value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-ink">New Password</label>
              <input type="password" required className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine outline-none"
                value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>
            
            {/* NEW CONFIRM FIELD */}
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-ink">Confirm New Password</label>
              <input type="password" required className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine outline-none"
                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-ink text-surface py-2.5 mt-4 text-sm font-bold hover:bg-ultramarine transition-colors disabled:opacity-50">
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}