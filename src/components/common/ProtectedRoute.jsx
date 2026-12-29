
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

const ROLE_AREA = {
  order_admin: 'orders',
  product_admin: 'products',
  message_admin: 'messages',
  user_admin: 'users',
  finance_admin: 'finance',
  marketing_admin: 'marketing',
};

export const pagesFor = (role) => {
  return AREA_PAGES[ROLE_AREA[role]] || [];
};

export default function ProtectedRoute({
  children,
  requiredRole = null,
  allowedRoles = null,
}) {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const isLoading = useAuthStore(
    (state) => state.isLoading
  );

  const user = useAuthStore(
    (state) => state.user
  );

  const { pathname } = useLocation();

  // Wait for authentication initialization.
  if (isLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          minHeight: '50vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          textAlign: 'center',
        }}
      >
        Checking your session...
      </div>
    );
  }

  // Redirect unauthenticated users.
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/signin"
        replace
        state={{ from: pathname }}
      />
    );
  }

  const role = user?.role;

  const needed =
    requiredRole ||
    (
      allowedRoles &&
      !allowedRoles.includes('user') &&
      (
        allowedRoles.includes('admin')
          ? 'admin'
          : allowedRoles[0]
      )
    );

  // Super admin access.
  if (
    needed === 'super_admin' &&
    role !== 'super_admin'
  ) {
    return <Navigate to="/admin" replace />;
  }

  // Admin and staff access.
  if (needed === 'admin') {
    if (!STAFF.includes(role)) {
      return <Navigate to="/dashboard" replace />;
    }

    if (
      role !== 'admin' &&
      role !== 'super_admin'
    ) {
      const allowed = pagesFor(role);

      const currentPath = pathname.replace(/\/$/, '');

      if (!allowed.includes(currentPath)) {
        return (
          <Navigate
            to={allowed[0] || '/dashboard'}
            replace
          />
        );
      }
    }
  }

  return children;
}
// hjjg