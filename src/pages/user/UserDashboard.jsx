// // src/pages/dashboard/UserDashboard.jsx
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   Package,
//   ShoppingBag,
//   Heart,
//   MessageCircle,
//   TrendingUp,
//   DollarSign,
//   Star,
//   Eye,
//   Camera,
//   ChevronRight,
//   Users,
//   Clock,
//   CheckCircle,
//   Settings,
//   LogOut,
//   Crown,
//   Zap,
//   Rocket,
//   Gem,
//   Grid,
//   Bookmark,
//   Home,
//   Upload,
// } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';
// import { productsService } from '../../services/products';
// import { ordersService } from '../../services/orders';
// import api from '../../services/api';
// import {
//   formatCurrency,
//   formatRelativeTime,
//   formatNumber,
// } from '../../utils/formatters';

// const UserDashboard = () => {
//   const { user, logout } = useAuthStore();

//   const [stats, setStats] = useState({
//     totalProducts: 0,
//     totalOrders: 0,
//     totalSales: 0,
//     totalEarnings: 0,
//     totalFollowers: 0,
//     totalFollowing: 0,
//     totalMessages: 0,
//     totalWishlist: 0,
//   });

//   const [recentOrders, setRecentOrders] = useState([]);
//   const [recentProducts, setRecentProducts] = useState([]);
//   const [activeTab, setActiveTab] = useState('overview');
//   const [loading, setLoading] = useState(true);
//   const [productsGrid, setProductsGrid] = useState([]);
//   const [imageErrors, setImageErrors] = useState({});

//   useEffect(() => {
//     loadDashboardData();
//     loadProductsGrid();
//   }, []);

//   const loadDashboardData = async () => {
//     setLoading(true);

//     try {
//       // Fetch dashboard stats from our new endpoint
//       const statsResponse = await api.get('/dashboard/stats');

//       if (statsResponse.data.success) {
//         const data = statsResponse.data.data;

//         setStats({
//           totalProducts: data.products || 0,
//           totalOrders: data.orders || 0,
//           totalSales: data.sales || 0,
//           totalEarnings: data.earnings || 0,
//           totalFollowers: data.followers || 0,
//           totalFollowing: data.following || 0,
//           totalMessages: data.messages || 0,
//           totalWishlist: data.wishlist || 0,
//         });
//       }

//       // Fetch recent orders
//       try {
//         const ordersResponse =
//           await ordersService.getMyOrders({
//             limit: 5,
//           });

//         setRecentOrders(ordersResponse.data || []);
//       } catch (error) {
//         console.error(
//           'Failed to load orders:',
//           error
//         );

//         setRecentOrders([]);
//       }

//       // Fetch recent products
//       try {
//         const productsResponse =
//           await productsService.getProducts({
//             seller_id: user?.id,
//             limit: 6,
//           });

//         setRecentProducts(
//           productsResponse.data || []
//         );
//       } catch (error) {
//         console.error(
//           'Failed to load products:',
//           error
//         );

//         setRecentProducts([]);
//       }
//     } catch (error) {
//       console.error(
//         'Failed to load dashboard data:',
//         error
//       );

