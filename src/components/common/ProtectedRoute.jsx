import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { STAFF } from '../../lib/session';

const AREA_PAGES = {
  orders: ['/admin/orders', '/admin/operations'],
  products: ['/admin/products', '/admin/reviews'],
  messages: ['/admin/messages', '/admin/notifications', '/admin/operations'],
  users: ['/admin/users', '/admin/operations'],
  finance: ['/admin/premium', '/admin/operations'],
  marketing: ['/admin/awards'],
};

const ROLE_AREA = { order_admin: 'orders', product_admin: 'products', message_admin: 'messages',
  user_admin: 'users', finance_admin: 'finance', marketing_admin: 'marketing' };
export const pagesFor = (role) => AREA_PAGES[ROLE_AREA[role]] || [];

export default function ProtectedRoute({ children, requiredRole = null, allowedRoles = null }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const { pathname } = useLocation();
  if (!isAuthenticated) return <Navigate to="/signin" replace state={{ from: pathname }} />;
  const role = user?.role;
  const needed = requiredRole
    || (allowedRoles && !allowedRoles.includes('user') && (allowedRoles.includes('admin') ? 'admin' : allowedRoles[0]));
  if (needed === 'super_admin' && role !== 'super_admin') return <Navigate to="/admin" replace />;
  if (needed === 'admin') {
    if (!STAFF.includes(role)) return <Navigate to="/dashboard" replace />;
    if (role !== 'admin' && role !== 'super_admin') {
      const allowed = pagesFor(role);
      if (!allowed.includes(pathname.replace(/\/$/, ''))) return <Navigate to={allowed[0] || '/dashboard'} replace />;
    }
  }
  return children;
}
