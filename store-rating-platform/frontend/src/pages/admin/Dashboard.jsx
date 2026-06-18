import { useState, useEffect } from 'react';
import { dashboardService } from '../../services/dashboard.service';
import { userService } from '../../services/user.service';
import { storeService } from '../../services/store.service';
import Navbar from '../../components/layout/Navbar';
import { Users, Store, Star, Plus } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Forms state
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'USER' });
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '', ownerId: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsData, usersData] = await Promise.all([
        dashboardService.getAdminStats(),
        userService.getUsers({ limit: 100 }) // Fetching up to 100 users for the dropdowns
      ]);
      setStats(statsData);
      setUsers(usersData.data);
    } catch (err) {
      console.error("Failed to load dashboard", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      await userService.createUser(newUser);
      setSuccess('User created successfully.');
      setNewUser({ name: '', email: '', password: '', role: 'USER' });
      fetchData(); // Refresh stats
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create user.');
    }
  };

  const handleCreateStore = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      await storeService.createStore({ ...newStore, ownerId: Number(newStore.ownerId) });
      setSuccess('Store registered successfully.');
      setNewStore({ name: '', email: '', address: '', ownerId: '' });
      fetchData(); // Refresh stats
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register store.');
    }
  };

  // Filter users to only show STORE_OWNERs for the store creation dropdown
  const storeOwners = users.filter(u => u.role === 'STORE_OWNER');

  return (
    <div className="min-h-screen bg-paper pb-12">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 mt-12">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-ink mb-2">Admin Control</h1>
          <p className="text-gray-500">System overview and ledger management.</p>
        </div>

        {/* STATS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard title="Total Users" count={stats.totalUsers} icon={<Users size={20} className="text-ultramarine" />} />
          <StatCard title="Total Stores" count={stats.totalStores} icon={<Store size={20} className="text-ultramarine" />} />
          <StatCard title="Total Ratings" count={stats.totalRatings} icon={<Star size={20} className="text-ultramarine" />} />
        </div>

        {/* NOTIFICATIONS */}
        {error && <div className="mb-6 p-4 border border-red-200 bg-red-50 text-red-600 text-sm">{error}</div>}
        {success && <div className="mb-6 p-4 border border-green-200 bg-green-50 text-green-700 text-sm">{success}</div>}

        {/* MANAGEMENT FORMS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* CREATE USER FORM */}
          <section className="bg-surface border border-faint p-6">
            <h2 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
              <Plus size={18} /> Register New User
            </h2>
            <form onSubmit={handleCreateUser} className="space-y-4">
              <input type="text" placeholder="Full Name (20-60 chars)" required minLength={20} maxLength={60}
                className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine outline-none"
                value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
              
              <input type="email" placeholder="Email Address" required
                className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine outline-none"
                value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
              
              <input type="password" placeholder="Password (8-16 chars, 1 Upper, 1 Special)" required
                className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine outline-none"
                value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} />
              
              <select className="w-full border border-faint p-2.5 text-sm outline-none bg-white"
                value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                <option value="USER">Normal User</option>
                <option value="STORE_OWNER">Store Owner</option>
                <option value="ADMIN">System Admin</option>
              </select>

              <button type="submit" className="w-full bg-ink text-surface py-2.5 text-sm font-bold hover:bg-ultramarine transition-colors">
                Create User
              </button>
            </form>
          </section>

          {/* CREATE STORE FORM */}
          <section className="bg-surface border border-faint p-6">
            <h2 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
              <Plus size={18} /> Register New Store
            </h2>
            <form onSubmit={handleCreateStore} className="space-y-4">
              <input type="text" placeholder="Store Name (20-60 chars)" required minLength={20} maxLength={60}
                className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine outline-none"
                value={newStore.name} onChange={e => setNewStore({...newStore, name: e.target.value})} />
              
              <input type="email" placeholder="Contact Email" required
                className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine outline-none"
                value={newStore.email} onChange={e => setNewStore({...newStore, email: e.target.value})} />
              
              <textarea placeholder="Physical Address (Max 400 chars)" required maxLength={400} rows={2}
                className="w-full border border-faint p-2.5 text-sm focus:border-ultramarine outline-none"
                value={newStore.address} onChange={e => setNewStore({...newStore, address: e.target.value})} />
              
              <select required className="w-full border border-faint p-2.5 text-sm outline-none bg-white"
                value={newStore.ownerId} onChange={e => setNewStore({...newStore, ownerId: e.target.value})}>
                <option value="" disabled>Assign Store Owner...</option>
                {storeOwners.length === 0 ? (
                  <option disabled>No users with 'STORE_OWNER' role exist yet</option>
                ) : (
                  storeOwners.map(owner => (
                    <option key={owner.id} value={owner.id}>{owner.name} ({owner.email})</option>
                  ))
                )}
              </select>

              <button type="submit" className="w-full border-2 border-ink text-ink py-2.5 text-sm font-bold hover:bg-ink hover:text-surface transition-colors">
                Register Store
              </button>
            </form>
          </section>

        </div>
      </main>
    </div>
  );
}

// Helper Component for Stats
function StatCard({ title, count, icon }) {
  return (
    <div className="bg-surface border border-faint p-6 flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">{title}</p>
        <p className="text-3xl font-mono text-ink tracking-tight">{count}</p>
      </div>
      <div className="p-3 bg-paper border border-faint">{icon}</div>
    </div>
  );
}