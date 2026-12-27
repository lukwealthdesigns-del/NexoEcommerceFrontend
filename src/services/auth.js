import api from './api';

export const authService = {
  signUp: async (userData) => (await api.post('/auth/signup', userData)).data,
  verifyOTP: async (email, otp) => (await api.post('/auth/verify-otp', { email, otp })).data,
  resendOTP: async (email) => (await api.post('/auth/resend-otp', { email })).data,
  verifyResetOTP: async (email, otp) => (await api.post('/auth/verify-reset-otp', { email, otp })).data,
  forgotPassword: async (email) => (await api.post('/auth/forgot-password', { email })).data,
  resetPassword: async (token, newPassword) =>
    (await api.post('/auth/reset-password', { token, new_password: newPassword })).data,
  changePassword: async (currentPassword, newPassword) =>
    (await api.post('/auth/change-password', { current_password: currentPassword, new_password: newPassword })).data,
};
