import { useAuthStore } from '../store/authStore';
import { tokens } from './tokens';

export const STAFF = ['super_admin', 'admin', 'order_admin', 'product_admin', 'message_admin', 'user_admin',
  'finance_admin', 'marketing_admin'];

export const completeSignIn = (data, navigate, from) => {
  tokens.set(data.access_token);
  useAuthStore.getState().setUser(data.user);
  useAuthStore.setState({ isAuthenticated: true });
  const staff = STAFF.includes(data.user.role);
  navigate(data.user.role === 'super_admin' ? '/super-admin/dashboard' : staff ? '/admin' : from || '/dashboard', { replace: true });
};
