
// // src/pages/user/PublicProfilePage.jsx - PUBLIC PROFILE WITH COVER PHOTO
// import React, { useState, useEffect } from 'react';
// import { useParams, Link, useNavigate } from 'react-router-dom';
// import { usersService } from '../../services/users';
// import { productsService } from '../../services/products';
// import {
//   Heart,
//   Package,
//   UserPlus,
//   UserCheck,
//   ArrowLeft,
//   ArrowRight,
//   MapPin,
//   Calendar,
//   MessageCircle,
//   Share2,
//   Copy,
//   Check,
//   X,
//   BadgeCheck,
//   Crown,
// } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';
// import toast from 'react-hot-toast';

// const PublicProfilePage = () => {
//   const { userId } = useParams();
//   const navigate = useNavigate();
//   const { user } = useAuthStore();

//   const [profile, setProfile] = useState(null);
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [isFollowing, setIsFollowing] = useState(false);
//   const [followersCount, setFollowersCount] = useState(0);
//   const [followingCount, setFollowingCount] = useState(0);
//   const [salesCount, setSalesCount] = useState(0);
//   const [copied, setCopied] = useState(false);

//   // Followers / Following modal state
//   const [listType, setListType] = useState(null);
//   const [listUsers, setListUsers] = useState([]);
//   const [listLoading, setListLoading] = useState(false);

//   useEffect(() => {
//     if (userId) {
//       loadUserProfile();
//     }
//   }, [userId]);

//   const loadUserProfile = async () => {
//     try {
//       setLoading(true);
//       console.log('Loading profile for userId:', userId);

//       const data = await usersService.getPublicProfile(userId);
//       console.log('Profile data:', data);

//       setProfile(data);
//       setFollowersCount(data.followers_count || 0);
//       setFollowingCount(data.following_count || 0);
//       setSalesCount(data.sales_count || 0);

//       const followingStatus = data.is_following === true;
//       setIsFollowing(followingStatus);
//       console.log('Is following from API:', followingStatus);

//       let userProducts = [];

//       try {
//         userProducts = await usersService.getUserProducts(userId);
//         console.log('Products loaded method 1:', userProducts);
//       } catch (error1) {
//         console.log('Method 1 failed, trying method 2...', error1);
//         try {
//           const allProducts = await productsService.getProducts({
//             seller_id: userId,
//           });
//           userProducts = Array.isArray(allProducts) ? allProducts : [];
//         } catch (error2) {
//           console.log('Method 2 failed, trying method 3...', error2);
//           try {
//             const allProducts = await productsService.getProducts({
//               limit: 100,
//             });
//             userProducts = allProducts.filter(
//               (p) =>
//                 p.seller_id === userId ||
//                 p.seller_id === parseInt(userId)
//             );
//           } catch (error3) {
//             console.error('All methods failed:', error3);
//             userProducts = [];
//           }
//         }
//       }

//       setProducts(userProducts || []);
//     } catch (error) {
//       console.error('Failed to load profile:', error);

//       if (error.response?.status === 404) {
//         toast.error('User not found');
//       } else {
//         toast.error('Failed to load profile');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Open followers or following list
//   const openFollowList = async (type) => {
//     setListType(type);
//     setListUsers([]);
//     setListLoading(true);

//     try {
//       const data =
//         type === 'followers'
//           ? await usersService.getFollowers(userId, {
//                 skip: 0,
//                 limit: 100,
//               })
//           : await usersService.getFollowing(userId, {
//                 skip: 0,
//                 limit: 100,
//               });

//       setListUsers(Array.isArray(data) ? data : []);
//     } catch (error) {
//       console.error(`Failed to load ${type}:`, error);
//       toast.error(
//         type === 'followers'
//           ? 'Failed to load followers'
//           : 'Failed to load following'
//       );
//     } finally {
//       setListLoading(false);
//     }
//   };

//   // Navigate to selected person's profile
//   const openPersonProfile = (person) => {
//     setListType(null);
//     navigate(`/profile/${person.id}`);
//   };

//   const handleFollow = async () => {
//     if (!user) {
//       toast.error('Login to follow');
//       navigate('/signin');
//       return;
//     }

