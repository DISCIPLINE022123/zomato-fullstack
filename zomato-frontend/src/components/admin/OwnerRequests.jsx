// src/components/admin/OwnerRequests.jsx
import { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';

const OwnerRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [adminComment, setAdminComment] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axiosInstance.get('/owner-requests/all');
      setRequests(response.data);
    } catch (error) {
      console.error('Failed to fetch requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (requestId) => {
    if (!window.confirm('Are you sure you want to approve this request?')) {
      return;
    }

    setActionLoading(true);
    try {
      await axiosInstance.put(`/owner-requests/${requestId}/approve`, {
        adminComment: adminComment || 'Your application has been approved!',
      });
      alert('Request approved successfully!');
      setSelectedRequest(null);
      setAdminComment('');
      fetchRequests();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to approve request');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async (requestId) => {
    if (!adminComment.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }

    if (!window.confirm('Are you sure you want to reject this request?')) {
      return;
    }

    setActionLoading(true);
    try {
      await axiosInstance.put(`/owner-requests/${requestId}/reject`, {
        adminComment,
      });
      alert('Request rejected');
      setSelectedRequest(null);
      setAdminComment('');
      fetchRequests();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to reject request');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (requestId) => {
    if (!window.confirm('Are you sure you want to delete this request permanently?')) {
      return;
    }

    try {
      await axiosInstance.delete(`/owner-requests/${requestId}`);
      setRequests(requests.filter(r => r._id !== requestId));
      alert('Request deleted successfully');
    } catch (error) {
      alert('Failed to delete request');
    }
  };

  const filteredRequests = requests.filter(r => r.status === filter);

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-xl text-gray-600">Loading requests...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Owner Applications</h2>
          <p className="text-gray-600">Review and manage owner requests</p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'pending'
              ? 'bg-yellow-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ⏳ Pending ({requests.filter(r => r.status === 'pending').length})
        </button>
        <button
          onClick={() => setFilter('approved')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'approved'
              ? 'bg-green-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ✅ Approved ({requests.filter(r => r.status === 'approved').length})
        </button>
        <button
          onClick={() => setFilter('rejected')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'rejected'
              ? 'bg-red-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ❌ Rejected ({requests.filter(r => r.status === 'rejected').length})
        </button>
      </div>

      {/* Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-xl text-gray-600">No {filter} requests found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((request) => (
            <div
              key={request._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-800">
                      {request.restaurantName}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[request.status]}`}>
                      {request.status.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>Applicant:</strong> {request.user?.name} ({request.user?.email})</p>
                    <p><strong>Phone:</strong> {request.ownerPhone}</p>
                    <p><strong>Address:</strong> {request.restaurantAddress}</p>
                    {request.businessLicense && (
                      <p><strong>License:</strong> {request.businessLicense}</p>
                    )}
                    <p><strong>Applied:</strong> {new Date(request.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-1">Reason:</p>
                <p className="text-gray-600">{request.reason}</p>
              </div>

              {request.adminComment && (
                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <p className="text-sm font-semibold text-blue-700 mb-1">Admin Comment:</p>
                  <p className="text-blue-600">{request.adminComment}</p>
                  {request.reviewedBy && (
                    <p className="text-xs text-blue-500 mt-2">
                      Reviewed by: {request.reviewedBy.name}
                    </p>
                  )}
                </div>
              )}

              {request.status === 'pending' && (
                <div className="border-t pt-4">
                  {selectedRequest === request._id ? (
                    <div className="space-y-3">
                      <textarea
                        value={adminComment}
                        onChange={(e) => setAdminComment(e.target.value)}
                        placeholder="Add a comment (optional for approval, required for rejection)"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        rows="3"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(request._id)}
                          disabled={actionLoading}
                          className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                        >
                          ✅ Approve
                        </button>
                        <button
                          onClick={() => handleReject(request._id)}
                          disabled={actionLoading}
                          className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 disabled:bg-gray-400"
                        >
                          ❌ Reject
                        </button>
                        <button
                          onClick={() => {
                            setSelectedRequest(null);
                            setAdminComment('');
                          }}
                          className="px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedRequest(request._id)}
                        className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
                      >
                        📝 Review Application
                      </button>
                    </div>
                  )}
                </div>
              )}

              {request.status !== 'pending' && (
                <div className="border-t pt-4">
                  <button
                    onClick={() => handleDelete(request._id)}
                    className="text-red-600 hover:text-red-700 text-sm font-semibold"
                  >
                    🗑️ Delete Request
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnerRequests;