// src/pages/AdminDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AllRestaurants from '../components/admin/AllRestaurants';
import AllUsers from '../components/admin/AllUsers';
import AllOrders from '../components/admin/AllOrders';
import SystemStats from '../components/admin/SystemStats';
import OwnerRequests from '../components/admin/OwnerRequests';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    if (user?.role !== 'admin') {
      alert('Access denied! Admin only.');
      navigate('/');
    }
  }, [user, navigate]);

  const tabs = [
    { id: 'stats', name: '📊 Statistics', icon: '📊' },
    { id: 'owner-requests', name: '📋 Owner Requests', icon: '📋' },
    { id: 'restaurants', name: '🏪 Restaurants', icon: '🏪' },
    { id: 'users', name: '👥 Users', icon: '👥' },
    { id: 'orders', name: '📦 All Orders', icon: '📦' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                👑 Admin Dashboard
              </h1>
              <p className="text-purple-100 mt-1">
                Full system control and monitoring
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-purple-200">Logged in as</p>
              <p className="font-semibold">{user?.name}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-3 font-semibold transition relative ${
                  activeTab === tab.id
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {activeTab === 'stats' && <SystemStats />}
        {activeTab === 'owner-requests' && <OwnerRequests />}
        {activeTab === 'restaurants' && <AllRestaurants />}
        {activeTab === 'users' && <AllUsers />}
        {activeTab === 'orders' && <AllOrders />}
      </div>
    </div>
  );
};

export default AdminDashboard;