//     const targetUserId = userId;

//     if (user.id === targetUserId || user.id === parseInt(targetUserId)) {
//       toast.error('You cannot follow yourself');
//       return;
//     }

//     try {
//       if (isFollowing) {
//         await usersService.unfollowUser(targetUserId);
//         setIsFollowing(false);
//         setFollowersCount((prev) => Math.max(0, prev - 1));
//         toast.success(
//           `Unfollowed ${profile?.first_name || profile?.username}`
//         );
//       } else {
//         await usersService.followUser(targetUserId);
//         setIsFollowing(true);
//         setFollowersCount((prev) => prev + 1);
//         toast.success(
//           `Now following ${profile?.first_name || profile?.username}`
//         );
//       }
//     } catch (error) {
//       console.error('Follow error:', error);

//       if (error.response?.data?.detail === 'Already following this user') {
//         setIsFollowing(true);
//         toast.info('You are already following this user');
//       } else if (
//         error.response?.data?.detail === 'You cannot follow yourself'
//       ) {
//         toast.error('You cannot follow yourself');
//       } else {
//         toast.error(error.response?.data?.detail || 'Action failed');
//       }

//       await loadUserProfile();
//     }
//   };

//   const handleMessage = () => {
//     if (!user) {
//       toast.error('Login to send message');
//       navigate('/signin');
//       return;
//     }

//     if (user.id === userId || user.id === parseInt(userId)) {
//       toast.error('You cannot message yourself');
//       return;
//     }

//     navigate(`/dashboard/messages?user=${userId}`);
//   };

//   // Copy profile link
//   const handleCopyLink = async () => {
//     const url = window.location.href;

//     try {
//       await navigator.clipboard.writeText(url);
//       setCopied(true);
//       toast.success('Profile link copied!');

//       setTimeout(() => setCopied(false), 2000);
//     } catch (error) {
//       try {
//         const textArea = document.createElement('textarea');
//         textArea.value = url;
//         textArea.style.position = 'fixed';
//         textArea.style.opacity = '0';
//         document.body.appendChild(textArea);
//         textArea.select();
//         document.execCommand('copy');
//         document.body.removeChild(textArea);

//         setCopied(true);
//         toast.success('Profile link copied!');
//         setTimeout(() => setCopied(false), 2000);
//       } catch (fallbackError) {
//         toast.error('Unable to copy link');
//       }
//     }
//   };

//   const handleShare = async () => {
//     const url = window.location.href;

//     if (navigator.share) {
//       try {
//         await navigator.share({
//           title: `${profile?.first_name || profile?.username} | Profile`,
//           url,
//         });
//       } catch (error) {
//         // User cancelled the share sheet
//       }
//     } else {
//       handleCopyLink();
//     }
//   };

//   const handleWhatsAppShare = () => {
//     const url = window.location.href;
//     const name = profile?.first_name || profile?.username || 'Seller';
//     const message = `Check out ${name}'s profile on Nexoleolite: ${url}`;

//     window.open(
//       `https://wa.me/?text=${encodeURIComponent(message)}`,
//       '_blank',
//       'noopener,noreferrer'
//     );
//   };

//   // Supports Cloudinary and backend-hosted images
//   const getImageUrl = (path) => {
//     if (!path) return null;
//     if (path.startsWith('http')) return path;

//     const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
//     return `${backendUrl}${path}`;
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-black">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-orange" />
//       </div>
//     );
//   }

//   if (!profile) {
//     return (
//       <div className="min-h-screen bg-black flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-white text-xl mb-4">User not found</p>
//           <Link to="/shop" className="text-brand-orange hover:underline">
//             Back to Shop
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const isOwnProfile =
//     user && (user.id === userId || user.id === parseInt(userId));

//   const displayName =
//     profile.first_name && profile.last_name
//       ? `${profile.first_name} ${profile.last_name}`
//       : profile.username;

//   return (
//     <div className="min-h-screen bg-black">
//       <div className="max-w-2xl mx-auto px-4 py-6">

//         {/* Header */}
//         <div className="flex items-center justify-between mb-6">
//           <Link to="/shop" className="text-gray-400 hover:text-white">
//             <ArrowLeft className="h-5 w-5" />
//           </Link>
//         </div>

//         {/* ======================================================
//              PUBLIC PROFILE COVER
//         ====================================================== */}
//         <div className="relative w-full h-40 sm:h-52 md:h-64 rounded-2xl overflow-hidden mb-0 bg-gradient-to-br from-orange-500 via-brand-orange to-amber-400">
//           {profile.cover_url ? (
//             <img
//               src={getImageUrl(profile.cover_url)}
//               alt={`${displayName}'s cover`}
//               className="w-full h-full object-cover"
//               onError={(e) => {
//                 e.target.onerror = null;
//                 e.target.style.display = 'none';
//               }}
//             />
//           ) : (
//             <>
//               <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-brand-orange to-amber-400" />
//               <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border-[30px] border-white/10" />
//               <div className="absolute -bottom-28 -left-16 w-72 h-72 rounded-full border-[40px] border-white/10" />
//               <div className="absolute inset-0 flex flex-col items-center justify-center text-white/90">
//                 <Crown className="h-8 w-8 mb-2 opacity-60" />
//                 <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase opacity-80">
//                   Nexoleolite Marketplace
//                 </span>
//               </div>
//             </>
//           )}
//         </div>

//         {/* ======================================================
//              PROFILE INFO
//         ====================================================== */}
//         <div className="bg-gray-950 border border-gray-900 rounded-b-2xl px-4 sm:px-6 pb-6 mb-6">

//           {/* Avatar overlapping cover */}
//           <div className="text-center">
//             <div className="relative w-24 h-24 rounded-full bg-gradient-to-r from-brand-orange to-orange-400 p-1 mx-auto -mt-12 mb-3 border-4 border-gray-950 shadow-xl">
//               {profile.avatar_url ? (
//                 <img
//                   src={getImageUrl(profile.avatar_url)}
//                   alt={displayName}
//                   className="w-full h-full rounded-full object-cover"
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.src = 'https://via.placeholder.com/96x96?text=User';
//                   }}
//                 />
//               ) : (
//                 <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-2xl font-bold text-brand-orange">
//                   {displayName?.[0]?.toUpperCase() || 'U'}
//                 </div>
//               )}
//             </div>

//             {/* Name */}
//             <h1 className="text-xl font-bold text-white">{displayName}</h1>

//             {/* Username */}
//             <p className="text-gray-400 text-sm mb-3">@{profile.username}</p>

//             {/* Bio */}
//             {profile.bio && (
//               <p className="text-gray-300 text-sm max-w-md mx-auto mb-3">
//                 {profile.bio}
//               </p>
//             )}

//             {/* Location & Join Date */}
//             <div className="flex flex-wrap gap-3 justify-center text-gray-400 text-xs">
//               {profile.location && (
//                 <span className="flex items-center gap-1">
//                   <MapPin className="h-3 w-3" />
//                   {profile.location}
//                 </span>
//               )}

//               {profile.created_at && (
//                 <span className="flex items-center gap-1">
//                   <Calendar className="h-3 w-3" />
//                   Joined {new Date(profile.created_at).getFullYear()}
//                 </span>
//               )}
//             </div>

//             {/* Follow & Direct Message */}
//             {user && !isOwnProfile && (
//               <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto mt-5">
//                 <button
//                   onClick={handleFollow}
//                   className={`w-full px-3 py-2.5 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 ${
//                     isFollowing
//                       ? 'bg-gray-700 text-white border border-gray-600 hover:bg-gray-600'
//                       : 'bg-brand-orange text-white hover:bg-orange-600'
//                   }`}
//                 >
//                   {isFollowing ? (
//                     <UserCheck className="h-4 w-4" />
//                   ) : (
//                     <UserPlus className="h-4 w-4" />
//                   )}
//                   {isFollowing ? 'Following' : 'Follow'}
//                 </button>

//                 <button
//                   onClick={handleMessage}
//                   className="w-full px-3 py-2.5 rounded-xl bg-gray-700 text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-gray-600 transition"
//                 >
//                   <MessageCircle className="h-4 w-4" />
//                   Message
//                 </button>
//               </div>
//             )}

//             {/* Login prompt */}
//             {!user && (
//               <div className="mt-4">
//                 <Link
//                   to="/signin"
//                   className="text-sm text-brand-orange hover:underline"
//                 >
//                   Sign in to follow or message
//                 </Link>
//               </div>
//             )}

//             {/* Sharing buttons */}
//             <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
//               <button
//                 onClick={handleCopyLink}
//                 className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition text-xs font-medium"
//               >
//                 {copied ? (
//                   <Check className="h-4 w-4 text-green-400" />
//                 ) : (
//                   <Copy className="h-4 w-4" />
//                 )}
//                 {copied ? 'Copied' : 'Copy Link'}
//               </button>

//               <button
//                 onClick={handleShare}
//                 className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition text-xs font-medium"
//               >
//                 <Share2 className="h-4 w-4" />
//                 Share
//               </button>

//               <button
//                 onClick={handleWhatsAppShare}
//                 className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition text-xs font-medium"
//               >
//                 <MessageCircle className="h-4 w-4" />
//                 WhatsApp
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* ======================================================
//              STATS ROW
//         ====================================================== */}
//         <div className="bg-gray-900 rounded-xl p-3 sm:p-4 mb-4">
//           <div className="grid grid-cols-4 gap-1 text-center">

//             {/* Products */}
//             <div>
//               <p className="text-xl sm:text-2xl font-bold text-white">
//                 {products.length}
//               </p>
//               <p className="text-gray-400 text-xs mt-1">Products</p>
//             </div>

//             {/* Followers */}
//             <button
//               type="button"
//               onClick={() => openFollowList('followers')}
//               className="rounded-lg hover:bg-gray-800 transition py-1 cursor-pointer"
//             >
//               <p className="text-xl sm:text-2xl font-bold text-white">
//                 {followersCount}
//               </p>
//               <p className="text-gray-400 text-xs mt-1">Followers</p>
//             </button>

//             {/* Following */}
//             <button
//               type="button"
//               onClick={() => openFollowList('following')}
//               className="rounded-lg hover:bg-gray-800 transition py-1 cursor-pointer"
//             >
//               <p className="text-xl sm:text-2xl font-bold text-white">
//                 {followingCount}
//               </p>
//               <p className="text-gray-400 text-xs mt-1">Following</p>
//             </button>

//             {/* Sales */}
//             <div>
//               <p className="text-xl sm:text-2xl font-bold text-white">
//                 {salesCount}
//               </p>
//               <p className="text-gray-400 text-xs mt-1">Sales</p>
//             </div>
//           </div>
//         </div>

//         {/* ======================================================
//              PRODUCTS SECTION
//         ====================================================== */}
//         <div>
//           <h2 className="text-white font-semibold mb-3">
//             Products ({products.length})
//           </h2>

//           {products.length === 0 ? (
//             <div className="text-center py-12 bg-gray-900 rounded-xl">
//               <Package className="h-12 w-12 text-gray-600 mx-auto mb-3" />
//               <p className="text-gray-500 text-sm">No products yet</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-3 gap-2">
//               {products.map((product) => (
//                 <Link
//                   to={`/product/${product.id}`}
//                   key={product.id}
//                   className="group"
//                 >
//                   <div className="aspect-square rounded-lg overflow-hidden bg-gray-800">
//                     <img
//                       src={
//                         getImageUrl(product.images?.[0]) ||
//                         'https://via.placeholder.com/300x300?text=No+Image'
//                       }
//                       alt={product.title}
//                       className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
//                       onError={(e) => {
//                         e.target.onerror = null;
//                         e.target.src =
//                           'https://via.placeholder.com/300x300?text=No+Image';
//                       }}
//                     />
//                   </div>

//                   <p className="text-gray-300 text-xs mt-1 truncate">
//                     {product.title}
//                   </p>

