// src/components/admin/AllOrders.jsx
import { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';

const AllOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axiosInstance.get('/orders/all');
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    preparing: 'bg-blue-100 text-blue-800',
    'out for delivery': 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-xl text-gray-600">Loading orders...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">All Orders</h2>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'all'
              ? 'bg-purple-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All ({orders.length})
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'pending'
              ? 'bg-yellow-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ⏳ Pending ({orders.filter(o => o.status === 'pending').length})
        </button>
        <button
          onClick={() => setFilter('preparing')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'preparing'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          👨‍🍳 Preparing ({orders.filter(o => o.status === 'preparing').length})
        </button>
        <button
          onClick={() => setFilter('out for delivery')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'out for delivery'
              ? 'bg-purple-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          🚚 Out for Delivery ({orders.filter(o => o.status === 'out for delivery').length})
        </button>
        <button
          onClick={() => setFilter('delivered')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'delivered'
              ? 'bg-green-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ✅ Delivered ({orders.filter(o => o.status === 'delivered').length})
        </button>
        <button
          onClick={() => setFilter('cancelled')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'cancelled'
              ? 'bg-red-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ❌ Cancelled ({orders.filter(o => o.status === 'cancelled').length})
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-xl text-gray-600">No {filter === 'all' ? '' : filter} orders found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    Order #{order._id.slice(-6)}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    statusColors[order.status]
                  }`}
                >
                  {order.status.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">
                    <strong>Customer:</strong> {order.user?.name || 'N/A'}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Phone:</strong> {order.phone}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Address:</strong> {order.deliveryAddress}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    <strong>Restaurant:</strong> {order.restaurant?.name || 'N/A'}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Payment:</strong> {order.paymentMethod}
                  </p>
                  <p className="text-lg font-bold text-green-600 mt-2">
                    Total: ₹{order.totalAmount}
                  </p>
                </div>
              </div>

              <div className="border-t pt-3">
                <p className="text-sm font-semibold text-gray-700 mb-2">Items:</p>
                <div className="space-y-1">
                  {order.items?.map((item, idx) => (
                    <p key={idx} className="text-sm text-gray-600">
                      • {item.menuItem?.name || 'Item'} x {item.quantity}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllOrders;