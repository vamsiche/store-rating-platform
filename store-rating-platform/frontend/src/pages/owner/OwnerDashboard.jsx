import { useState, useEffect } from 'react';
import { dashboardService } from '../../services/dashboard.service';
import Navbar from '../../components/layout/Navbar';
import { Star, MessageSquare } from 'lucide-react';

export default function OwnerDashboard() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await dashboardService.getOwnerStats();
      setStores(data.stores);
    } catch (err) {
      setError('Failed to load owner ledger.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper pb-12">
      <Navbar />
      
      <main className="max-w-5xl mx-auto px-6 mt-12">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-ink mb-2">Owner Dashboard</h1>
          <p className="text-gray-500">Monitor your properties and incoming ratings.</p>
        </div>

        {error && <div className="mb-6 p-4 border border-red-200 bg-red-50 text-red-600 text-sm">{error}</div>}

        {loading ? (
          <div className="text-center py-12 text-gray-500 text-sm">Loading ledger...</div>
        ) : stores.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-faint text-gray-500 text-sm bg-surface">
            You currently have no properties registered to your name.
          </div>
        ) : (
          <div className="space-y-8">
            {stores.map(store => (
              <div key={store.storeId} className="bg-surface border border-faint">
                {/* Store Header */}
                <div className="p-6 border-b border-faint flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-serif font-bold text-ink">{store.storeName}</h2>
                    <p className="text-sm text-gray-500">{store.address}</p>
                  </div>
                  <div className="flex gap-6 border-l border-faint pl-6">
                    <div>
                      <p className="text-xs uppercase font-bold tracking-widest text-gray-400">Avg Rating</p>
                      <p className="text-2xl font-mono text-ultramarine font-bold">
                        {store.averageRating > 0 ? `[ ${store.averageRating} ]` : 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase font-bold tracking-widest text-gray-400">Total</p>
                      <p className="text-2xl font-mono text-ink font-bold">{store.totalRatings}</p>
                    </div>
                  </div>
                </div>

                {/* Ratings List */}
                <div className="p-6 bg-paper/50">
                  <h3 className="text-sm font-bold text-ink mb-4 flex items-center gap-2">
                    <MessageSquare size={16} /> Recent Ratings
                  </h3>
                  
                  {store.recentRatings.length === 0 ? (
                    <p className="text-sm text-gray-500 italic">No ratings received yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {store.recentRatings.map(rating => (
                        <div key={rating.id} className="flex items-center justify-between p-3 bg-surface border border-faint text-sm">
                          <div>
                            <span className="font-semibold text-ink">{rating.user.name}</span>
                            <span className="text-gray-500 ml-2">({rating.user.email})</span>
                          </div>
                          <div className="font-mono font-bold text-ultramarine">
                            {rating.rating} / 5
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}