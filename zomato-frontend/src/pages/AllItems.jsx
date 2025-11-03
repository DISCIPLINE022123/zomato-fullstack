import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { getAllRestaurants } from '../utils/api';

const AllItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchAllItems();
  }, []);

  const fetchAllItems = async () => {
    try {
      const response = await getAllRestaurants();
      const allRestaurants = response.data;

      // Extract all menu items from all restaurants
      const allMenuItems = allRestaurants.flatMap((rest) =>
        rest.menu?.map((item) => ({
          ...item,
          restaurantName: rest.name,
          restaurantId: rest._id,
        })) || []
      );

      setItems(allMenuItems);
    } catch (err) {
      setError('Failed to load food items');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    addToCart(item);
    alert(`${item.name} added to cart!`);
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl text-gray-600">
        Loading delicious food...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl text-red-600">
        {error}
      </div>
    );

  return (
    <div className="bg-gray-50 py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          🍴 Explore Delicious Dishes
        </h1>

        {items.length === 0 ? (
          <p className="text-center text-gray-600 text-xl">No items available</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-6xl">🍽️</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                    {item.description || 'Delicious meal from top restaurants'}
                  </p>
                  <p className="text-sm text-gray-500 mb-2">
                    🏪 {item.restaurantName}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-green-600">
                      ₹{item.price}
                    </span>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllItems;
