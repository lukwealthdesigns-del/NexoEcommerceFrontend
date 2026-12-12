

// import React, { useEffect } from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';

// import { useThemeStore } from './store/themeStore';
// import { useAuthStore } from './store/authStore';

// import ProtectedRoute from './components/common/ProtectedRoute';
// import RootLayout from './components/layout/RootLayout';
// import AuthLayout from './components/layout/AuthLayout';
// import AdminLayout from './components/layout/AdminLayout';
// import UserDashboardLayout from './components/layout/UserDashboardLayout';

// // ==============================
// // PUBLIC PAGES
// // ==============================
// import LandingPage from './pages/public/LandingPage';
// import AboutUs from './pages/public/AboutUs';
// import ContactUs from './pages/public/ContactUs';
// import ShopPage from './pages/public/ShopPage';
// import ProductDetailPage from './pages/public/ProductDetailPage';
// import CategoryPage from './pages/public/CategoryPage';
// import CartPage from './pages/public/CartPage';
// import CheckoutPage from './pages/public/CheckoutPage';
// import OrderConfirmation from './pages/public/OrderConfirmation';
// import PublicProfilePage from './pages/public/PublicProfilePage';

// // ==============================
// // AUTH PAGES
// // ==============================
// import SignUp from './pages/auth/SignUp';
// import SignIn from './pages/auth/SignIn';
// import ForgotPassword from './pages/auth/ForgotPassword';
// import VerifyResetOTP from './pages/auth/VerifyResetOTP';
// import ResetPassword from './pages/auth/ResetPassword';
// import VerifyOTP from './pages/auth/VerifyOTP';

// // ==============================
// // USER PAGES
// // ==============================
// import UserDashboard from './pages/user/UserDashboard';
// import UserListings from './pages/user/UserListings';
// import UserMessages from './pages/user/UserMessages';
// import UserOrders from './pages/user/UserOrders';
// import OrderDetails from './pages/user/OrderDetails';
// import UserPremium from './pages/user/UserPremium';
// import UserProfile from './pages/user/UserProfile';
// import UserSales from './pages/user/UserSales';
// import UserSettings from './pages/user/UserSettings';
// import UserWishlist from './pages/user/UserWishlist';
// import UserUploadProduct from './pages/user/UserUploadProduct';
// import UserNotifications from './pages/user/UserNotifications';

// // ==============================
// // ADMIN PAGES
// // ==============================
// import AdminDashboard from './pages/admin/AdminDashboard';
// import AdminAuditLogs from './pages/admin/AdminAuditLogs';
// import AdminOrders from './pages/admin/AdminOrders';
// import AdminPremium from './pages/admin/AdminPremium';
// import AdminProducts from './pages/admin/AdminProducts';
// import AdminReviews from './pages/admin/AdminReviews';
// import AdminSettings from './pages/admin/AdminSettings';
// import AdminUsers from './pages/admin/AdminUsers';
// import AdminAnalytics from './pages/admin/AdminAnalytics';
// import AdminAdmins from './pages/admin/AdminAdmins';
// import AdminMessages from './pages/admin/AdminMessages';
// import AdminNotifications from './pages/admin/AdminNotifications';
// import SuperAdminDashboard from './pages/admin/SuperAdminDashboard';
// import SuperAdminSettings from './pages/admin/SuperAdminSettings';

// // ==============================
// // COMMON COMPONENTS
// // ==============================
// import AIChatWidget from './components/common/AIChatWidget';
// import ScrollToTop from './components/common/ScrollToTop';
// import AdminPopup from './components/common/AdminPopup';
// import AdsCarousel from './components/common/AdsCarousel';

// function App() {
//   const { darkMode } = useThemeStore();
//   const { fetchCurrentUser, isLoading } = useAuthStore();

//   // ==========================================
//   // APPLY DARK / LIGHT THEME
//   // ==========================================
//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
//   }, [darkMode]);

//   // ==========================================
//   // CHECK CURRENT AUTH SESSION
//   // ==========================================
//   useEffect(() => {
//     fetchCurrentUser();
//   }, [fetchCurrentUser]);

//   // ==========================================
//   // INITIAL APPLICATION LOADING SCREEN
//   // ==========================================
//   if (isLoading) {
//     return (
//       <div className="relative min-h-screen min-h-[100dvh] flex items-center justify-center overflow-hidden bg-white">

//         {/* SLIDING BACKGROUND IMAGES */}
//         <div className="absolute inset-0 overflow-hidden">

//           <div className="nexo-loader-slide nexo-slide-one" />
//           <div className="nexo-loader-slide nexo-slide-two" />
//           <div className="nexo-loader-slide nexo-slide-three" />
//           <div className="nexo-loader-slide nexo-slide-four" />

//         </div>

//         {/* WHITE OVERLAY */}
//         <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px]" />

//         {/* SOFT ORANGE GLOW */}
//         <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-orange-300/20 blur-[90px]" />

//         <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-orange-200/20 blur-[90px]" />

//         {/* MAIN LOADING CONTENT */}
//         <div className="relative z-10 flex flex-col items-center text-center px-6">

//           {/* BRAND */}
//           <div className="mb-8">
//             <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
//               Nexo<span className="text-[#E8621A]">leolite</span>
//             </h1>

//             <p className="mt-2 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-gray-500">
//               Shop smarter. Live better.
//             </p>
//           </div>

//           {/* ANIMATED DELIVERY TRUCK */}
//           <div className="relative w-72 max-w-full h-20 mb-5 overflow-hidden">

//             <div className="absolute bottom-3 left-0 right-0 h-1 bg-gray-200 rounded-full" />

//             <div className="nexo-truck absolute bottom-3 flex items-center">

//               <svg
//                 viewBox="0 0 100 55"
//                 className="w-24 h-14 text-[#E8621A]"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 {/* Truck body */}
//                 <path
//                   d="M5 10H61V42H5V10Z"
//                   fill="#E8621A"
//                 />

//                 {/* Truck cabin */}
//                 <path
//                   d="M61 21H78L94 35V42H61V21Z"
//                   fill="#F28B45"
//                 />

//                 {/* Truck window */}
//                 <path
//                   d="M67 25H76L85 35H67V25Z"
//                   fill="#FFFFFF"
//                 />

//                 {/* Cargo highlights */}
//                 <path
//                   d="M12 17H54"
//                   stroke="#FFFFFF"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />

//                 <path
//                   d="M12 23H45"
//                   stroke="#FFFFFF"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />

//                 {/* Wheels */}
//                 <circle cx="25" cy="43" r="7" fill="#333333" />
//                 <circle cx="25" cy="43" r="3" fill="#FFFFFF" />

//                 <circle cx="76" cy="43" r="7" fill="#333333" />
//                 <circle cx="76" cy="43" r="3" fill="#FFFFFF" />
//               </svg>

//             </div>
//           </div>

//           {/* LOADING MESSAGE */}
//           <p className="text-gray-900 font-bold text-base sm:text-lg">
//             Preparing your shopping experience
//           </p>

//           <p className="mt-2 text-sm text-gray-600">
//             Getting everything ready for you...
//           </p>

//           {/* ANIMATED PROGRESS BAR */}
//           <div className="mt-7 w-52 h-2 rounded-full bg-gray-200 overflow-hidden">
//             <div className="nexo-loading-progress h-full w-1/3 rounded-full bg-gradient-to-r from-[#E8621A] to-orange-300" />
//           </div>

//           <p className="mt-3 text-xs text-gray-500">
//             Your next great find is just around the corner.
//           </p>

//         </div>

//         {/* LOADING ANIMATIONS */}
//         <style>{`
//           .nexo-loader-slide {
//             position: absolute;
//             inset: 0;
//             background-size: cover;
//             background-position: center;
//             opacity: 0;
//             transform: scale(1.08);
//             animation: nexoSlideShow 24s infinite;
//           }

//           .nexo-slide-one {
//             background-image: url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920');
//             animation-delay: 0s;
//           }

//           .nexo-slide-two {
//             background-image: url('https://images.unsplash.com/photo-1542838132-92c533004e6d?w=1920');
//             animation-delay: 6s;
//           }

//           .nexo-slide-three {
//             background-image: url('https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920');
//             animation-delay: 12s;
//           }

//           .nexo-slide-four {
//             background-image: url('https://images.unsplash.com/photo-1586880244386-8b3e34c8382c?w=1920');
//             animation-delay: 18s;
//           }

//           @keyframes nexoSlideShow {
//             0% {
//               opacity: 0;
//               transform: scale(1.08);
//             }

//             5% {
//               opacity: 1;
//             }

//             22% {
//               opacity: 1;
//               transform: scale(1);
//             }

//             27% {
//               opacity: 0;
//               transform: scale(1.03);
//             }

//             100% {
//               opacity: 0;
//             }
//           }

//           .nexo-truck {
//             animation: nexoTruckDrive 3s ease-in-out infinite;
//           }

//           @keyframes nexoTruckDrive {
//             0% {
//               transform: translateX(-110px);
//             }

//             45% {
//               transform: translateX(75px);
//             }

//             55% {
//               transform: translateX(75px);
//             }

//             100% {
//               transform: translateX(290px);
//             }
//           }

//           .nexo-loading-progress {
//             animation: nexoProgress 1.8s ease-in-out infinite;
//           }

//           @keyframes nexoProgress {
//             0% {
//               transform: translateX(-120%);
//             }

//             100% {
//               transform: translateX(350%);
//             }
//           }

//           @media (prefers-reduced-motion: reduce) {
//             .nexo-loader-slide,
//             .nexo-truck,
//             .nexo-loading-progress {
//               animation: none !important;
//             }

//             .nexo-slide-one {
//               opacity: 1;
//               transform: none;
//             }
//           }
//         `}</style>

//       </div>
//     );
//   }

//   return (
//     <>
//       {/* ==========================================
//           GLOBAL TOASTER
//       ========================================== */}
//       <Toaster
//         position="top-right"
//         toastOptions={{
//           duration: 4000,

//           style: {
//             background: '#1A1A2E',
//             color: '#FFF5EF',
//             borderRadius: '12px',
//             border: '1px solid #E8621A',
//           },

//           success: {
//             duration: 3000,

//             iconTheme: {
//               primary: '#E8621A',
//               secondary: '#FFF5EF',
//             },
//           },

//           error: {
//             iconTheme: {
//               primary: '#ef4444',
//               secondary: '#FFF5EF',
//             },
//           },
//         }}
//       />

//       {/* ==========================================
//           APPLICATION ROUTES
//       ========================================== */}
//       <Routes>

//         {/* ========================================
//             PUBLIC ROUTES
//         ======================================== */}
//         <Route element={<RootLayout />}>

//           <Route
//             path="/"
//             element={<LandingPage />}
//           />

//           <Route
//             path="/shop"
//             element={<ShopPage />}
//           />

//           <Route
//             path="/product/:id"
//             element={<ProductDetailPage />}
//           />

//           <Route
//             path="/category/:category"
//             element={<CategoryPage />}
//           />

//           <Route
//             path="/about"
//             element={<AboutUs />}
//           />

//           <Route
//             path="/contact"
//             element={<ContactUs />}
//           />

//           <Route
//             path="/cart"
//             element={<CartPage />}
//           />

//           <Route
//             path="/checkout"
//             element={<CheckoutPage />}
//           />

//           <Route
//             path="/order-confirmation/:id"
//             element={<OrderConfirmation />}
//           />

//           <Route
//             path="/profile/:userId"
//             element={<PublicProfilePage />}
//           />

//         </Route>

//         {/* ========================================
//             AUTH ROUTES
//         ======================================== */}
//         <Route element={<AuthLayout />}>

//           <Route
//             path="/signup"
//             element={<SignUp />}
//           />

//           <Route
//             path="/signin"
//             element={<SignIn />}
//           />

//           <Route
//             path="/forgot-password"
//             element={<ForgotPassword />}
//           />

//           <Route
//             path="/verify-reset-otp"
//             element={<VerifyResetOTP />}
//           />

//           <Route
//             path="/reset-password"
//             element={<ResetPassword />}
//           />

//           <Route
//             path="/verify-otp"
//             element={<VerifyOTP />}
//           />

//         </Route>

//         {/* ========================================
//             USER DASHBOARD ROUTES
//         ======================================== */}
//         <Route
//           element={
//             <ProtectedRoute
//               allowedRoles={[
//                 'user',
//                 'admin',
//                 'super_admin',
//               ]}
//             >
//               <UserDashboardLayout />
//             </ProtectedRoute>
//           }
//         >