//                   <p className="text-brand-orange text-xs font-semibold">
//                     ₦{(product.price || 0).toLocaleString()}
//                   </p>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ======================================================
//            FOLLOWERS / FOLLOWING MODAL
//       ====================================================== */}
//       {listType && (
//         <div
//           className="fixed inset-0 z-50 bg-black/75 flex items-end sm:items-center justify-center sm:p-4"
//           onClick={() => setListType(null)}
//         >
//           <div
//             className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[85vh] flex flex-col"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Modal Header */}
//             <div className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
//               <div>
//                 <h2 className="text-white font-semibold text-lg">
//                   {listType === 'followers' ? 'Followers' : 'Following'}
//                 </h2>
//                 <p className="text-gray-400 text-xs mt-1">
//                   {listType === 'followers'
//                     ? `${followersCount} followers`
//                     : `${followingCount} following`}
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setListType(null)}
//                 className="p-2 rounded-full bg-gray-800 text-gray-300 hover:bg-gray-700 transition"
//                 aria-label="Close"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//             </div>

//             {/* Modal Content */}
//             <div className="overflow-y-auto flex-1">
//               {listLoading ? (
//                 <div className="flex justify-center py-12">
//                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange" />
//                 </div>
//               ) : listUsers.length === 0 ? (
//                 <div className="text-center py-12 px-4">
//                   <p className="text-gray-400 text-sm">
//                     {listType === 'followers'
//                       ? 'No followers yet.'
//                       : 'Not following anyone yet.'}
//                   </p>
//                 </div>
//               ) : (
//                 <div className="divide-y divide-gray-800">
//                   {listUsers.map((person) => {
//                     const personName =
//                       person.first_name && person.last_name
//                         ? `${person.first_name} ${person.last_name}`
//                         : person.first_name || person.username || 'User';

//                     return (
//                       <button
//                         type="button"
//                         key={person.id}
//                         onClick={() => openPersonProfile(person)}
//                         className="w-full flex items-center gap-3 p-4 text-left hover:bg-gray-800/70 transition"
//                       >
//                         {/* Person Avatar */}
//                         <div className="w-11 h-11 rounded-full bg-gray-800 flex-shrink-0 overflow-hidden">
//                           {person.avatar_url ? (
//                             <img
//                               src={getImageUrl(person.avatar_url)}
//                               alt={personName}
//                               className="w-full h-full object-cover"
//                               onError={(e) => {
//                                 e.target.onerror = null;
//                                 e.target.style.display = 'none';
//                               }}
//                             />
//                           ) : (
//                             <div className="w-full h-full flex items-center justify-center text-brand-orange font-bold">
//                               {personName[0]?.toUpperCase() || 'U'}
//                             </div>
//                           )}
//                         </div>

//                         {/* Person Details */}
//                         <div className="flex-1 min-w-0">
//                           <div className="flex items-center gap-1">
//                             <p className="text-white text-sm font-semibold truncate">
//                               {personName}
//                             </p>
//                             {person.verified_seller && (
//                               <BadgeCheck className="h-4 w-4 text-brand-orange flex-shrink-0" />
//                             )}
//                           </div>
//                           <p className="text-gray-400 text-xs truncate">
//                             @{person.username}
//                           </p>
//                         </div>