//       // Fallback to individual API calls
//       await loadFallbackData();
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadFallbackData = async () => {
//     try {
//       // Fallback: Get product count
//       const products =
//         await productsService.getMyProducts();

//       const allProducts = [
//         ...(products.approved || []),
//         ...(products.pending || []),
//         ...(products.rejected || []),
//       ];

//       // Fallback: Get order count
//       const orders =
//         await ordersService.getMyOrders({
//           limit: 100,
//         });

//       // Fallback: Get earnings
//       const earnings =
//         await ordersService.getSellerEarnings();

//       setStats((prev) => ({
//         ...prev,
//         totalProducts: allProducts.length,
//         totalOrders: orders.total || 0,
//         totalSales: earnings.total_sales || 0,
//         totalEarnings:
//           earnings.total_earnings || 0,
//       }));
//     } catch (error) {
//       console.error(
//         'Fallback data loading failed:',
//         error
//       );
//     }
//   };

//   const loadProductsGrid = async () => {
//     try {
//       const data =
//         await productsService.getMyProducts();

//       const allProducts = [
//         ...(data.approved || []),
//         ...(data.pending || []),
//         ...(data.rejected || []),
//       ];

//       setProductsGrid(allProducts);
//     } catch (error) {
//       console.error(
//         'Failed to load products:',
//         error
//       );

//       setProductsGrid([]);
//     }
//   };

//   const handleImageError = (productId) => {
//     if (!imageErrors[productId]) {
//       setImageErrors((prev) => ({
//         ...prev,
//         [productId]: true,
//       }));
//     }
//   };

//   /**
//    * Resolve the actual product image.
//    *
//    * Supports:
//    * - product.image
//    * - product.image_url
//    * - product.primary_image
//    * - product.thumbnail
//    * - product.images[0]
//    * - images returned as a JSON string
//    * - image objects containing url/path/src/image_url
//    * - absolute URLs
//    * - backend-relative paths
//    *
//    * IMPORTANT:
//    * We intentionally do NOT use a random external fallback image.
//    * If the product has no image, the card shows a placeholder instead.
//    */
//   const getProductImage = (product) => {
//     if (!product) {
//       return null;
//     }

//     let images = product.images;

//     // Some API responses may return images as a JSON string.
//     if (typeof images === 'string') {
//       try {
//         const parsed = JSON.parse(images);

//         if (Array.isArray(parsed)) {
//           images = parsed;
//         } else if (parsed) {
//           images = [parsed];
//         } else {
//           images = [];
//         }
//       } catch {
//         // If it is not JSON, it may simply be a single image path.
//         images = [images];
//       }
//     }

//     if (!Array.isArray(images)) {
//       images = [];
//     }

//     // Prefer the primary image fields before falling back
//     // to the first image in the images array.
//     let imagePath =
//       product.image ||
//       product.image_url ||
//       product.primary_image ||
//       product.thumbnail ||
//       images[0];

//     if (!imagePath) {
//       return null;
//     }

//     // Some APIs return image entries as objects.
//     if (typeof imagePath === 'object') {
//       const objectPath =
//         imagePath.url ||
//         imagePath.image_url ||
//         imagePath.path ||
//         imagePath.src ||
//         imagePath.image;

//       if (!objectPath) {
//         return null;
//       }

//       imagePath = objectPath;
//     }

//     const path = String(imagePath).trim();

//     if (!path) {
//       return null;
//     }

//     // Already an absolute URL.
//     if (
//       path.startsWith('http://') ||
//       path.startsWith('https://') ||
//       path.startsWith('data:') ||
//       path.startsWith('blob:')
//     ) {
//       return path;
//     }

//     const apiUrl =
//       import.meta.env.VITE_API_URL ||
//       'http://localhost:8080';

//     // Prevent accidental double slashes.
//     return `${apiUrl.replace(
//       /\/$/,
//       ''
//     )}/${path.replace(/^\//, '')}`;
//   };

//   const menuItems = [
//     {
//       icon: Package,
//       label: 'My Products',
//       count: stats.totalProducts,
//       path: '/listings',
//       color: 'bg-blue-500',
//     },
//     {
//       icon: ShoppingBag,
//       label: 'Orders',
//       count: stats.totalOrders,
//       path: '/orders',
//       color: 'bg-green-500',
//     },
//     {
//       icon: Heart,
//       label: 'Wishlist',
//       count: stats.totalWishlist,
//       path: '/wishlist',
//       color: 'bg-red-500',
//     },
//     {
//       icon: MessageCircle,
//       label: 'Messages',
//       count: stats.totalMessages,
//       path: '/messages',
//       color: 'bg-purple-500',
//     },
//     {
//       icon: DollarSign,
//       label: 'Earnings',
//       count: stats.totalEarnings,
//       path: '/earnings',
//       color: 'bg-yellow-500',
//       isCurrency: true,
//     },
//     {
//       icon: TrendingUp,
//       label: 'Sales',
//       count: stats.totalSales,
//       path: '/sales',
//       color: 'bg-orange-500',
//     },
//   ];

//   const quickActions = [
//     {
//       icon: Camera,
//       label: 'Add Product',
//       path: '/upload',
//       color: 'bg-brand-orange',
//     },
//     {
//       icon: ShoppingBag,
//       label: 'Shop Now',
//       path: '/shop',
//       color: 'bg-blue-500',
//     },
//     {
//       icon: Home,
//       label: 'Home',
//       path: '/',
//       color: 'bg-purple-500',
//     },
//     {
//       icon: Settings,
//       label: 'Settings',
//       path: '/settings',
//       color: 'bg-gray-500',
//     },
//   ];

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-orange"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#f8f9fa] dark:bg-gray-900 pb-20 lg:pb-0">
//       {/* Header Tabs */}
//       <div className="sticky top-0 lg:top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
//         <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
//           <div className="flex items-center justify-between h-12 sm:h-14">
//             <div className="flex items-center space-x-3 sm:space-x-6 overflow-x-auto scrollbar-hide">
//               <Link
//                 to="/"
//                 className="flex items-center gap-1 sm:gap-2 text-gray-500 dark:text-gray-400 hover:text-brand-orange transition text-xs sm:text-sm"
//               >
//                 <Home className="h-3 w-3 sm:h-4 sm:w-4" />
//                 <span className="hidden xs:inline">
//                   Home
//                 </span>
//               </Link>

//               <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>

//               <button
//                 onClick={() =>
//                   setActiveTab('overview')
//                 }
//                 className={`text-xs sm:text-sm font-medium whitespace-nowrap transition ${
//                   activeTab === 'overview'
//                     ? 'text-brand-orange border-b-2 border-brand-orange pb-2 sm:pb-3'
//                     : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
//                 }`}
//               >
//                 Overview
//               </button>

//               <button
//                 onClick={() =>
//                   setActiveTab('products')
//                 }
//                 className={`text-xs sm:text-sm font-medium whitespace-nowrap transition ${
//                   activeTab === 'products'
//                     ? 'text-brand-orange border-b-2 border-brand-orange pb-2 sm:pb-3'
//                     : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
//                 }`}
//               >
//                 Products
//               </button>

//               <button
//                 onClick={() =>
//                   setActiveTab('orders')
//                 }
//                 className={`text-xs sm:text-sm font-medium whitespace-nowrap transition ${
//                   activeTab === 'orders'
//                     ? 'text-brand-orange border-b-2 border-brand-orange pb-2 sm:pb-3'
//                     : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
//                 }`}
//               >
//                 Orders
//               </button>
//             </div>

//             <Link
//               to="/shop"
//               className="hidden sm:flex items-center gap-2 bg-brand-orange text-white px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium hover:bg-orange-600 transition"
//             >
//               <ShoppingBag className="h-3 w-3 sm:h-4 sm:w-4" />
//               Shop Now
//             </Link>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6">
//         {/* Profile Header */}
//         <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
//           <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
//             <div className="relative">
//               <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r from-brand-orange to-orange-400 p-0.5">
//                 {user?.avatar_url ? (
//                   <img
//                     src={`${
//                       import.meta.env.VITE_API_URL ||
//                       'http://localhost:8080'
//                     }${user.avatar_url}`}
//                     alt="Profile"
//                     className="w-full h-full rounded-full object-cover"
//                   />
//                 ) : (
//                   <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-2xl sm:text-3xl font-bold text-brand-orange">
//                     {user?.first_name?.[0] ||
//                       user?.username?.[0] ||
//                       'U'}
//                   </div>
//                 )}
//               </div>

//               <Link
//                 to="/profile"
//                 className="absolute bottom-0 right-0 bg-brand-orange text-white p-1 rounded-full shadow-md"
//               >
//                 <Camera className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
//               </Link>
//             </div>

//             <div className="flex-1 text-center sm:text-left">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//                 <div>
//                   <h1 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
//                     {user?.first_name}{' '}
//                     {user?.last_name}
//                   </h1>

//                   <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
//                     @{user?.username}
//                   </p>
//                 </div>

//                 {user?.is_premium && (
//                   <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm self-center sm:self-auto">
//                     <Crown className="h-3 w-3 sm:h-4 sm:w-4" />
//                     <span>Premium</span>
//                   </div>
//                 )}
//               </div>

//               <div className="flex justify-center sm:justify-start space-x-6 sm:space-x-8 mt-3 sm:mt-4">
//                 <div className="text-center">
//                   <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
//                     {stats.totalProducts}
//                   </p>
//                   <p className="text-xs text-gray-500 dark:text-gray-400">
//                     Products
//                   </p>
//                 </div>

//                 <div className="text-center">
//                   <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
//                     {stats.totalFollowers}
//                   </p>
//                   <p className="text-xs text-gray-500 dark:text-gray-400">
//                     Followers
//                   </p>
//                 </div>

//                 <div className="text-center">
//                   <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
//                     {stats.totalFollowing}
//                   </p>
//                   <p className="text-xs text-gray-500 dark:text-gray-400">
//                     Following
//                   </p>
//                 </div>

//                 <div className="text-center">
//                   <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
//                     {stats.totalSales}
//                   </p>
//                   <p className="text-xs text-gray-500 dark:text-gray-400">
//                     Sales
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Premium Benefits Banner */}
//         {user?.is_premium && (
//           <div className="bg-gradient-to-r from-yellow-500/15 to-orange-500/15 rounded-2xl p-5 mb-6 border border-yellow-500/30">
//             <div className="flex items-center justify-between flex-wrap gap-4">
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
//                   <Rocket className="h-6 w-6 text-yellow-500" />
//                 </div>

//                 <div>
//                   <h3 className="font-bold text-white text-lg">
//                     Premium Member Benefits
//                   </h3>

//                   <p className="text-gray-400 text-sm">
//                     You can boost your products to appear
//                     as ads across the platform
//                   </p>
//                 </div>
//               </div>

//               <Link
//                 to="/dashboard/listings"
//                 className="bg-yellow-500 text-black px-5 py-2 rounded-xl font-semibold text-sm hover:bg-yellow-400 transition flex items-center gap-2"
//               >
//                 <Zap className="h-4 w-4" />
//                 Boost Your Products
//               </Link>
//             </div>
//           </div>
//         )}

//         {/* Stats Cards Grid - NOW SHOWING REAL DATA */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-4 sm:mb-6">
//           {menuItems.map((item, index) => (
//             <Link
//               key={index}
//               to={`/dashboard${item.path}`}
//               className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 hover:shadow-md transition group"
//             >
//               <div
//                 className={`${item.color} w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-110 transition`}
//               >
//                 <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
//               </div>

//               <p className="text-xs text-gray-500 dark:text-gray-400">
//                 {item.label}
//               </p>

//               <p className="text-sm sm:text-lg font-bold text-gray-900 dark:text-white">
//                 {item.isCurrency
//                   ? formatCurrency(item.count)
//                   : formatNumber(item.count)}
//               </p>
//             </Link>
//           ))}
//         </div>

//         {/* Products Grid */}
//         {(activeTab === 'products' ||
//           activeTab === 'overview') &&
//           productsGrid.length > 0 && (
//             <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
//               <div className="flex justify-between items-center mb-3 sm:mb-4">
//                 <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
//                   My Products
//                 </h2>

//                 <Link
//                   to="/dashboard/listings"
//                   className="text-brand-orange text-xs sm:text-sm hover:underline flex items-center"
//                 >
//                   View All
//                   <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
//                 </Link>
//               </div>

//               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
//                 {productsGrid
//                   .slice(0, 6)
//                   .map((product, index) => {
//                     const displayImage =
//                       getProductImage(product);

//                     const hasImage =
//                       displayImage &&
//                       !imageErrors[product.id];

//                     return (
//                       <Link
//                         to={`/product/${product.id}`}
//                         key={`${product.id}-${index}`}
//                         className="relative aspect-[3/4] group cursor-pointer"
//                       >
//                         {hasImage ? (
//                           <img
//                             src={displayImage}
//                             alt={
//                               product.title ||
//                               'Product'
//                             }
//                             className="w-full h-full object-cover rounded-lg"
//                             loading="eager"
//                             onError={() =>
//                               handleImageError(
//                                 product.id
//                               )
//                             }
//                           />
//                         ) : (
//                           <div className="w-full h-full rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
//                             <Package className="h-10 w-10 text-gray-400" />
//                           </div>
//                         )}

//                         <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-200 rounded-lg flex flex-col items-center justify-center">
//                           <div className="text-center p-2">
//                             <p className="text-white text-xs font-semibold line-clamp-2">
//                               {product.title}
//                             </p>

