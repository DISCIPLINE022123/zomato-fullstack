// src/components/owner/MyRestaurants.jsx
import { useState, useEffect } from 'react';
import { getAllRestaurants, deleteRestaurant } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import EditRestaurantModal from './EditRestaurantModal';
import MenuManager from './MenuManager';

const MyRestaurants = () => {
  const { user } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [managingMenu, setManagingMenu] = useState(null);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await getAllRestaurants();
      // Filter restaurants owned by current user (unless admin)
      const filtered = user.role === 'admin' 
        ? response.data 
        : response.data.filter(r => r.owner === user._id);
      setRestaurants(filtered);
    } catch (error) {
      console.error('Failed to fetch restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this restaurant?')) {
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

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-xl text-gray-600">Loading restaurants...</div>
      </div>
    );
  }

  if (restaurants.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <div className="text-6xl mb-4">🏪</div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          No Restaurants Yet
        </h2>
        <p className="text-gray-600 mb-4">
          Get started by adding your first restaurant
        </p>
        <p className="text-sm text-gray-500">
          Click the "Add Restaurant" button above to begin
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map((restaurant) => (
          <div
            key={restaurant._id}
            className="bg-white rounded-lg shadow-md overflow-hidden"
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
                <h3 className="text-xl font-semibold text-gray-800">
                  {restaurant.name}
                </h3>
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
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
                <p className="text-gray-500 text-sm mb-4">
                  📍 {restaurant.address}
                </p>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => setManagingMenu(restaurant)}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm"
                >
                  📋 Menu
                </button>
                <button
                  onClick={() => setEditingRestaurant(restaurant)}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition text-sm"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDelete(restaurant._id)}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition text-sm"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingRestaurant && (
        <EditRestaurantModal
          restaurant={editingRestaurant}
          onClose={() => setEditingRestaurant(null)}
          onSuccess={() => {
            setEditingRestaurant(null);
            fetchRestaurants();
          }}
        />
      )}

      {managingMenu && (
        <MenuManager
          restaurant={managingMenu}
          onClose={() => setManagingMenu(null)}
        />
      )}
    </>
  );
};

export default MyRestaurants;