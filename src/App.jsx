import SplashScreen from './components/common/SplashScreen';
import DialogHost from './components/ui/DialogHost';
import PageSkeleton from './components/ui/PageSkeleton';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { useThemeStore } from './store/themeStore';
import { useAuthStore } from './store/authStore';

import ProtectedRoute from './components/common/ProtectedRoute';
import RootLayout from './components/layout/RootLayout';
import AuthLayout from './components/layout/AuthLayout';
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'));
const UserDashboardLayout = lazy(() => import('./components/layout/UserDashboardLayout'));

const LandingPage = lazy(() => import('./pages/public/LandingPage'));
const AboutUs = lazy(() => import('./pages/public/AboutUs'));
const ContactUs = lazy(() => import('./pages/public/ContactUs'));
const ShopPage = lazy(() => import('./pages/public/ShopPage'));
const ProductDetailPage = lazy(() => import('./pages/public/ProductDetailPage'));
const CategoryPage = lazy(() => import('./pages/public/CategoryPage'));
const CartPage = lazy(() => import('./pages/public/CartPage'));
const CheckoutPage = lazy(() => import('./pages/public/CheckoutPage'));
const OrderConfirmation = lazy(() => import('./pages/public/OrderConfirmation'));
const PublicProfilePage = lazy(() => import('./pages/public/PublicProfilePage'));
const AwardTransparency = lazy(() => import('./pages/public/AwardTransparency'));

