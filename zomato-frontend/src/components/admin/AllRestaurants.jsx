// src/components/admin/AllRestaurants.jsx
import { useState, useEffect } from 'react';
import { getAllRestaurants, deleteRestaurant, updateRestaurant } from '../../utils/api';

const AllRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await getAllRestaurants();
      setRestaurants(response.data);
    } catch (error) {
      console.error('Failed to fetch restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this restaurant? This action cannot be undone.')) {
      return;
    }

    try {
      await deleteRestaurant(id);
      setRestaurants(restaurants.filter(r => r._id !== id));
      alert('Restaurant deleted successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete restaurant');
    }
  };

  const handleToggleStatus = async (restaurant) => {
    try {
      await updateRestaurant(restaurant._id, {
        ...restaurant,
        isOpen: !restaurant.isOpen,
      });
      setRestaurants(restaurants.map(r => 
        r._id === restaurant._id ? { ...r, isOpen: !r.isOpen } : r
      ));
      alert(`Restaurant ${!restaurant.isOpen ? 'opened' : 'closed'} successfully!`);
    } catch (error) {
      alert('Failed to update restaurant status');
    }
  };

  const filteredRestaurants = restaurants.filter(r => {
    if (filter === 'open') return r.isOpen;
    if (filter === 'closed') return !r.isOpen;
    return true;
  });

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-xl text-gray-600">Loading restaurants...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">All Restaurants</h2>
        
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'all'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All ({restaurants.length})
          </button>
          <button
            onClick={() => setFilter('open')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'open'
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Open ({restaurants.filter(r => r.isOpen).length})
          </button>
          <button
            onClick={() => setFilter('closed')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'closed'
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Closed ({restaurants.filter(r => !r.isOpen).length})
          </button>
        </div>
      </div>

      {filteredRestaurants.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-6xl mb-4">🏪</div>
          <p className="text-xl text-gray-600">No restaurants found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <div
              key={restaurant._id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                {restaurant.image ? (
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-6xl">🍽️</span>
                )}
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {restaurant.name}
                  </h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      restaurant.isOpen
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {restaurant.isOpen ? 'Open' : 'Closed'}
                  </span>
                </div>

                {restaurant.description && (
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                    {restaurant.description}
                  </p>
                )}

                {restaurant.address && (
                  <p className="text-gray-500 text-sm mb-3">
                    📍 {restaurant.address}
                  </p>
                )}

                <div className="border-t pt-3 mb-3">
                  <p className="text-xs text-gray-500">
                    Owner ID: {restaurant.owner}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleToggleStatus(restaurant)}
                    className={`flex-1 py-2 rounded-lg transition text-sm font-semibold ${
                      restaurant.isOpen
                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {restaurant.isOpen ? '🔒 Close' : '✅ Open'}
                  </button>
                  <button
                    onClick={() => handleDelete(restaurant._id)}
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition text-sm font-semibold"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllRestaurants;