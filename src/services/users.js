import api from './api';

export const followUser = async (userId) => {
  const response = await api.post(`/users/${userId}/follow`);
  return response.data;
};

export const unfollowUser = async (userId) => {
  const response = await api.delete(`/users/${userId}/follow`);
  return response.data;
};

export const checkFollowStatus = async (userId) => {
  const response = await api.get(`/users/${userId}/follow-status`);
  return response.data;
};

export const getFollowers = async (userId, params = {}) => {
  const response = await api.get(`/users/${userId}/followers`, { params });
  return response.data;
};

export const getFollowing = async (userId, params = {}) => {
  const response = await api.get(`/users/${userId}/following`, { params });
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get('/users/me');
  return response.data;
};

export const updateProfile = async (data) => {
  const response = await api.put('/users/me', data);
  return response.data;
};

export const uploadAvatar = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/users/me/avatar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const deleteAvatar = async () => {
  const response = await api.delete('/users/me/avatar');
  return response.data;
};

export const uploadCover = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/users/me/cover', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const deleteCover = async () => {
  const response = await api.delete('/users/me/cover');
  return response.data;
};

export const changePassword = async (currentPassword, newPassword, confirmPassword) => {
  const response = await api.post('/users/me/change-password', null, {
    params: {
      current_password: currentPassword,
      new_password: newPassword,
      confirm_password: confirmPassword
    }
  });
  return response.data;
};

export const getMyProducts = async (params = {}) => {
  try {
    const response = await api.get('/products/users/me/products', { params });
    return response.data;
  } catch (error) {
    console.error('Failed to get user products:', error);
    return { pending: [], approved: [], rejected: [] };
  }
};

export const getMyOrders = async (params = {}) => {
  const response = await api.get('/users/me/orders', { params });
  return response.data;
};

export const getMySales = async (params = {}) => {
  const response = await api.get('/users/me/sales', { params });
  return response.data;
};

export const getUserStats = async () => {
  const response = await api.get('/users/me/stats');
  return response.data;
};

export const getLikedProducts = async () => {
  try {
    const response = await api.get('/users/me/likes');
    return response.data;
  } catch (error) {
    console.error('Failed to get liked products:', error);
    return [];
  }
};

export const getWishlist = async () => {
  try {
    const response = await api.get('/wishlist/');
    return response.data;
  } catch (error) {
    console.error('Failed to get wishlist:', error);
    return [];
  }
};

export const addToWishlist = async (productId) => {
  const response = await api.post(`/wishlist/add/${productId}`);
  return response.data;
};

export const removeFromWishlist = async (productId) => {
  const response = await api.delete(`/wishlist/remove/${productId}`);
  return response.data;
};

export const checkWishlistStatus = async (productId) => {
  try {
    const response = await api.get(`/wishlist/check/${productId}`);
    return response.data.is_saved;
  } catch (error) {
    return false;
  }
};

export const getPublicProfile = async (userId) => {
  const response = await api.get(`/users/${userId}`);
  return response.data;
};

export const getUserProducts = async (userId, params = {}) => {
  const response = await api.get(`/users/${userId}/products`, { params });
  return response.data;
};

export const searchUsers = async (query) => {
  const response = await api.get('/users/search', { 
    params: { q: query, limit: 20 }
  });
  return response.data;
};

export const requestSellerVerification = async () => {
  const response = await api.post('/users/me/verify-seller');
  return response.data;
};

export const usersService = {
  followUser,
  unfollowUser,
  checkFollowStatus,
  getFollowers,
  getFollowing,

  getProfile,
  updateProfile,
  uploadAvatar,
  deleteAvatar,
  uploadCover,
  deleteCover,
  changePassword,

  getMyProducts,
  getMyOrders,
  getMySales,
  getUserStats,

  getLikedProducts,

  getWishlist,
  addToWishlist,
  removeFromWishlist,
  checkWishlistStatus,

  getPublicProfile,
  getUserProducts,

  searchUsers,

  requestSellerVerification,
};

export default usersService;
