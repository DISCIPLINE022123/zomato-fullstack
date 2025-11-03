// src/pages/OwnerDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MyRestaurants from '../components/owner/MyRestaurants';
import RestaurantForm from '../components/owner/RestaurantForm';
import OrderManagement from '../components/owner/OrderManagement';

const OwnerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('restaurants');
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    // Check if user is owner or admin
    if (user?.role !== 'owner' && user?.role !== 'admin') {
      alert('Access denied! Only owners and admins can access this page.');
      navigate('/');
    }
  }, [user, navigate]);

  const tabs = [
    { id: 'restaurants', name: '🏪 My Restaurants', icon: '🏪' },
    { id: 'orders', name: '📦 Orders', icon: '📦' },
    { id: 'analytics', name: '📊 Analytics', icon: '📊' },
  ];

  const handleAddSuccess = () => {
    setShowAddForm(false);
    window.location.reload(); // Reload to show new restaurant
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                🏪 Owner Dashboard
              </h1>
              <p className="text-red-100 mt-1">
                Manage your restaurants and orders
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-red-200">Welcome back!</p>
              <p className="font-semibold text-lg">{user?.name}</p>
              <p className="text-xs text-red-200 capitalize">Role: {user?.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs and Add Button */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setShowAddForm(false); // Close form when switching tabs
                  }}
                  className={`py-4 px-3 font-semibold transition relative ${
                    activeTab === tab.id
                      ? 'text-red-600 border-b-2 border-red-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
            
            {/* Add Restaurant Button - Only show on restaurants tab */}
            {activeTab === 'restaurants' && !showAddForm && (
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition flex items-center gap-2 font-semibold shadow-md"
              >
                <span className="text-xl">+</span>
                Add Restaurant
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'restaurants' && (
          <>
            {showAddForm ? (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Add New Restaurant</h2>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="text-gray-600 hover:text-gray-800 text-sm"
                  >
                    ← Back to Restaurants
                  </button>
                </div>
                <RestaurantForm
                  onClose={() => setShowAddForm(false)}
                  onSuccess={handleAddSuccess}
                />
              </div>
            ) : (
              <MyRestaurants />
            )}
          </>
        )}

        {activeTab === 'orders' && <OrderManagement />}

        {activeTab === 'analytics' && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              Analytics Coming Soon
            </h2>
            <p className="text-gray-600">
              Track your sales, popular items, and customer insights
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;