const SignUp = lazy(() => import('./pages/auth/SignUp'));
const GoogleCallback = lazy(() => import('./pages/auth/GoogleCallback'));
const SignIn = lazy(() => import('./pages/auth/SignIn'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const VerifyResetOTP = lazy(() => import('./pages/auth/VerifyResetOTP'));
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword'));
const VerifyOTP = lazy(() => import('./pages/auth/VerifyOTP'));

const UserDashboard = lazy(() => import('./pages/user/UserDashboard'));
const UserListings = lazy(() => import('./pages/user/UserListings'));
const UserMessages = lazy(() => import('./pages/user/UserMessages'));
const UserOrders = lazy(() => import('./pages/user/UserOrders'));
const OrderDetails = lazy(() => import('./pages/user/OrderDetails'));
const UserPremium = lazy(() => import('./pages/user/UserPremium'));
const PremiumPaymentSuccess = lazy(() => import('./pages/user/PremiumPaymentSuccess'));
const UserProfile = lazy(() => import('./pages/user/UserProfile'));
const UserSales = lazy(() => import('./pages/user/UserSales'));
const UserSettings = lazy(() => import('./pages/user/UserSettings'));
const UserWishlist = lazy(() => import('./pages/user/UserWishlist'));
const UserUploadProduct = lazy(() => import('./pages/user/UserUploadProduct'));
const UserNotifications = lazy(() => import('./pages/user/UserNotifications'));

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminAuditLogs = lazy(() => import('./pages/admin/AdminAuditLogs'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));
const AdminPremium = lazy(() => import('./pages/admin/AdminPremium'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'));
const AdminReviews = lazy(() => import('./pages/admin/AdminReviews'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'));
const AdminAdmins = lazy(() => import('./pages/admin/AdminAdmins'));
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages'));
const AdminNotifications = lazy(() => import('./pages/admin/AdminNotifications'));
const SuperAdminDashboard = lazy(() => import('./pages/admin/SuperAdminDashboard'));
const SuperAdminSettings = lazy(() => import('./pages/admin/SuperAdminSettings'));

const AIChatWidget = lazy(() => import('./components/common/AIChatWidget'));
import ScrollToTop from './components/common/ScrollToTop';
const AdminPopup = lazy(() => import('./components/common/AdminPopup'));
const AdsCarousel = lazy(() => import('./components/common/AdsCarousel'));

const Legal = lazy(() => import('./pages/legal/Legal'));
const PrivacySettings = lazy(() => import('./pages/legal/PrivacySettings'));
const Unsubscribe = lazy(() => import('./pages/legal/PrivacySettings').then((m) => ({ default: m.Unsubscribe })));
const AdminAwards = lazy(() => import('./pages/admin/AdminAwards'));
const AdminOperations = lazy(() => import('./pages/admin/AdminOperations'));
const CookieBanner = lazy(() => import('./components/site/CookieBanner'));


function App() {
  const { darkMode } = useThemeStore();
  const fetchCurrentUser = useAuthStore((state) => state.fetchCurrentUser);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const [booting, setBooting] = useState(true);
  useEffect(() => {
    /* The opening screen stays long enough to be seen on the first visit of a session. */
    const seen = sessionStorage.getItem('splash_seen');
    const pause = new Promise((resolve) => setTimeout(resolve, seen ? 0 : 2200));
    Promise.allSettled([fetchCurrentUser(), pause]).then(() => {
      sessionStorage.setItem('splash_seen', '1');
      setBooting(false);
    });
  }, [fetchCurrentUser]);



  if (booting) return <SplashScreen />;

  return (
    <>
      {/* ==========================================
          GLOBAL TOASTER
      ========================================== */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,

          style: {
            background: '#1A1A2E',
            color: '#FFF5EF',
            borderRadius: '12px',
            border: '1px solid #E8621A',
          },

          success: {
            duration: 3000,

            iconTheme: {
              primary: '#E8621A',
              secondary: '#FFF5EF',
            },
          },

          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#FFF5EF',
            },
          },
        }}
      />

      {/* ==========================================
          APPLICATION ROUTES
      ========================================== */}
      <Suspense fallback={<PageSkeleton />}>
      <Routes>

        {/* ========================================
            PUBLIC ROUTES
        ======================================== */}
        <Route element={<RootLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/terms" element={<Legal />} />
          <Route path="/privacy" element={<Legal />} />
          <Route path="/refunds" element={<Legal />} />
          <Route path="/cookies" element={<Legal />} />
          <Route path="/subprocessors" element={<Legal />} />
          <Route path="/copyright" element={<Legal />} />
          <Route path="/faq" element={<Legal />} />
          <Route path="/sitemap" element={<Legal />} />
          <Route path="/privacy-settings" element={<PrivacySettings />} />
          <Route path="/unsubscribe/:token" element={<Unsubscribe />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
          <Route path="/profile/:userId" element={<PublicProfilePage />} />
          <Route path="/awards/transparency" element={<AwardTransparency />} />
        </Route>

        {/* ========================================
            AUTH ROUTES
        ======================================== */}
        <Route element={<AuthLayout />}>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-reset-otp" element={<VerifyResetOTP />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/google-callback" element={<GoogleCallback />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
        </Route>

        {/* ========================================
            USER DASHBOARD ROUTES
        ======================================== */}
        <Route
          element={
            <ProtectedRoute
              allowedRoles={[
                'user',
                'admin',
                'super_admin',
              ]}
            >
              <UserDashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={<UserDashboard />}
          />

          {/* Listings */}
          <Route
            path="/dashboard/listings"
            element={<UserListings />}
          />

          {/* Upload Product */}
          <Route
            path="/dashboard/upload"
            element={<UserUploadProduct />}
          />

          {/* Edit Product - Approved and Unapproved Listings */}
          <Route
            path="/dashboard/listings/edit/:id"
            element={<UserUploadProduct />}
          />

          {/* Notifications */}
          <Route
            path="/dashboard/notifications"
            element={<UserNotifications />}
          />

          {/* Messages */}
          <Route
            path="/dashboard/messages"
            element={<UserMessages />}
          />

          {/* Orders */}
          <Route
            path="/dashboard/orders"
            element={<UserOrders />}
          />

          {/* Individual Order Details */}
          <Route
            path="/dashboard/orders/:id"
            element={<OrderDetails />}
          />

          {/* Premium */}
          <Route
            path="/dashboard/premium"
            element={<UserPremium />}
          />
          <Route
            path="/dashboard/premium/success"
            element={<PremiumPaymentSuccess />}
          />

          {/* Profile */}
          <Route
            path="/dashboard/profile"
            element={<UserProfile />}
          />

          {/* Sales */}
          <Route
            path="/dashboard/sales"
            element={<UserSales />}
          />

          {/* Settings */}
          <Route
            path="/dashboard/settings"
            element={<UserSettings />}
          />

          {/* Wishlist */}
          <Route
            path="/dashboard/wishlist"
            element={<UserWishlist />}
          />
        </Route>

        {/* ========================================
            ADMIN ROUTES
        ======================================== */}
        <Route
          element={
            <ProtectedRoute
              allowedRoles={[
                'admin',
                'super_admin',
              ]}
            >
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/awards" element={<AdminAwards />} />
          <Route path="/admin/operations" element={<AdminOperations />} />
          <Route path="/admin/reviews" element={<AdminReviews />} />
          <Route path="/admin/premium" element={<AdminPremium />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/admins" element={<AdminAdmins />} />
          <Route path="/admin/messages" element={<AdminMessages />} />
          <Route path="/admin/notifications" element={<AdminNotifications />} />
          <Route path="/admin/audit-logs" element={<AdminAuditLogs />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>

        {/* ========================================
            SUPER ADMIN ROUTES
        ======================================== */}
        <Route
          element={
            <ProtectedRoute
              allowedRoles={['super_admin']}
            >
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/super-admin/dashboard"
            element={<SuperAdminDashboard />}
          />

          <Route
            path="/super-admin/settings"
            element={<SuperAdminSettings />}
          />
        </Route>

        {/* ========================================
            CATCH-ALL
        ======================================== */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
      </Suspense>
      <DialogHost />
      <Suspense fallback={null}>
        <CookieBanner />
      </Suspense>

      {/* ==========================================
          GLOBAL COMPONENTS
      ========================================== */}
      <Suspense fallback={null}><AdsCarousel /></Suspense>
      <Suspense fallback={null}><AIChatWidget /></Suspense>
      <Suspense fallback={null}><AdminPopup /></Suspense>
      <ScrollToTop />
    </>
  );
}

export default App;
