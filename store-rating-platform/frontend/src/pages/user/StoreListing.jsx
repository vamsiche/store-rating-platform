import { useState, useEffect } from 'react';
import { storeService } from '../../services/store.service';
import { ratingService } from '../../services/rating.service';
import useAuthStore from '../../store/authStore';
import Navbar from '../../components/layout/Navbar';
import { Search, Star } from 'lucide-react';

export default function StoreListing() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();

  // Ratings State
  const [ratingInput, setRatingInput] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStores();
  }, [search]); // Re-fetch when search changes

  const fetchStores = async () => {
    try {
      setLoading(true);
      const data = await storeService.getStores({ search });
      setStores(data.data);
    } catch (err) {
      console.error("Failed to fetch stores", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRate = async (storeId, existingRatingId) => {
    try {
      setError('');
      const val = ratingInput[storeId];
      if (!val || val < 1 || val > 5) {
        return setError('Rating must be between 1 and 5');
      }

      if (existingRatingId) {
        await ratingService.updateRating(existingRatingId, val);
      } else {
        await ratingService.createRating(storeId, val);
      }
      
      // Refresh list to get new averages
      fetchStores();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating');
    }
  };

  const calculateAverage = (ratings) => {
    if (!ratings || ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
    return (sum / ratings.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-paper pb-12">
      <Navbar />
      
      <main className="max-w-5xl mx-auto px-6 mt-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-ink mb-2">Directory</h1>
            <p className="text-gray-500">Search and rate registered stores.</p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search by name or address..."
              className="w-full border border-faint bg-surface py-2 pl-9 pr-4 text-sm focus:border-ultramarine focus:ring-1 focus:ring-ultramarine outline-none transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error && <div className="mb-6 p-4 border border-red-200 bg-red-50 text-red-600 text-sm">{error}</div>}

        {loading ? (
          <div className="text-center py-12 text-gray-500 text-sm">Loading directory...</div>
        ) : stores.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-faint text-gray-500 text-sm bg-surface">
            No stores found in the ledger.
          </div>
        ) : (
          <div className="grid gap-4">
            {stores.map(store => {
              const avg = calculateAverage(store.ratings);
              // Find if the current user already rated this store
              const myRating = store.ratings?.find(r => r.userId === user.id);

              return (
                <div key={store.id} className="bg-surface border border-faint p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-gray-300 transition-colors">
                  <div className="flex-1">
                    <h2 className="text-xl font-serif font-bold text-ink mb-1">{store.name}</h2>
                    <p className="text-sm text-gray-500 mb-2">{store.address}</p>
                    <p className="text-xs font-mono text-gray-400 uppercase tracking-wider">Owner: {store.owner.email}</p>
                  </div>

                  {/* The Signature Rating Element */}
                  <div className="text-center shrink-0">
                    <p className="text-xs uppercase font-bold tracking-widest text-gray-400 mb-1">Average</p>
                    <div className="text-2xl font-mono text-ultramarine font-bold tracking-tight">
                      [ {avg} / 5 ]
                    </div>
                  </div>

                  {/* Only Normal Users can rate */}
                  {user.role === 'USER' && (
                    <div className="shrink-0 flex items-center gap-3 border-l border-faint pl-6">
                      <div className="text-sm">
                        <p className="text-xs text-gray-500 mb-1">{myRating ? 'Update Rating' : 'Your Rating'}</p>
                        <select 
                          className="border border-faint bg-paper p-1.5 text-sm outline-none focus:border-ultramarine"
                          value={ratingInput[store.id] || myRating?.rating || ''}
                          onChange={(e) => setRatingInput({...ratingInput, [store.id]: e.target.value})}
                        >
                          <option value="" disabled>Rate</option>
                          {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num}>{num} Stars</option>
                          ))}
                        </select>
                      </div>
                      <button 
                        onClick={() => handleRate(store.id, myRating?.id)}
                        className="bg-ink text-surface px-4 py-1.5 text-sm font-semibold hover:bg-ultramarine transition-colors self-end"
                      >
                        {myRating ? 'Update' : 'Submit'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}