//           {/* Dashboard */}
//           <Route
//             path="/dashboard"
//             element={<UserDashboard />}
//           />

//           {/* Listings */}
//           <Route
//             path="/dashboard/listings"
//             element={<UserListings />}
//           />

//           {/* Upload Product */}
//           <Route
//             path="/dashboard/upload"
//             element={<UserUploadProduct />}
//           />

//           {/* Notifications */}
//           <Route
//             path="/dashboard/notifications"
//             element={<UserNotifications />}
//           />

//           {/* Messages */}
//           <Route
//             path="/dashboard/messages"
//             element={<UserMessages />}
//           />

//           {/* ======================================
//               ORDERS
//           ====================================== */}

//           {/* My Orders */}
//           <Route
//             path="/dashboard/orders"
//             element={<UserOrders />}
//           />

//           {/* Individual Order Details */}
//           <Route
//             path="/dashboard/orders/:id"
//             element={<OrderDetails />}
//           />

//           {/* Premium */}
//           <Route
//             path="/dashboard/premium"
//             element={<UserPremium />}
//           />

//           {/* Profile */}
//           <Route
//             path="/dashboard/profile"
//             element={<UserProfile />}
//           />

//           {/* Sales */}
//           <Route
//             path="/dashboard/sales"
//             element={<UserSales />}
//           />

//           {/* Settings */}
//           <Route
//             path="/dashboard/settings"
//             element={<UserSettings />}
//           />

//           {/* Wishlist */}
//           <Route
//             path="/dashboard/wishlist"
//             element={<UserWishlist />}
//           />

//         </Route>

//         {/* ========================================
//             ADMIN ROUTES
//         ======================================== */}
//         <Route
//           element={
//             <ProtectedRoute
//               allowedRoles={[
//                 'admin',
//                 'super_admin',
//               ]}
//             >
//               <AdminLayout />
//             </ProtectedRoute>
//           }
//         >

//           <Route
//             path="/admin"
//             element={<AdminDashboard />}
//           />

//           <Route
//             path="/admin/users"
//             element={<AdminUsers />}
//           />

//           <Route
//             path="/admin/products"
//             element={<AdminProducts />}
//           />

//           <Route
//             path="/admin/orders"
//             element={<AdminOrders />}
//           />

//           <Route
//             path="/admin/reviews"
//             element={<AdminReviews />}
//           />

//           <Route
//             path="/admin/premium"
//             element={<AdminPremium />}
//           />

//           <Route
//             path="/admin/analytics"
//             element={<AdminAnalytics />}
//           />

//           <Route
//             path="/admin/admins"
//             element={<AdminAdmins />}
//           />

//           <Route
//             path="/admin/messages"
//             element={<AdminMessages />}
//           />

//           <Route
//             path="/admin/notifications"
//             element={<AdminNotifications />}
//           />

//           <Route
//             path="/admin/audit-logs"
//             element={<AdminAuditLogs />}
//           />

//           <Route
//             path="/admin/settings"
//             element={<AdminSettings />}
//           />

//         </Route>

//         {/* ========================================
//             SUPER ADMIN ROUTES
//         ======================================== */}
//         <Route
//           element={
//             <ProtectedRoute
//               allowedRoles={['super_admin']}
//             >
//               <AdminLayout />
//             </ProtectedRoute>
//           }
//         >

//           <Route
//             path="/super-admin/dashboard"
//             element={<SuperAdminDashboard />}
//           />

//           <Route
//             path="/super-admin/settings"
//             element={<SuperAdminSettings />}
//           />

//         </Route>

//         {/* ========================================
//             CATCH-ALL
//         ======================================== */}
//         <Route
//           path="*"
//           element={<Navigate to="/" replace />}
//         />

//       </Routes>

//       {/* ==========================================
//           GLOBAL COMPONENTS
//       ========================================== */}
//       <AdsCarousel />
//       <AIChatWidget />
//       <AdminPopup />
//       <ScrollToTop />
//     </>
//   );
// }

// export default App;

import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { useThemeStore } from './store/themeStore';
import { useAuthStore } from './store/authStore';

import ProtectedRoute from './components/common/ProtectedRoute';
import RootLayout from './components/layout/RootLayout';
import AuthLayout from './components/layout/AuthLayout';
import AdminLayout from './components/layout/AdminLayout';
import UserDashboardLayout from './components/layout/UserDashboardLayout';

// ==============================
// PUBLIC PAGES
// ==============================
import LandingPage from './pages/public/LandingPage';
import AboutUs from './pages/public/AboutUs';
import ContactUs from './pages/public/ContactUs';
import ShopPage from './pages/public/ShopPage';
import ProductDetailPage from './pages/public/ProductDetailPage';
import CategoryPage from './pages/public/CategoryPage';
import CartPage from './pages/public/CartPage';
import CheckoutPage from './pages/public/CheckoutPage';
import OrderConfirmation from './pages/public/OrderConfirmation';
import PublicProfilePage from './pages/public/PublicProfilePage';

// ==============================
// AUTH PAGES
// ==============================
import SignUp from './pages/auth/SignUp';
import SignIn from './pages/auth/SignIn';
import ForgotPassword from './pages/auth/ForgotPassword';
import VerifyResetOTP from './pages/auth/VerifyResetOTP';
import ResetPassword from './pages/auth/ResetPassword';
import VerifyOTP from './pages/auth/VerifyOTP';

// ==============================
// USER PAGES
// ==============================
import UserDashboard from './pages/user/UserDashboard';
import UserListings from './pages/user/UserListings';
import UserMessages from './pages/user/UserMessages';
import UserOrders from './pages/user/UserOrders';
import OrderDetails from './pages/user/OrderDetails';
import UserPremium from './pages/user/UserPremium';
import UserProfile from './pages/user/UserProfile';
import UserSales from './pages/user/UserSales';
import UserSettings from './pages/user/UserSettings';
import UserWishlist from './pages/user/UserWishlist';
import UserUploadProduct from './pages/user/UserUploadProduct';
import UserNotifications from './pages/user/UserNotifications';

// ==============================
// ADMIN PAGES
// ==============================
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminAuditLogs from './pages/admin/AdminAuditLogs';
import AdminOrders from './pages/admin/AdminOrders';
import AdminPremium from './pages/admin/AdminPremium';
import AdminProducts from './pages/admin/AdminProducts';
import AdminReviews from './pages/admin/AdminReviews';
import AdminSettings from './pages/admin/AdminSettings';
import AdminUsers from './pages/admin/AdminUsers';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminAdmins from './pages/admin/AdminAdmins';
import AdminMessages from './pages/admin/AdminMessages';
import AdminNotifications from './pages/admin/AdminNotifications';
import SuperAdminDashboard from './pages/admin/SuperAdminDashboard';
import SuperAdminSettings from './pages/admin/SuperAdminSettings';

// ==============================
// COMMON COMPONENTS
// ==============================
import AIChatWidget from './components/common/AIChatWidget';
import ScrollToTop from './components/common/ScrollToTop';
import AdminPopup from './components/common/AdminPopup';
import AdsCarousel from './components/common/AdsCarousel';

function App() {
  const { darkMode } = useThemeStore();
  const { fetchCurrentUser, isLoading } = useAuthStore();

  // ==========================================
  // APPLY DARK / LIGHT THEME
  // ==========================================
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // ==========================================
  // CHECK CURRENT AUTH SESSION
  // ==========================================
  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  // ==========================================
  // INITIAL APPLICATION LOADING SCREEN
  // ==========================================
  if (isLoading) {
    return (
      <div className="relative min-h-screen min-h-[100dvh] flex items-center justify-center overflow-hidden bg-white">

        {/* SLIDING BACKGROUND IMAGES */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="nexo-loader-slide nexo-slide-one" />
          <div className="nexo-loader-slide nexo-slide-two" />
          <div className="nexo-loader-slide nexo-slide-three" />
          <div className="nexo-loader-slide nexo-slide-four" />
        </div>

        {/* WHITE OVERLAY */}
        <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px]" />

        {/* SOFT ORANGE GLOW */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-orange-300/20 blur-[90px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-orange-200/20 blur-[90px]" />

        {/* MAIN LOADING CONTENT */}
        <div className="relative z-10 flex flex-col items-center text-center px-6">

          {/* BRAND */}
          <div className="mb-8">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
              Nexo<span className="text-[#E8621A]">leolite</span>
            </h1>

            <p className="mt-2 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-gray-500">
              Shop smarter. Live better.
            </p>
          </div>

          {/* ANIMATED DELIVERY TRUCK */}
          <div className="relative w-72 max-w-full h-20 mb-5 overflow-hidden">
            <div className="absolute bottom-3 left-0 right-0 h-1 bg-gray-200 rounded-full" />

            <div className="nexo-truck absolute bottom-3 flex items-center">
              <svg
                viewBox="0 0 100 55"
                className="w-24 h-14 text-[#E8621A]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Truck body */}
                <path
                  d="M5 10H61V42H5V10Z"
                  fill="#E8621A"
                />

                {/* Truck cabin */}
                <path
                  d="M61 21H78L94 35V42H61V21Z"
                  fill="#F28B45"
                />

                {/* Truck window */}
                <path
                  d="M67 25H76L85 35H67V25Z"
                  fill="#FFFFFF"
                />

                {/* Cargo highlights */}
                <path
                  d="M12 17H54"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <path
                  d="M12 23H45"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Wheels */}
                <circle cx="25" cy="43" r="7" fill="#333333" />
                <circle cx="25" cy="43" r="3" fill="#FFFFFF" />

                <circle cx="76" cy="43" r="7" fill="#333333" />
                <circle cx="76" cy="43" r="3" fill="#FFFFFF" />
              </svg>
            </div>
          </div>

          {/* LOADING MESSAGE */}
          <p className="text-gray-900 font-bold text-base sm:text-lg">
            Preparing your shopping experience
          </p>

          <p className="mt-2 text-sm text-gray-600">
            Getting everything ready for you...
          </p>

          {/* ANIMATED PROGRESS BAR */}
          <div className="mt-7 w-52 h-2 rounded-full bg-gray-200 overflow-hidden">
            <div className="nexo-loading-progress h-full w-1/3 rounded-full bg-gradient-to-r from-[#E8621A] to-orange-300" />
          </div>

          <p className="mt-3 text-xs text-gray-500">
            Your next great find is just around the corner.
          </p>
        </div>

        {/* LOADING ANIMATIONS */}
        <style>{`
          .nexo-loader-slide {
            position: absolute;
            inset: 0;
            background-size: cover;
            background-position: center;
            opacity: 0;
            transform: scale(1.08);
            animation: nexoSlideShow 24s infinite;
          }

          .nexo-slide-one {
            background-image: url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920');
            animation-delay: 0s;
          }

          .nexo-slide-two {
            background-image: url('https://images.unsplash.com/photo-1542838132-92c533004e6d?w=1920');
            animation-delay: 6s;
          }

          .nexo-slide-three {
            background-image: url('https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920');
            animation-delay: 12s;
          }

          .nexo-slide-four {
            background-image: url('https://images.unsplash.com/photo-1586880244386-8b3e34c8382c?w=1920');
            animation-delay: 18s;
          }

          @keyframes nexoSlideShow {
            0% {
              opacity: 0;
              transform: scale(1.08);
            }

            5% {
              opacity: 1;
            }

            22% {
              opacity: 1;
              transform: scale(1);
            }

            27% {
              opacity: 0;
              transform: scale(1.03);
            }

            100% {
              opacity: 0;
            }
          }

          .nexo-truck {
            animation: nexoTruckDrive 3s ease-in-out infinite;
          }

          @keyframes nexoTruckDrive {
            0% {
              transform: translateX(-110px);
            }

            45% {
              transform: translateX(75px);
            }

            55% {
              transform: translateX(75px);
            }

            100% {
              transform: translateX(290px);
            }
          }

          .nexo-loading-progress {
            animation: nexoProgress 1.8s ease-in-out infinite;
          }

          @keyframes nexoProgress {
            0% {
              transform: translateX(-120%);
            }

            100% {
              transform: translateX(350%);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .nexo-loader-slide,
            .nexo-truck,
            .nexo-loading-progress {
              animation: none !important;
            }

            .nexo-slide-one {
              opacity: 1;
              transform: none;
            }
          }
        `}</style>
      </div>
    );
  }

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
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
          <Route path="/profile/:userId" element={<PublicProfilePage />} />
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

      {/* ==========================================
          GLOBAL COMPONENTS
      ========================================== */}
      <AdsCarousel />
      <AIChatWidget />
      <AdminPopup />
      <ScrollToTop />
    </>
  );
}

export default App;