//                             <p className="text-brand-orange font-bold text-xs mt-1">
//                               {formatCurrency(
//                                 product.price
//                               )}
//                             </p>
//                           </div>
//                         </div>
//                       </Link>
//                     );
//                   })}
//               </div>
//             </div>
//           )}

//         {/* Recent Orders */}
//         {(activeTab === 'orders' ||
//           activeTab === 'overview') && (
//           <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
//             <div className="flex justify-between items-center mb-3 sm:mb-4">
//               <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
//                 Recent Orders
//               </h2>

//               <Link
//                 to="/dashboard/orders"
//                 className="text-brand-orange text-xs sm:text-sm hover:underline flex items-center"
//               >
//                 View All
//                 <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
//               </Link>
//             </div>

//             {recentOrders.length === 0 ? (
//               <div className="text-center py-8 sm:py-12">
//                 <ShoppingBag className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3" />

//                 <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
//                   No orders yet
//                 </p>

//                 <Link
//                   to="/shop"
//                   className="inline-block mt-3 sm:mt-4 bg-brand-orange text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm"
//                 >
//                   Start Shopping
//                 </Link>
//               </div>
//             ) : (
//               <div className="space-y-2 sm:space-y-3">
//                 {recentOrders.map((order) => (
//                   <div
//                     key={order.id}
//                     className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
//                   >
//                     <div className="flex items-center space-x-2 sm:space-x-3">
//                       <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center">
//                         <Package className="h-5 w-5 sm:h-6 sm:w-6 text-gray-500" />
//                       </div>

//                       <div>
//                         <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
//                           Order #
//                           {order.order_number ||
//                             order.id?.slice(-8)}
//                         </p>

//                         <p className="text-xs text-gray-500 dark:text-gray-400">
//                           {formatRelativeTime(
//                             order.created_at
//                           )}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="text-right">
//                       <p className="text-sm sm:text-base font-bold text-brand-orange">
//                         {formatCurrency(
//                           order.total_price ||
//                             order.total_amount
//                         )}
//                       </p>

//                       <span
//                         className={`text-xs px-2 py-0.5 rounded-full ${
//                           order.status ===
//                           'delivered'
//                             ? 'bg-green-100 text-green-700'
//                             : order.status ===
//                               'shipped'
//                             ? 'bg-blue-100 text-blue-700'
//                             : order.status ===
//                               'processing'
//                             ? 'bg-yellow-100 text-yellow-700'
//                             : 'bg-gray-100 text-gray-700'
//                         }`}
//                       >
//                         {order.status}
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}

//         {/* Quick Actions */}
//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
//           {quickActions.map((action, index) => (
//             <Link
//               key={index}
//               to={`/dashboard${action.path}`}
//               className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 text-center hover:shadow-md transition group"
//             >
//               <div
//                 className={`${action.color} w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition`}
//               >
//                 <action.icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
//               </div>

//               <p className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
//                 {action.label}
//               </p>
//             </Link>
//           ))}
//         </div>

//         {/* Premium Upgrade Banner */}
//         {!user?.is_premium && (
//           <div className="mt-4 sm:mt-6 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white">
//             <div className="flex items-center justify-between flex-wrap gap-3 sm:gap-4">
//               <div className="flex items-center space-x-3 sm:space-x-4">
//                 <Crown className="h-8 w-8 sm:h-12 sm:w-12" />

//                 <div>
//                   <h3 className="text-base sm:text-xl font-bold">
//                     Upgrade to Premium
//                   </h3>

//                   <p className="text-white/90 text-xs sm:text-sm">
//                     Get 10x more views & premium
//                     features
//                   </p>
//                 </div>
//               </div>

//               <Link
//                 to="/dashboard/premium"
//                 className="bg-white text-orange-600 px-4 sm:px-6 py-1.5 sm:py-2 rounded-xl font-semibold text-sm sm:text-base hover:bg-gray-100 transition shadow-lg"
//               >
//                 Upgrade Now
//               </Link>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Floating Action Button for Mobile */}
//       <Link
//         to="/dashboard/upload"
//         className="fixed bottom-6 right-6 bg-brand-orange text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition z-50 lg:hidden"
//       >
//         <Camera className="h-5 w-5" />
//       </Link>
//     </div>
//   );
// };

// export default UserDashboard;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  ShoppingBag,
  Heart,
  MessageCircle,
  TrendingUp,
  DollarSign,
  Star,
  Eye,
  Camera,
  ChevronRight,
  Users,
  Clock,
  CheckCircle,
  Settings,
  LogOut,
  Crown,
  Zap,
  Rocket,
  Gem,
  Grid,
  Bookmark,
  Home,
  Upload,
} from 'lucide-react';

import { useAuthStore } from '../../store/authStore';
import { productsService } from '../../services/products';
import { ordersService } from '../../services/orders';
import api from '../../services/api';

import {
  formatCurrency,
  formatRelativeTime,
  formatNumber,
} from '../../utils/formatters';

const UserDashboard = () => {
  const { user, logout } = useAuthStore();

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalSales: 0,
    totalEarnings: 0,
    totalFollowers: 0,
    totalFollowing: 0,
    totalMessages: 0,
    totalWishlist: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [productsGrid, setProductsGrid] = useState([]);
  const [imageErrors, setImageErrors] = useState({});
  const [coverImageError, setCoverImageError] = useState(false);

  useEffect(() => {
    loadDashboardData();
    loadProductsGrid();
  }, []);

  // =========================================================
  // LOAD DASHBOARD DATA
  // =========================================================

  const loadDashboardData = async () => {
    setLoading(true);

    try {
      // Fetch dashboard stats from our new endpoint
      const statsResponse = await api.get('/dashboard/stats');

      if (statsResponse.data.success) {
        const data = statsResponse.data.data;

        setStats({
          totalProducts: data.products || 0,
          totalOrders: data.orders || 0,
          totalSales: data.sales || 0,
          totalEarnings: data.earnings || 0,
          totalFollowers: data.followers || 0,
          totalFollowing: data.following || 0,
          totalMessages: data.messages || 0,
          totalWishlist: data.wishlist || 0,
        });
      }

      // Fetch recent orders
      try {
        const ordersResponse = await ordersService.getMyOrders({
          limit: 5,
        });

        setRecentOrders(ordersResponse.data || []);
      } catch (error) {
        console.error('Failed to load orders:', error);
        setRecentOrders([]);
      }

      // Fetch recent products
      try {
        const productsResponse = await productsService.getProducts({
          seller_id: user?.id,
          limit: 6,
        });

        setRecentProducts(productsResponse.data || []);
      } catch (error) {
        console.error('Failed to load products:', error);
        setRecentProducts([]);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);

      // Fallback to individual API calls
      await loadFallbackData();
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackData = async () => {
    try {
      // Fallback: Get product count
      const products = await productsService.getMyProducts();

      const allProducts = [
        ...(products.approved || []),
        ...(products.pending || []),
        ...(products.rejected || []),
      ];

      // Fallback: Get order count
      const orders = await ordersService.getMyOrders({
        limit: 100,
      });

      // Fallback: Get earnings
      const earnings = await ordersService.getSellerEarnings();

      setStats((prev) => ({
        ...prev,
        totalProducts: allProducts.length,
        totalOrders: orders.total || 0,
        totalSales: earnings.total_sales || 0,
        totalEarnings: earnings.total_earnings || 0,
      }));
    } catch (error) {
      console.error('Fallback data loading failed:', error);
    }
  };

  const loadProductsGrid = async () => {
    try {
      const data = await productsService.getMyProducts();

      const allProducts = [
        ...(data.approved || []),
        ...(data.pending || []),
        ...(data.rejected || []),
      ];

      setProductsGrid(allProducts);
    } catch (error) {
      console.error('Failed to load products:', error);
      setProductsGrid([]);
    }
  };

  // =========================================================
  // IMAGE HANDLING
  // =========================================================

  const handleImageError = (productId) => {
    if (!imageErrors[productId]) {
      setImageErrors((prev) => ({
        ...prev,
        [productId]: true,
      }));
    }
  };

  /**
   * Resolve backend, Cloudinary and absolute media URLs.
   */
  const getMediaUrl = (path) => {
    if (!path) return '';

    const value = String(path).trim();

    if (!value) return '';

    // Absolute URL or data/blob image
    if (
      value.startsWith('http://') ||
      value.startsWith('https://') ||
      value.startsWith('data:') ||
      value.startsWith('blob:')
    ) {
      return value;
    }

    const apiUrl =
      import.meta.env.VITE_API_URL ||
      'http://localhost:8080';

    return `${apiUrl.replace(/\/$/, '')}/${value.replace(/^\//, '')}`;
  };

  /**
   * Resolve the actual product image.
   *
   * Supports:
   * - product.image
   * - product.image_url
   * - product.primary_image
   * - product.thumbnail
   * - product.images[0]
   * - images returned as a JSON string
   * - image objects containing url/path/src/image_url
   * - absolute URLs
   * - backend-relative paths
   *
   * We intentionally do NOT use a random external fallback image.
   * If the product has no image, the card shows a placeholder instead.
   */
  const getProductImage = (product) => {
    if (!product) {
      return null;
    }

    let images = product.images;

    // Some API responses may return images as a JSON string.
    if (typeof images === 'string') {
      try {
        const parsed = JSON.parse(images);

        if (Array.isArray(parsed)) {
          images = parsed;
        } else if (parsed) {
          images = [parsed];
        } else {
          images = [];
        }
      } catch {
        // If it is not JSON, it may simply be a single image path.
        images = [images];
      }
    }

    if (!Array.isArray(images)) {
      images = [];
    }

    // Prefer the primary image fields before falling back
    // to the first image in the images array.
    let imagePath =
      product.image ||
      product.image_url ||
      product.primary_image ||
      product.thumbnail ||
      images[0];

    if (!imagePath) {
      return null;
    }

    // Some APIs return image entries as objects.
    if (typeof imagePath === 'object') {
      const objectPath =
        imagePath.url ||
        imagePath.image_url ||
        imagePath.path ||
        imagePath.src ||
        imagePath.image;

      if (!objectPath) {
        return null;
      }

      imagePath = objectPath;
    }

    const path = String(imagePath).trim();

    if (!path) {
      return null;
    }

    return getMediaUrl(path);
  };

  // =========================================================
  // DASHBOARD MENU
  // =========================================================

  const menuItems = [
    {
      icon: Package,
      label: 'My Products',
      count: stats.totalProducts,
      path: '/listings',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50 dark:bg-blue-500/10',
    },
    {
      icon: ShoppingBag,
      label: 'Orders',
      count: stats.totalOrders,
      path: '/orders',
      color: 'bg-green-500',
      lightColor: 'bg-green-50 dark:bg-green-500/10',
    },
    {
      icon: Heart,
      label: 'Wishlist',
      count: stats.totalWishlist,
      path: '/wishlist',
      color: 'bg-red-500',
      lightColor: 'bg-red-50 dark:bg-red-500/10',
    },
    {
      icon: MessageCircle,
      label: 'Messages',
      count: stats.totalMessages,
      path: '/messages',
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50 dark:bg-purple-500/10',
    },
    {
      icon: DollarSign,
      label: 'Earnings',
      count: stats.totalEarnings,
      path: '/earnings',
      color: 'bg-yellow-500',
      lightColor: 'bg-yellow-50 dark:bg-yellow-500/10',
      isCurrency: true,
    },
    {
      icon: TrendingUp,
      label: 'Sales',
      count: stats.totalSales,
      path: '/sales',
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50 dark:bg-orange-500/10',
    },
  ];

  const quickActions = [
    {
      icon: Camera,
      label: 'Add Product',
      path: '/upload',
      color: 'bg-brand-orange',
    },
    {
      icon: ShoppingBag,
      label: 'Shop Now',
      path: '/shop',
      color: 'bg-blue-500',
    },
    {
      icon: Home,
      label: 'Home',
      path: '/',
      color: 'bg-purple-500',
    },
    {
      icon: Settings,
      label: 'Settings',
      path: '/settings',
      color: 'bg-gray-500',
    },
  ];

  // =========================================================
  // LOADING STATE
  // =========================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center px-4">
        <div className="w-16 h-16 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center mb-4">
          <ShoppingBag className="w-7 h-7 text-brand-orange" />
        </div>

        <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-200 dark:border-gray-700 border-t-brand-orange"></div>

        <p className="mt-4 text-sm font-medium text-gray-600 dark:text-gray-300">
          Loading your dashboard...
        </p>

        <p className="mt-1 text-xs text-gray-400">
          Preparing your marketplace overview
        </p>
      </div>
    );
  }

  // =========================================================
  // MAIN DASHBOARD
  // =========================================================

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 pb-24 lg:pb-8 relative overflow-hidden">

      {/* Subtle dashboard background decoration */}
      <div className="absolute top-0 left-0 right-0 h-[420px] pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-50/70 via-white to-white dark:from-orange-950/20 dark:via-gray-950 dark:to-gray-950" />

        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-orange-200/20 dark:bg-orange-500/5 blur-3xl" />

        <div className="absolute top-40 -left-32 w-80 h-80 rounded-full bg-blue-200/15 dark:bg-blue-500/5 blur-3xl" />
      </div>

      {/* =====================================================
          HEADER NAVIGATION
      ====================================================== */}

      <div className="sticky top-0 lg:top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-200/80 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between h-12 sm:h-14">

            <div className="flex items-center space-x-3 sm:space-x-6 overflow-x-auto scrollbar-hide">

              <Link
                to="/"
                className="flex items-center gap-1 sm:gap-2 text-gray-500 dark:text-gray-400 hover:text-brand-orange transition text-xs sm:text-sm"
              >
                <Home className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden xs:inline">Home</span>
              </Link>

              <div className="w-px h-4 bg-gray-300 dark:bg-gray-700 flex-shrink-0" />

              <button
                onClick={() => setActiveTab('overview')}
                className={`text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                  activeTab === 'overview'
                    ? 'text-brand-orange border-b-2 border-brand-orange pb-2 sm:pb-3'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                Overview
              </button>

              <button
                onClick={() => setActiveTab('products')}
                className={`text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                  activeTab === 'products'
                    ? 'text-brand-orange border-b-2 border-brand-orange pb-2 sm:pb-3'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                Products
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                  activeTab === 'orders'
                    ? 'text-brand-orange border-b-2 border-brand-orange pb-2 sm:pb-3'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                Orders
              </button>
            </div>

            <Link
              to="/shop"
              className="hidden sm:flex items-center gap-2 bg-brand-orange text-white px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium hover:bg-orange-600 transition shadow-sm shadow-orange-500/20"
            >
              <ShoppingBag className="h-3 w-3 sm:h-4 sm:w-4" />
              Shop Now
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================
          DASHBOARD CONTENT
      ====================================================== */}

      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-5 sm:py-7">

        {/* ===================================================
            PROFILE HEADER WITH CONNECTED COVER IMAGE
        ==================================================== */}

        <div className="bg-white dark:bg-gray-900 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 mb-5 sm:mb-7">

          {/* Cover photo */}
          <div className="relative h-40 sm:h-52 lg:h-60 overflow-hidden">

            {/* Default cover background */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-orange-400 to-amber-300">
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-transparent" />

              <div className="absolute -right-10 -top-16 w-72 h-72 rounded-full border border-white/20" />
              <div className="absolute -right-2 -top-8 w-52 h-52 rounded-full border border-white/20" />
              <div className="absolute right-16 top-10 w-24 h-24 rounded-full bg-white/10 blur-2xl" />

              <div className="absolute left-5 sm:left-8 top-5 sm:top-8">
                <p className="text-white/80 text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold">
                  Nexoleolite Marketplace
                </p>

                <h2 className="text-white font-bold text-xl sm:text-3xl mt-2 drop-shadow-sm">
                  Your marketplace.
                </h2>

                <p className="text-white/90 text-xs sm:text-sm mt-1">
                  Your products. Your growth. Your business.
                </p>
              </div>
            </div>

            {/* Connected user's cover image */}
            {user?.cover_url && !coverImageError && (
              <img
                src={getMediaUrl(user.cover_url)}
                alt="Profile cover"
                className="absolute inset-0 w-full h-full object-cover"
                onError={() => setCoverImageError(true)}
              />
            )}

            {/* Readability overlay */}
            {user?.cover_url && !coverImageError && (
              <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent pointer-events-none" />
            )}

            {/* Cover content when image is available */}
            {user?.cover_url && !coverImageError && (
              <div className="absolute top-5 sm:top-8 left-5 sm:left-8 pointer-events-none">
                <p className="text-white/80 text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold">
                  Nexoleolite Marketplace
                </p>

                <h2 className="text-white font-bold text-xl sm:text-3xl mt-2 drop-shadow-sm">
                  Welcome back.
                </h2>

                <p className="text-white/90 text-xs sm:text-sm mt-1">
                  Manage your marketplace activity.
                </p>
              </div>
            )}

            {/* Correct cover editing route */}
            <Link
              to="/dashboard/profile"
              className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-1.5 bg-black/35 hover:bg-black/55 text-white backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-medium transition"
            >
              <Camera className="w-3.5 h-3.5" />
              Edit Cover & Profile
            </Link>
          </div>

          {/* Profile information */}
          <div className="px-4 sm:px-6 pb-5 sm:pb-6">

            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-3 sm:gap-5">

              {/* Avatar */}
              <div className="relative -mt-12 sm:-mt-14 flex-shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-white dark:bg-gray-900 shadow-lg">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-orange-400 to-orange-600 overflow-hidden flex items-center justify-center">
                    {user?.avatar_url ? (
                      <img
                        src={getMediaUrl(user.avatar_url)}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-orange-50 dark:bg-gray-800 text-brand-orange text-3xl sm:text-4xl font-bold">
                        {user?.first_name?.[0] ||
                          user?.username?.[0] ||
                          'U'}
                      </div>
                    )}
                  </div>
                </div>

                {/* Correct avatar editing route */}
                <Link
                  to="/dashboard/profile"
                  title="Edit your profile picture"
                  className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center border-2 border-white dark:border-gray-900 shadow-md hover:bg-orange-600 transition"
                >
                  <Camera className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* User details */}
              <div className="flex-1 min-w-0 text-center sm:text-left pt-1 sm:pt-0">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

                  <div className="min-w-0">
                    <h1 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white truncate">
                      {user?.first_name} {user?.last_name}
                    </h1>

                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                      @{user?.username}
                    </p>
                  </div>

                  {user?.is_premium && (
                    <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold self-center sm:self-auto shadow-sm">
                      <Crown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span>Premium Member</span>
                    </div>
                  )}
                </div>

                {/* Profile statistics */}
                <div className="flex justify-center sm:justify-start flex-wrap gap-5 sm:gap-8 mt-4 sm:mt-5">

                  <div className="text-center">
                    <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
                      {formatNumber(stats.totalProducts)}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                      Products
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
                      {formatNumber(stats.totalFollowers)}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                      Followers
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
                      {formatNumber(stats.totalFollowing)}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                      Following
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
                      {formatNumber(stats.totalSales)}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                      Sales
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile buttons */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-4 sm:mt-5">
              <Link
                to="/dashboard/settings"
                className="inline-flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:border-brand-orange hover:text-brand-orange dark:hover:text-brand-orange px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition"
              >
                <Settings className="w-4 h-4" />
                Edit Profile
              </Link>

              <Link
                to={`/profile/${user?.id}`}
                className="inline-flex items-center justify-center gap-2 bg-orange-50 dark:bg-orange-500/10 text-brand-orange hover:bg-orange-100 dark:hover:bg-orange-500/20 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition"
              >
                <Eye className="w-4 h-4" />
                View Public Profile
              </Link>
            </div>
          </div>
        </div>

        {/* ===================================================
            PREMIUM BENEFITS BANNER
        ==================================================== */}

        {user?.is_premium && (
          <div className="bg-gradient-to-r from-yellow-500/10 via-orange-500/10 to-amber-500/10 rounded-2xl p-4 sm:p-5 mb-5 sm:mb-7 border border-yellow-500/20">
            <div className="flex items-center justify-between flex-wrap gap-4">

              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-yellow-500/15 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Rocket className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-500" />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm sm:text-lg">
                    Premium Member Benefits
                  </h3>

                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
                    Boost your products and get more visibility across the platform.
                  </p>
                </div>
              </div>

              <Link
                to="/dashboard/listings"
                className="bg-yellow-500 text-black px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm hover:bg-yellow-400 transition flex items-center gap-2"
              >
                <Zap className="h-4 w-4" />
                Boost Your Products
              </Link>
            </div>
          </div>
        )}

        {/* ===================================================
            STATS CARDS
        ==================================================== */}

        <div className="mb-5 sm:mb-7">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
              Your Marketplace Overview
            </h2>

            <span className="text-[10px] sm:text-xs text-gray-400">
              Account summary
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                to={`/dashboard${item.path}`}
                className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 hover:shadow-md hover:-translate-y-0.5 transition-all group"
              >
                <div
                  className={`${item.lightColor} w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-110 transition`}
                >
                  <item.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${item.color.replace('bg-', 'text-')}`} />
                </div>

                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                  {item.label}
                </p>

                <p className="text-sm sm:text-lg font-bold text-gray-900 dark:text-white mt-0.5 break-words">
                  {item.isCurrency
                    ? formatCurrency(item.count)
                    : formatNumber(item.count)}
                </p>

                <div className="flex items-center gap-1 text-[9px] sm:text-[10px] text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition">
                  View details
                  <ChevronRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ===================================================
            PRODUCTS GRID
        ==================================================== */}

        {(activeTab === 'products' || activeTab === 'overview') &&
          productsGrid.length > 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm p-4 sm:p-6 mb-5 sm:mb-7">

              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                    My Products
                  </h2>

                  <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">
                    Your latest marketplace listings
                  </p>
                </div>

                <Link
                  to="/dashboard/listings"
                  className="text-brand-orange text-xs sm:text-sm hover:underline flex items-center"
                >
                  View All
                  <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                {productsGrid.slice(0, 6).map((product, index) => {
                  const displayImage = getProductImage(product);

                  const hasImage =
                    displayImage && !imageErrors[product.id];

                  return (
                    <Link
                      to={`/product/${product.id}`}
                      key={`${product.id}-${index}`}
                      className="relative aspect-[3/4] group cursor-pointer overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800"
                    >
                      {hasImage ? (
                        <img
                          src={displayImage}
                          alt={product.title || 'Product'}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                          onError={() => handleImageError(product.id)}
                        />
                      ) : (
                        <div className="w-full h-full rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                          <Package className="h-10 w-10 text-gray-400" />
                        </div>
                      )}

                      {/* Product hover details */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-200 rounded-xl flex flex-col items-end justify-end">
                        <div className="text-left p-3 w-full">
                          <p className="text-white text-xs sm:text-sm font-semibold line-clamp-2">
                            {product.title}
                          </p>

                          <p className="text-brand-orange font-bold text-sm sm:text-base mt-1">
                            {formatCurrency(product.price)}
                          </p>

                          <div className="flex items-center gap-1 text-white/70 text-[10px] mt-1">
                            <Eye className="w-3 h-3" />
                            View product
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

        {/* ===================================================
            RECENT ORDERS
        ==================================================== */}

        {(activeTab === 'orders' || activeTab === 'overview') && (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm p-4 sm:p-6 mb-5 sm:mb.7">

            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <div>
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                  Recent Orders
                </h2>

                <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">
                  Keep track of your latest transactions
                </p>
              </div>

              <Link
                to="/dashboard/orders"
                className="text-brand-orange text-xs sm:text-sm hover:underline flex items-center"
              >
                View All
                <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="text-center py-8 sm:py-12">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center mx-auto mb-3">
                  <ShoppingBag className="h-6 w-6 text-brand-orange" />
                </div>

                <p className="text-sm sm:text-base font-medium text-gray-700 dark:text-gray-300">
                  No orders yet
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Your order activity will appear here.
                </p>

                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 mt-4 bg-brand-orange text-white px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-medium hover:bg-orange-600 transition"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-2 sm:space-y-3">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-3 p-3 sm:p-4 bg-gray-50 dark:bg-gray-800/70 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition"
                  >
                    <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Package className="h-5 w-5 sm:h-6 sm:w-6 text-gray-500" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white truncate">
                          Order #{order.order_number || order.id?.slice(-8)}
                        </p>

                        <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                          {formatRelativeTime(order.created_at)}
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <p className="text-sm sm:text-base font-bold text-brand-orange">
                        {formatCurrency(order.total_price || order.total_amount)}
                      </p>

                      <span
                        className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full capitalize inline-block mt-1 ${
                          order.status === 'delivered'
                            ? 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400'
                            : order.status === 'shipped'
                            ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                            : order.status === 'processing'
                            ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400'
                            : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===================================================
            QUICK ACTIONS
        ==================================================== */}

        <div className="mb-5 sm:mb.7">
          <div className="mb-3">
            <h2 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
              Quick Actions
            </h2>

            <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">
              Jump straight to what you need
            </p>
          </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {quickActions.map((action, index) => (
                <Link
                  key={index}
                  to={
                    action.path === '/settings'
                      ? '/dashboard/settings'
                      : action.path === '/upload'
                        ? '/dashboard/upload'
                        : action.path
                  }
                  className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center hover:shadow-md hover:-translate-y-0.5 transition-all group"
                >
                  <div
                    className={`${action.color} w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition shadow-sm`}
                  >
                    <action.icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                    {action.label}
                  </p>
                </Link>
              ))}
            </div>
          </div>

        {/* ===================================================
            PREMIUM UPGRADE BANNER
        ==================================================== */}

        {!user?.is_premium && (
          <div className="mt-4 sm:mt-6 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-2xl p-4 sm:p-6 text-white shadow-sm overflow-hidden relative">

            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full border border-white/20" />
            <div className="absolute -right-4 -top-4 w-28 h-28 rounded-full border border-white/20" />

            <div className="relative flex items-center justify-between flex-wrap gap-3 sm:gap-4">

              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Crown className="h-6 w-6 sm:h-8 sm:w-8" />
                </div>

                <div>
                  <h3 className="text-base sm:text-xl font-bold">
                    Upgrade to Premium
                  </h3>

                  <p className="text-white/90 text-xs sm:text-sm">
                    Get more visibility, boost products and unlock premium features.
                  </p>
                </div>
              </div>

              <Link
                to="/dashboard/premium"
                className="bg-white text-orange-600 px-4 sm:px-6 py-2 rounded-xl font-semibold text-sm sm:text-base hover:bg-gray-100 transition shadow-lg"
              >
                Upgrade Now
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================
          MOBILE FLOATING UPLOAD BUTTON
      ====================================================== */}

      <Link
        to="/dashboard/upload"
        className="fixed bottom-6 right-5 sm:right-6 bg-brand-orange text-white p-3.5 rounded-full shadow-xl hover:bg-orange-600 transition z-50 lg:hidden flex items-center justify-center"
        aria-label="Add product"
      >
        <Camera className="h-5 w-5" />
      </Link>
    </div>
  );
};

export default UserDashboard;
