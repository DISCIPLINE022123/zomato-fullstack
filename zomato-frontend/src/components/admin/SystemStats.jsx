// src/components/admin/SystemStats.jsx
import { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';

const SystemStats = () => {
  const [stats, setStats] = useState({
    totalRestaurants: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    activeRestaurants: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // In real app, create a dedicated stats API endpoint
      const [restaurants, users, orders] = await Promise.all([
        axiosInstance.get('/restaurants'),
        axiosInstance.get('/auth/users').catch(() => ({ data: [] })),
        axiosInstance.get('/orders/all').catch(() => ({ data: [] })),
      ]);

      const activeRestaurants = restaurants.data.filter(r => r.isOpen).length;
      const pendingOrders = orders.data.filter(o => o.status === 'pending').length;
      const totalRevenue = orders.data.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

      setStats({
        totalRestaurants: restaurants.data.length,
        totalUsers: users.data.length,
        totalOrders: orders.data.length,
        totalRevenue,
        activeRestaurants,
        pendingOrders,
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Restaurants',
      value: stats.totalRestaurants,
      icon: '🏪',
      color: 'bg-blue-500',
      subtext: `${stats.activeRestaurants} active`,
    },
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: '👥',
      color: 'bg-green-500',
      subtext: 'Registered users',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: '📦',
      color: 'bg-purple-500',
      subtext: `${stats.pendingOrders} pending`,
    },
    {
      title: 'Total Revenue',
      value: `₹${stats.totalRevenue.toFixed(2)}`,
      icon: '💰',
      color: 'bg-yellow-500',
      subtext: 'All time earnings',
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-xl text-gray-600">Loading statistics...</div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">System Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} text-white text-3xl p-3 rounded-lg`}>
                {stat.icon}
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium">{stat.title}</h3>
            <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.subtext}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition">
            📊 Generate Reports
          </button>
          <button className="bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition">
            ✉️ Send Notifications
          </button>
          <button className="bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition">
            ⚙️ System Settings
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <span className="text-2xl">🆕</span>
            <div>
              <p className="font-semibold text-gray-800">New restaurant added</p>
              <p className="text-sm text-gray-600">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <span className="text-2xl">📦</span>
            <div>
              <p className="font-semibold text-gray-800">New order placed</p>
              <p className="text-sm text-gray-600">5 hours ago</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <span className="text-2xl">👤</span>
            <div>
              <p className="font-semibold text-gray-800">New user registered</p>
              <p className="text-sm text-gray-600">1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemStats;