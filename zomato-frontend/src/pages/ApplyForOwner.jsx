// src/pages/ApplyForOwner.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../utils/axiosInstance';

const ApplyForOwner = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    restaurantName: '',
    restaurantAddress: '',
    ownerPhone: user?.phone || '',
    businessLicense: '',
    reason: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [existingRequest, setExistingRequest] = useState(null);
  const [checkingRequest, setCheckingRequest] = useState(true);

  useEffect(() => {
    if (user?.role === 'owner') {
      alert('You are already an owner!');
      navigate('/owner-dashboard');
      return;
    }
    
    checkExistingRequest();
  }, [user]);

  const checkExistingRequest = async () => {
    try {
      const response = await axiosInstance.get('/owner-requests/my-request');
      setExistingRequest(response.data);
    } catch (error) {
      // No existing request - that's fine
      setExistingRequest(null);
    } finally {
      setCheckingRequest(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axiosInstance.post('/owner-requests/submit', formData);
      alert('Application submitted successfully! Please wait for admin approval.');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  if (checkingRequest) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Checking your application status...</div>
      </div>
    );
  }

  // Show existing request status
  if (existingRequest) {
    const statusColors = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      approved: 'bg-green-100 text-green-800 border-green-300',
      rejected: 'bg-red-100 text-red-800 border-red-300',
    };

    const statusIcons = {
      pending: '⏳',
      approved: '✅',
      rejected: '❌',
    };

    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Your Owner Application Status
            </h2>

            <div className={`border-2 rounded-lg p-6 mb-6 ${statusColors[existingRequest.status]}`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{statusIcons[existingRequest.status]}</span>
                <span className="text-xl font-bold capitalize">{existingRequest.status}</span>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold">Restaurant Name:</p>
                  <p className="text-lg">{existingRequest.restaurantName}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">Address:</p>
                  <p>{existingRequest.restaurantAddress}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">Submitted On:</p>
                  <p>{new Date(existingRequest.createdAt).toLocaleDateString()}</p>
                </div>

                {existingRequest.adminComment && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm font-semibold">Admin Comment:</p>
                    <p className="italic">{existingRequest.adminComment}</p>
                  </div>
                )}
              </div>
            </div>

            {existingRequest.status === 'pending' && (
              <div className="text-center text-gray-600">
                <p>⏳ Your application is under review.</p>
                <p className="text-sm mt-2">We'll notify you once it's processed.</p>
              </div>
            )}

            {existingRequest.status === 'approved' && (
              <div className="text-center">
                <p className="text-green-600 font-semibold mb-4">
                  🎉 Congratulations! You are now an owner!
                </p>
                <button
                  onClick={() => {
                    window.location.reload(); // Refresh to update role
                    navigate('/owner-dashboard');
                  }}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
                >
                  Go to Owner Dashboard
                </button>
              </div>
            )}

            {existingRequest.status === 'rejected' && (
              <div className="text-center">
                <p className="text-red-600 mb-4">
                  Your application was not approved. Please review admin comments above.
                </p>
                <button
                  onClick={() => navigate('/')}
                  className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700"
                >
                  Back to Home
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Application form
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              🏪 Apply to Become a Restaurant Owner
            </h2>
            <p className="text-gray-600">
              Fill out this form to list your restaurant on our platform
            </p>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Restaurant Name *
              </label>
              <input
                type="text"
                name="restaurantName"
                value={formData.restaurantName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                placeholder="Enter your restaurant name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Restaurant Address *
              </label>
              <textarea
                name="restaurantAddress"
                value={formData.restaurantAddress}
                onChange={handleChange}
                required
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                placeholder="Enter complete address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Phone *
              </label>
              <input
                type="tel"
                name="ownerPhone"
                value={formData.ownerPhone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                placeholder="Your phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Business License Number (Optional)
              </label>
              <input
                type="text"
                name="businessLicense"
                value={formData.businessLicense}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                placeholder="Enter license number if available"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Why do you want to list your restaurant? *
              </label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                placeholder="Tell us about your restaurant and why you want to join..."
              />
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition disabled:bg-gray-400 font-semibold"
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyForOwner;