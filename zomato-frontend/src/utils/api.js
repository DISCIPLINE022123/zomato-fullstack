// src/utils/api.js
import axiosInstance from './axiosInstance';

// Auth APIs
export const registerUser = (userData) => axiosInstance.post('/auth/signup', userData);
export const loginUser = (credentials) => axiosInstance.post('/auth/login', credentials);
export const logoutUser = () => axiosInstance.post('/auth/logout');

// Restaurant APIs
export const getAllRestaurants = () => axiosInstance.get('/restaurants');
export const getRestaurantById = (id) => axiosInstance.get(`/restaurants/${id}`);
export const createRestaurant = (data) => axiosInstance.post('/restaurants', data);
export const updateRestaurant = (id, data) => axiosInstance.put(`/restaurants/${id}`, data);
export const deleteRestaurant = (id) => axiosInstance.delete(`/restaurants/${id}`);

// Menu APIs
export const getMenuItems = (restaurantId) => axiosInstance.get(`/restaurants/${restaurantId}/menu`);
export const addMenuItem = (restaurantId, data) => axiosInstance.post(`/restaurants/${restaurantId}/menu`, data);

// Order APIs
export const placeOrder = (orderData) => axiosInstance.post('/orders', orderData);
export const getMyOrders = () => axiosInstance.get('/orders/my');
export const getRestaurantOrders = (restaurantId) => axiosInstance.get(`/orders/restaurant/${restaurantId}`);
export const updateOrderStatus = (orderId, status) => axiosInstance.put(`/orders/${orderId}/status`, { status });

// Owner Request APIs
export const submitOwnerRequest = (data) => axiosInstance.post('/owner-requests/submit', data);
export const getMyOwnerRequest = () => axiosInstance.get('/owner-requests/my-request');
export const getAllOwnerRequests = () => axiosInstance.get('/owner-requests/all');
export const approveOwnerRequest = (requestId, adminComment) => 
  axiosInstance.put(`/owner-requests/${requestId}/approve`, { adminComment });
export const rejectOwnerRequest = (requestId, adminComment) => 
  axiosInstance.put(`/owner-requests/${requestId}/reject`, { adminComment });
export const deleteOwnerRequest = (requestId) => 
  axiosInstance.delete(`/owner-requests/${requestId}`);