//                         <ArrowRight className="h-4 w-4 text-gray-500 flex-shrink-0" />
//                       </button>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PublicProfilePage;

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usersService } from '../../services/users';
import { productsService } from '../../services/products';
import {
  Heart,
  Package,
  UserPlus,
  UserCheck,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Calendar,
  MessageCircle,
  Share2,
  Copy,
  Check,
  X,
  BadgeCheck,
  Crown,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

const PublicProfilePage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [profile, setProfile] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [salesCount, setSalesCount] = useState(0);
  const [copied, setCopied] = useState(false);

  // Followers / Following modal state
  const [listType, setListType] = useState(null);
  const [listUsers, setListUsers] = useState([]);
  const [listLoading, setListLoading] = useState(false);

  useEffect(() => {
    if (userId) {
      loadUserProfile();
    }
  }, [userId]);

  const loadUserProfile = async () => {
    try {
      setLoading(true);

      const data = await usersService.getPublicProfile(userId);

      setProfile(data);
      setFollowersCount(data.followers_count || 0);
      setFollowingCount(data.following_count || 0);
      setSalesCount(data.sales_count || 0);

      setIsFollowing(data.is_following === true);

      let userProducts = [];

      try {
        userProducts = await usersService.getUserProducts(userId);
      } catch (error1) {
        try {
          const allProducts = await productsService.getProducts({
            seller_id: userId,
          });
          userProducts = Array.isArray(allProducts) ? allProducts : [];
        } catch (error2) {
          try {
            const allProducts = await productsService.getProducts({
              limit: 100,
            });
            userProducts = allProducts.filter(
              (p) =>
                p.seller_id === userId ||
                p.seller_id === parseInt(userId)
            );
          } catch (error3) {
            console.error('All methods failed:', error3);
            userProducts = [];
          }
        }
      }

      setProducts(userProducts || []);
    } catch (error) {
      console.error('Failed to load profile:', error);

      if (error.response?.status === 404) {
        toast.error('User not found');
      } else {
        toast.error('Failed to load profile');
      }
    } finally {
      setLoading(false);
    }
  };

  // Open followers or following list
  const openFollowList = async (type) => {
    setListType(type);
    setListUsers([]);
    setListLoading(true);

    try {
      const data =
        type === 'followers'
          ? await usersService.getFollowers(userId, {
                skip: 0,
                limit: 100,
              })
          : await usersService.getFollowing(userId, {
                skip: 0,
                limit: 100,
              });

      setListUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(`Failed to load ${type}:`, error);
      toast.error(
        type === 'followers'
          ? 'Failed to load followers'
          : 'Failed to load following'
      );
    } finally {
      setListLoading(false);
    }
  };

  // Navigate to selected person's profile
  const openPersonProfile = (person) => {
    setListType(null);
    navigate(`/profile/${person.id}`);
  };

  const handleFollow = async () => {
    if (!user) {
      toast.error('Login to follow');
      navigate('/signin');
      return;
    }

    const targetUserId = userId;

    if (user.id === targetUserId || user.id === parseInt(targetUserId)) {
      toast.error('You cannot follow yourself');
      return;
    }

    try {
      if (isFollowing) {
        await usersService.unfollowUser(targetUserId);
        setIsFollowing(false);
        setFollowersCount((prev) => Math.max(0, prev - 1));
        toast.success(
          `Unfollowed ${profile?.first_name || profile?.username}`
        );
      } else {
        await usersService.followUser(targetUserId);
        setIsFollowing(true);
        setFollowersCount((prev) => prev + 1);
        toast.success(
          `Now following ${profile?.first_name || profile?.username}`
        );
      }
    } catch (error) {
      console.error('Follow error:', error);

      if (error.response?.data?.detail === 'Already following this user') {
        setIsFollowing(true);
        toast.info('You are already following this user');
      } else if (
        error.response?.data?.detail === 'You cannot follow yourself'
      ) {
        toast.error('You cannot follow yourself');
      } else {
        toast.error(error.response?.data?.detail || 'Action failed');
      }

      await loadUserProfile();
    }
  };

  const handleMessage = () => {
    if (!user) {
      toast.error('Login to send message');
      navigate('/signin');
      return;
    }

    if (user.id === userId || user.id === parseInt(userId)) {
      toast.error('You cannot message yourself');
      return;
    }

    navigate(`/dashboard/messages?user=${userId}`);
  };

  // Copy profile link
  const handleCopyLink = async () => {
    const url = window.location.href;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success('Profile link copied!');

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);

        setCopied(true);
        toast.success('Profile link copied!');
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackError) {
        toast.error('Unable to copy link');
      }
    }
  };

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile?.first_name || profile?.username} | Profile`,
          url,
        });
      } catch (error) {
        // User cancelled the share sheet
      }
    } else {
      handleCopyLink();
    }
  };

  const handleWhatsAppShare = () => {
    const url = window.location.href;
    const name = profile?.first_name || profile?.username || 'Seller';
    const message = `Check out ${name}'s profile on Nexoleolite: ${url}`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  // Supports Cloudinary and backend-hosted images
  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;

    const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
    return `${backendUrl}${path}`;
  };

  // ======================================================
  // LOADING STATE - LIGHT / DARK THEME
  // ======================================================
  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex justify-center items-center transition-colors">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 dark:border-gray-800 border-t-brand-orange" />
      </div>
    );
  }

  // ======================================================
  // USER NOT FOUND - LIGHT / DARK THEME
  // ======================================================
  if (!profile) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center transition-colors">
        <div className="text-center">
          <p className="text-gray-900 dark:text-white text-xl mb-4">
            User not found
          </p>
          <Link
            to="/shop"
            className="text-brand-orange hover:text-orange-600 dark:hover:text-orange-400 hover:underline"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const isOwnProfile =
    user && (user.id === userId || user.id === parseInt(userId));

  const displayName =
    profile.first_name && profile.last_name
      ? `${profile.first_name} ${profile.last_name}`
      : profile.username;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="max-w-2xl mx-auto px-4 py-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/shop"
            className="text-gray-500 dark:text-gray-400 hover:text-brand-orange transition"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>

        {/* ======================================================
             PUBLIC PROFILE COVER
        ====================================================== */}
        <div className="relative w-full h-40 sm:h-52 md:h-64 rounded-2xl overflow-hidden mb-0 bg-gradient-to-br from-orange-500 via-brand-orange to-amber-400 shadow-sm">
          {profile.cover_url ? (
            <img
              src={getImageUrl(profile.cover_url)}
              alt={`${displayName}'s cover`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
              }}
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-brand-orange to-amber-400" />
              <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border-[30px] border-white/10" />
              <div className="absolute -bottom-28 -left-16 w-72 h-72 rounded-full border-[40px] border-white/10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white/90">
                <Crown className="h-8 w-8 mb-2 opacity-60" />
                <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase opacity-80">
                  Nexoleolite Marketplace
                </span>
              </div>
            </>
          )}
        </div>

        {/* ======================================================
             PROFILE INFO
        ====================================================== */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-b-2xl px-4 sm:px-6 pb-6 mb-6 shadow-sm transition-colors">

          {/* Avatar overlapping cover */}
          <div className="text-center">
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-r from-brand-orange to-orange-400 p-1 mx-auto -mt-12 mb-3 border-4 border-white dark:border-gray-900 shadow-xl">
              {profile.avatar_url ? (
                <img
                  src={getImageUrl(profile.avatar_url)}
                  alt={displayName}
                  className="w-full h-full rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/96x96?text=User';
                  }}
                />
              ) : (
                <div className="w-full h-full rounded-full bg-orange-50 dark:bg-gray-800 flex items-center justify-center text-2xl font-bold text-brand-orange">
                  {displayName?.[0]?.toUpperCase() || 'U'}
                </div>
              )}
            </div>

            {/* Name */}
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              {displayName}
            </h1>

            {/* Username */}
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
              @{profile.username}
            </p>

            {/* Bio */}
            {profile.bio && (
              <p className="text-gray-600 dark:text-gray-300 text-sm max-w-md mx-auto mb-3">
                {profile.bio}
              </p>
            )}

            {/* Location & Join Date */}
            <div className="flex flex-wrap gap-3 justify-center text-gray-500 dark:text-gray-400 text-xs">
              {profile.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {profile.location}
                </span>
              )}

              {profile.created_at && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Joined {new Date(profile.created_at).getFullYear()}
                </span>
              )}
            </div>

            {/* Follow & Direct Message */}
            {user && !isOwnProfile && (
              <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto mt-5">
                <button
                  onClick={handleFollow}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    isFollowing
                      ? 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700'
                      : 'bg-brand-orange text-white hover:bg-orange-600'
                  }`}
                >
                  {isFollowing ? (
                    <UserCheck className="h-4 w-4" />
                  ) : (
                    <UserPlus className="h-4 w-4" />
                  )}
                  {isFollowing ? 'Following' : 'Follow'}
                </button>

                <button
                  onClick={handleMessage}
                  className="w-full px-3 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                  <MessageCircle className="h-4 w-4 text-brand-orange" />
                  Message
                </button>
              </div>
            )}

            {/* Login prompt */}
            {!user && (
              <div className="mt-4">
                <Link
                  to="/signin"
                  className="text-sm text-brand-orange hover:underline"
                >
                  Sign in to follow or message
                </Link>
              </div>
            )}

            {/* Sharing buttons */}
            <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
              <button
                onClick={handleCopyLink}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition text-xs font-medium"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? 'Copied' : 'Copy Link'}
              </button>

              <button
                onClick={handleShare}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition text-xs font-medium"
              >
                <Share2 className="h-4 w-4 text-brand-orange" />
                Share
              </button>

              <button
                onClick={handleWhatsAppShare}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition text-xs font-medium"
              >
                <MessageCircle className="h-4 w-4 text-brand-orange" />
                WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* ======================================================
             STATS ROW
        ====================================================== */}
        <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-3 sm:p-4 mb-4 transition-colors">
          <div className="grid grid-cols-4 gap-1 text-center">

            {/* Products */}
            <div>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {products.length}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                Products
              </p>
            </div>

            {/* Followers */}
            <button
              type="button"
              onClick={() => openFollowList('followers')}
              className="rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition py-1 cursor-pointer"
            >
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {followersCount}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                Followers
              </p>
            </button>

            {/* Following */}
            <button
              type="button"
              onClick={() => openFollowList('following')}
              className="rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition py-1 cursor-pointer"
            >
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {followingCount}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                Following
              </p>
            </button>

            {/* Sales */}
            <div>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {salesCount}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                Sales
              </p>
            </div>
          </div>
        </div>

        {/* ======================================================
             PRODUCTS SECTION
        ====================================================== */}
        <div>
          <h2 className="text-gray-900 dark:text-white font-semibold mb-3">
            Products ({products.length})
          </h2>

          {products.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl transition-colors">
              <Package className="h-12 w-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                No products yet
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {products.map((product) => (
                <Link
                  to={`/product/${product.id}`}
                  key={product.id}
                  className="group"
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-800 transition-colors">
                    <img
                      src={
                        getImageUrl(product.images?.[0]) ||
                        'https://via.placeholder.com/300x300?text=No+Image'
                      }
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          'https://via.placeholder.com/300x300?text=No+Image';
                      }}
                    />
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 text-xs mt-1 truncate">
                    {product.title}
                  </p>

                  <p className="text-brand-orange text-xs font-semibold">
                    ₦{(product.price || 0).toLocaleString()}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ======================================================
           FOLLOWERS / FOLLOWING MODAL
      ====================================================== */}
      {listType && (
        <div
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/75 flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setListType(null)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[85vh] flex flex-col transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200 dark:border-gray-800">
              <div>
                <h2 className="text-gray-900 dark:text-white font-semibold text-lg">
                  {listType === 'followers' ? 'Followers' : 'Following'}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                  {listType === 'followers'
                    ? `${followersCount} followers`
                    : `${followingCount} following`}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setListType(null)}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto flex-1">
              {listLoading ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-200 dark:border-gray-800 border-t-brand-orange" />
                </div>
              ) : listUsers.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    {listType === 'followers'
                      ? 'No followers yet.'
                      : 'Not following anyone yet.'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100 dark:divide-gray-800">
                  {listUsers.map((person) => {
                    const personName =
                      person.first_name && person.last_name
                        ? `${person.first_name} ${person.last_name}`
                        : person.first_name || person.username || 'User';

                    return (
                      <button
                        type="button"
                        key={person.id}
                        onClick={() => openPersonProfile(person)}
                        className="w-full flex items-center gap-3 p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800/70 transition"
                      >
                        {/* Person Avatar */}
                        <div className="w-11 h-11 rounded-full bg-gray-100 dark:bg-gray-800 flex-shrink-0 overflow-hidden border border-gray-200 dark:border-gray-700">
                          {person.avatar_url ? (
                            <img
                              src={getImageUrl(person.avatar_url)}
                              alt={personName}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.style.display = 'none';
                              }}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-brand-orange font-bold">
                              {personName[0]?.toUpperCase() || 'U'}
                            </div>
                          )}
                        </div>

                        {/* Person Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <p className="text-gray-900 dark:text-white text-sm font-semibold truncate">
                              {personName}
                            </p>
                            {person.verified_seller && (
                              <BadgeCheck className="h-4 w-4 text-brand-orange flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-gray-500 dark:text-gray-400 text-xs truncate">
                            @{person.username}
                          </p>
                        </div>

                        <ArrowRight className="h-4 w-4 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PublicProfilePage;
