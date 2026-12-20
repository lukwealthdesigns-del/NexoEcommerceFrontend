



// import React, { useState, useEffect, useRef } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import {
//   Search, MapPin, Star, TrendingUp, ChevronRight, ChevronLeft,
//   ShoppingBag, ArrowRight, Zap, Shield, Truck, Heart, Crown,
//   Store, Users, X, Loader2,
// } from 'lucide-react';

// import ProductCard from '../../components/ui/ProductCard';
// import AdsCarousel from '../../components/common/AdsCarousel';
// import { productsService } from '../../services/products';
// import { usersService } from '../../services/users';
// import { premiumService } from '../../services/premium';
// import { useAuthStore } from '../../store/authStore';

// const PREMIUM_SELLER_TIERS = [
//   { name: 'Gold', accent: '#fbbf24', soft: 'rgba(251,191,36,.16)', border: 'rgba(251,191,36,.78)', glow: 'rgba(245,158,11,.72)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(245,158,11,.78), transparent 34%), linear-gradient(155deg,#090909 0%,#21150b 42%,#050505 70%,#5a2b08 100%)' },
//   { name: 'Silver', accent: '#d1d5db', soft: 'rgba(209,213,219,.16)', border: 'rgba(209,213,219,.78)', glow: 'rgba(203,213,225,.7)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(203,213,225,.58), transparent 34%), linear-gradient(155deg,#080a0d 0%,#252a31 42%,#080a0d 72%,#59616b 100%)' },
//   { name: 'Bronze', accent: '#cd7f32', soft: 'rgba(205,127,50,.17)', border: 'rgba(205,127,50,.8)', glow: 'rgba(205,127,50,.72)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(205,127,50,.7), transparent 34%), linear-gradient(155deg,#100905 0%,#2b180d 42%,#090604 72%,#633719 100%)' },
//   { name: 'Platinum', accent: '#9ca3af', soft: 'rgba(156,163,175,.17)', border: 'rgba(156,163,175,.8)', glow: 'rgba(156,163,175,.7)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(156,163,175,.58), transparent 34%), linear-gradient(155deg,#08090c 0%,#252a35 42%,#08090c 72%,#555d6d 100%)' },
//   { name: 'Diamond', accent: '#67e8f9', soft: 'rgba(103,232,249,.15)', border: 'rgba(103,232,249,.78)', glow: 'rgba(34,211,238,.68)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(34,211,238,.55), transparent 34%), linear-gradient(155deg,#061014 0%,#102a32 42%,#050b10 72%,#15566a 100%)' },
//   { name: 'Ruby', accent: '#fb7185', soft: 'rgba(251,113,133,.16)', border: 'rgba(251,113,133,.8)', glow: 'rgba(244,63,94,.68)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(244,63,94,.62), transparent 34%), linear-gradient(155deg,#100609 0%,#32101b 42%,#090407 72%,#681b32 100%)' },
//   { name: 'Sapphire', accent: '#60a5fa', soft: 'rgba(96,165,250,.16)', border: 'rgba(96,165,250,.8)', glow: 'rgba(59,130,246,.7)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(59,130,246,.62), transparent 34%), linear-gradient(155deg,#050914 0%,#101e3c 42%,#050811 72%,#173d78 100%)' },
//   { name: 'Emerald', accent: '#34d399', soft: 'rgba(52,211,153,.16)', border: 'rgba(52,211,153,.8)', glow: 'rgba(16,185,129,.68)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(16,185,129,.58), transparent 34%), linear-gradient(155deg,#04100c 0%,#103026 42%,#040a08 72%,#145c43 100%)' },
//   { name: 'Amethyst', accent: '#c4b5fd', soft: 'rgba(196,181,253,.16)', border: 'rgba(196,181,253,.8)', glow: 'rgba(139,92,246,.7)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(139,92,246,.62), transparent 34%), linear-gradient(155deg,#0b0712 0%,#24143a 42%,#08050e 72%,#4b2875 100%)' },
//   { name: 'Onyx', accent: '#e5e7eb', soft: 'rgba(229,231,235,.14)', border: 'rgba(107,114,128,.9)', glow: 'rgba(107,114,128,.65)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(107,114,128,.62), transparent 34%), linear-gradient(155deg,#030303 0%,#171717 42%,#050505 72%,#383838 100%)' },
// ];

// const LandingPage = () => {
//   const navigate = useNavigate();
//   const { user, isAuthenticated } = useAuthStore();

//   const [featuredProducts, setFeaturedProducts] = useState([]);
//   const [promotedProducts, setPromotedProducts] = useState([]);
//   const [promotedBackgroundIndex, setPromotedBackgroundIndex] = useState(0);
//   const [trendingBackgroundIndex, setTrendingBackgroundIndex] = useState(0);
//   const promotedWheelRef = useRef(null);
//   const promotedDragRef = useRef({ active: false, startX: 0, startTime: 0, duration: 34000, animation: null });
//   const [discountProducts, setDiscountProducts] = useState([]);
//   const [trendingProducts, setTrendingProducts] = useState([]);
//   const [newArrivals, setNewArrivals] = useState([]);

//   // PREMIUM SELLERS
//   const [premiumSellers, setPremiumSellers] = useState([]);
//   const [premiumSellersLoading, setPremiumSellersLoading] = useState(true);
//   const [premiumSellerProducts, setPremiumSellerProducts] = useState({});
//   const premiumCarouselRef = useRef(null);
//   const premiumActiveIndexRef = useRef(0);
//   const touchStartXRef = useRef(null);
//   const [premiumActiveIndex, setPremiumActiveIndex] = useState(0);
//   const [premiumCarouselPaused, setPremiumCarouselPaused] = useState(false);

//   // SELLER SEARCH
//   const [sellerSearchQuery, setSellerSearchQuery] = useState('');
//   const [sellerSearchResults, setSellerSearchResults] = useState([]);
//   const [sellerSearchLoading, setSellerSearchLoading] = useState(false);
//   const [sellerSearchError, setSellerSearchError] = useState('');
//   const [sellerSearchPlaceholder, setSellerSearchPlaceholder] = useState('');

//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedMainCategory, setSelectedMainCategory] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('');
//   const [selectedSubcategory, setSelectedSubcategory] = useState('');
//   const [categoryLevel, setCategoryLevel] = useState('main');
//   const [activeMainCategory, setActiveMainCategory] = useState(null);
//   const [activeCategory, setActiveCategory] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [heroImageIndex, setHeroImageIndex] = useState(0);
//   const [searchPlaceholder, setSearchPlaceholder] = useState('');

//   // Rotate through real promoted-product photos in the section background.
//   useEffect(() => {
//     const imageCount = promotedProducts
//       .map((product) => getSellerProductImage(product))
//       .filter(Boolean).length;
//     if (imageCount < 2) return undefined;
//     const timer = window.setInterval(() => {
//       setPromotedBackgroundIndex((current) => (current + 1) % imageCount);
//     }, 6500);
//     return () => window.clearInterval(timer);
//   }, [promotedProducts]);

//   // Give Trending Now its own automatic background slideshow, independent of
//   // the product cards and the Promoted Products background.
//   useEffect(() => {
//     const imageCount = trendingProducts
//       .map((product) => getSellerProductImage(product))
//       .filter(Boolean)
//       .filter((image, index, images) => images.indexOf(image) === index).length;
//     if (imageCount < 2) return undefined;
//     const timer = window.setInterval(() => {
//       setTrendingBackgroundIndex((current) => (current + 1) % imageCount);
//     }, 6000);
//     return () => window.clearInterval(timer);
//   }, [trendingProducts]);

//   // ANIMATED SEARCH PLACEHOLDER
//   useEffect(() => {
//     const phrases = [
//       'What are you looking for?',
//       'Search phones, laptops, and electronics...',
//       'Find fashion, shoes, and accessories...',
//       'Discover something amazing...',
//       'Search for your favorite products...',
//     ];

//     let phraseIndex = 0;
//     let characterIndex = 0;
//     let deleting = false;
//     let timeout;

//     const animatePlaceholder = () => {
//       const currentPhrase = phrases[phraseIndex];

//       if (!deleting) {
//         characterIndex++;
//         setSearchPlaceholder(currentPhrase.substring(0, characterIndex));

//         if (characterIndex >= currentPhrase.length) {
//           deleting = true;
//           timeout = setTimeout(animatePlaceholder, 1800);
//           return;
//         }

//         timeout = setTimeout(animatePlaceholder, 75);
//       } else {
//         characterIndex--;
//         setSearchPlaceholder(currentPhrase.substring(0, characterIndex));

//         if (characterIndex <= 0) {
//           deleting = false;
//           phraseIndex = (phraseIndex + 1) % phrases.length;
//           timeout = setTimeout(animatePlaceholder, 400);
//           return;
//         }

//         timeout = setTimeout(animatePlaceholder, 35);
//       }
//     };

//     animatePlaceholder();

//     return () => clearTimeout(timeout);
//   }, []);

//   // SELLER SEARCH PLACEHOLDER TYPEWRITER
//   useEffect(() => {
//     const phrases = [
//       'Search for a seller by name...',
//       'Find a store or username...',
//       'Discover sellers on Nexoleolite...',
//     ];

//     let phraseIndex = 0;
//     let characterIndex = 0;
//     let deleting = false;
//     let timeout;

//     const animateSellerPlaceholder = () => {
//       const phrase = phrases[phraseIndex];

//       if (!deleting) {
//         characterIndex += 1;
//         setSellerSearchPlaceholder(phrase.substring(0, characterIndex));
//         if (characterIndex >= phrase.length) {
//           deleting = true;
//           timeout = setTimeout(animateSellerPlaceholder, 1500);
//           return;
//         }
//         timeout = setTimeout(animateSellerPlaceholder, 70);
//       } else {
//         characterIndex -= 1;
//         setSellerSearchPlaceholder(phrase.substring(0, characterIndex));
//         if (characterIndex <= 0) {
//           deleting = false;
//           phraseIndex = (phraseIndex + 1) % phrases.length;
//           timeout = setTimeout(animateSellerPlaceholder, 350);
//           return;
//         }
//         timeout = setTimeout(animateSellerPlaceholder, 32);
//       }
//     };

//     animateSellerPlaceholder();
//     return () => clearTimeout(timeout);
//   }, []);

//   // COMPLETE THREE-LEVEL MARKETPLACE TAXONOMY
//   // Keep these labels consistent with product upload and the Shop page.
//   const categoryImages = {
//     'Electronics': [
//       'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Phones & Tablets': [
//       'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Computers & Accessories': [
//       'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Fashion & Clothing': [
//       'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Shoes & Footwear': [
//       'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Bags, Luggage & Accessories': [
//       'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Home, Furniture & Decor': [
//       'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Home Appliances': [
//       'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Beauty & Personal Care': [
//       'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Health & Wellness': [
//       'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Baby, Kids & Maternity': [
//       'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Toys, Games & Gaming': [
//       'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Sports & Outdoors': [
//       'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Food & Groceries': [
//       'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Agriculture & Farming': [
//       'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&h=650&q=85',
//       'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&h=650&q=85',
//     ],
//     'Automobiles & Vehicles': [
//       'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Property & Real Estate': [
//       'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Industrial & Commercial Equipment': [
//       'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Building, Construction & Plumbing': [
//       'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Books, Education & Stationery': [
//       'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Arts, Crafts & Musical Instruments': [
//       'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Pets & Animals': [
//       'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Services': [
//       'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Travel, Tourism & Hospitality': [
//       'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Office & Business Supplies': [
//       'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Security & Safety': [
//       'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Renewable Energy & Solar': [
//       'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Garden, Outdoor & Pet Supplies': [
//       'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//     'Other Products': [
//       'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=700&h=500&q=85',
//       'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&h=500&q=85',
//     ],
//   };

//   // Shared three-level taxonomy: keep LandingPage aligned with product uploads.
//   const PRODUCT_CATEGORIES = {
//     'Electronics': {
//       'Televisions': ['LED TVs', 'OLED TVs', 'QLED TVs', 'Smart TVs', 'Android TVs', 'Projectors', 'TV Accessories'],
//       'Audio & Sound': ['Speakers', 'Home Theatres', 'Soundbars', 'Headphones', 'Earphones', 'Microphones', 'Amplifiers', 'Radios'],
//       'Cameras & Photography': ['Digital Cameras', 'DSLR Cameras', 'Mirrorless Cameras', 'Action Cameras', 'Security Cameras', 'Camera Lenses', 'Camera Accessories'],
//       'Video Equipment': ['Projectors', 'Video Recorders', 'Streaming Devices', 'Video Accessories'],
//       'Accessories': ['Chargers', 'Power Banks', 'Cables', 'Adapters', 'Remote Controls', 'Batteries', 'Memory Cards'],
//       'Smart Home': ['Smart Lights', 'Smart Plugs', 'Smart Speakers', 'Smart Sensors', 'Smart Doorbells', 'Home Automation'],
//       'Gaming Electronics': ['Gaming Consoles', 'Gaming Controllers', 'VR Headsets', 'Gaming Accessories'],
//       'Other Electronics': ['Other Electronic Devices', 'Electronic Parts', 'Other Accessories'],
//     },
  
//     'Phones & Tablets': {
//       'Mobile Phones': ['Android Phones', 'iPhones', 'Basic Phones', 'Feature Phones', 'Refurbished Phones'],
//       'Tablets': ['Android Tablets', 'iPads', 'Windows Tablets', 'Kids Tablets', 'Drawing Tablets'],
//       'Phone Accessories': ['Phone Cases', 'Screen Protectors', 'Chargers', 'Power Banks', 'Phone Holders', 'Cables', 'Phone Batteries'],
//       'Smart Watches': ['Apple Watches', 'Samsung Watches', 'Fitness Watches', 'Other Smart Watches'],
//       'Phone Parts': ['Screens', 'Batteries', 'Charging Ports', 'Cameras', 'Phone Boards', 'Other Phone Parts'],
//       'Other Mobile Devices': ['Mobile Hotspots', 'Feature Devices', 'Other Mobile Accessories'],
//     },
  
//     'Computers & Accessories': {
//       'Laptops': ['Windows Laptops', 'MacBooks', 'Chromebooks', 'Gaming Laptops', 'Business Laptops', 'Laptop Parts'],
//       'Desktop Computers': ['Desktop PCs', 'All-in-One Computers', 'Gaming Desktops', 'Workstations', 'Mini PCs'],
//       'Computer Accessories': ['Keyboards', 'Mice', 'Monitors', 'Webcams', 'Laptop Bags', 'Laptop Stands', 'Cooling Pads'],
//       'Computer Components': ['Processors', 'Motherboards', 'RAM', 'Graphics Cards', 'Hard Drives', 'SSDs', 'Power Supplies', 'Computer Cases'],
//       'Networking': ['Routers', 'Modems', 'Switches', 'Network Cables', 'Wi-Fi Adapters', 'Range Extenders'],
//       'Printers & Scanners': ['Inkjet Printers', 'Laser Printers', 'Photocopiers', 'Scanners', 'Printer Ink', 'Toners'],
//       'Storage Devices': ['Flash Drives', 'External Hard Drives', 'Memory Cards', 'External SSDs'],
//       'Software': ['Operating Systems', 'Business Software', 'Security Software', 'Productivity Software', 'Other Software'],
//     },
  
//     'Fashion & Clothing': {
//       'Men Clothing': ['Shirts', 'T-Shirts', 'Trousers', 'Jeans', 'Shorts', 'Suits', 'Traditional Wear', 'Jackets', 'Underwear', 'Sportswear'],
//       'Women Clothing': ['Dresses', 'Tops', 'Blouses', 'Skirts', 'Trousers', 'Jeans', 'Jumpsuits', 'Traditional Wear', 'Jackets', 'Lingerie'],
//       'Unisex Clothing': ['T-Shirts', 'Hoodies', 'Sweatshirts', 'Jeans', 'Jackets', 'Tracksuits'],
//       'Children Clothing': ['Baby Clothes', 'Boys Clothing', 'Girls Clothing', 'School Uniforms', 'Children Traditional Wear'],
//       'Traditional & Cultural Wear': ['Ankara', 'Agbada', 'Kaftans', 'Senator Wear', 'Boubou', 'Native Blouses', 'Traditional Accessories'],
//       'Wedding & Occasion Wear': ['Wedding Dresses', 'Bridesmaid Dresses', 'Evening Gowns', 'Party Wear', 'Ceremonial Wear'],
//       'Fabric & Textiles': ['Ankara Fabrics', 'Lace Fabrics', 'Aso Oke', 'Cotton Fabrics', 'Silk Fabrics', 'Chiffon', 'Other Fabrics'],
//     },
  
//     'Shoes & Footwear': {
//       'Men Shoes': ['Sneakers', 'Formal Shoes', 'Loafers', 'Sandals', 'Slippers', 'Boots', 'Sports Shoes'],
//       'Women Shoes': ['Heels', 'Flats', 'Sneakers', 'Sandals', 'Slippers', 'Boots', 'Wedges'],
//       'Children Shoes': ['Baby Shoes', 'School Shoes', 'Children Sneakers', 'Sandals', 'Slippers'],
//       'Sports Footwear': ['Running Shoes', 'Football Boots', 'Basketball Shoes', 'Training Shoes', 'Hiking Boots'],
//       'Shoe Accessories': ['Shoe Care', 'Insoles', 'Laces', 'Shoe Racks', 'Shoe Storage'],
//     },
  
//     'Bags, Luggage & Accessories': {
//       'Bags': ['Handbags', 'Backpacks', 'School Bags', 'Laptop Bags', 'Travel Bags', 'Crossbody Bags', 'Tote Bags', 'Wallets'],
//       'Luggage': ['Suitcases', 'Travel Boxes', 'Travel Backpacks', 'Luggage Sets'],
//       'Fashion Accessories': ['Belts', 'Caps', 'Hats', 'Scarves', 'Sunglasses', 'Gloves', 'Ties'],
//       'Jewellery': ['Necklaces', 'Bracelets', 'Rings', 'Earrings', 'Anklets', 'Watches', 'Jewellery Sets'],
//       'Watches': ['Men Watches', 'Women Watches', 'Luxury Watches', 'Digital Watches', 'Smart Watches'],
//     },
  
//     'Home, Furniture & Decor': {
//       'Living Room Furniture': ['Sofas', 'Chairs', 'Coffee Tables', 'TV Stands', 'Shelves', 'Side Tables'],
//       'Bedroom Furniture': ['Beds', 'Wardrobes', 'Dressers', 'Bedside Tables', 'Mattresses', 'Bedroom Sets'],
//       'Dining Furniture': ['Dining Tables', 'Dining Chairs', 'Dining Sets', 'Bar Stools'],
//       'Office Furniture': ['Office Chairs', 'Office Desks', 'Filing Cabinets', 'Bookshelves', 'Reception Furniture'],
//       'Kitchen Furniture': ['Kitchen Cabinets', 'Kitchen Shelves', 'Kitchen Tables', 'Pantry Storage'],
//       'Home Decor': ['Wall Art', 'Mirrors', 'Rugs', 'Curtains', 'Cushions', 'Vases', 'Clocks', 'Decorative Items'],
//       'Lighting': ['Ceiling Lights', 'Chandeliers', 'Table Lamps', 'Floor Lamps', 'Wall Lights', 'Outdoor Lighting'],
//       'Home Storage': ['Storage Boxes', 'Shelves', 'Cabinets', 'Organizers', 'Laundry Baskets'],
//       'Bathroom Accessories': ['Bathroom Cabinets', 'Shower Accessories', 'Bathroom Mirrors', 'Towel Racks', 'Bath Mats'],
//     },
  
//     'Home Appliances': {
//       'Kitchen Appliances': ['Refrigerators', 'Freezers', 'Microwaves', 'Blenders', 'Mixers', 'Air Fryers', 'Toasters', 'Rice Cookers', 'Electric Kettles', 'Cookers'],
//       'Laundry Appliances': ['Washing Machines', 'Dryers', 'Irons', 'Steamers'],
//       'Cooling Appliances': ['Air Conditioners', 'Fans', 'Air Coolers', 'Air Purifiers'],
//       'Cleaning Appliances': ['Vacuum Cleaners', 'Pressure Washers', 'Steam Cleaners', 'Floor Cleaners'],
//       'Water Appliances': ['Water Dispensers', 'Water Purifiers', 'Water Heaters', 'Pumps'],
//       'Home Appliance Accessories': ['Appliance Parts', 'Remote Controls', 'Replacement Filters', 'Other Accessories'],
//     },
  
//     'Beauty & Personal Care': {
//       'Skincare': ['Face Creams', 'Moisturizers', 'Cleansers', 'Serums', 'Sunscreens', 'Face Masks', 'Body Lotions'],
//       'Makeup': ['Foundation', 'Powder', 'Lipsticks', 'Lip Gloss', 'Eyeshadow', 'Mascara', 'Makeup Brushes'],
//       'Hair Care': ['Shampoos', 'Conditioners', 'Hair Oils', 'Hair Creams', 'Wigs', 'Hair Extensions', 'Hair Accessories'],
//       'Hair Styling Tools': ['Hair Dryers', 'Straighteners', 'Curling Irons', 'Clippers', 'Trimmers'],
//       'Fragrances': ['Perfumes', 'Body Sprays', 'Deodorants', 'Essential Oils'],
//       'Nail Care': ['Nail Polish', 'Artificial Nails', 'Nail Kits', 'Nail Tools'],
//       'Bath & Body': ['Bath Soaps', 'Body Wash', 'Body Scrubs', 'Bath Sets', 'Personal Hygiene'],
//       'Beauty Equipment': ['Facial Machines', 'Makeup Mirrors', 'Beauty Chairs', 'Salon Equipment'],
//     },
  
//     'Health & Wellness': {
//       'Health Equipment': ['Blood Pressure Monitors', 'Thermometers', 'Glucometers', 'Nebulizers', 'Medical Scales'],
//       'Mobility & Support': ['Wheelchairs', 'Walking Sticks', 'Crutches', 'Support Braces', 'Mobility Aids'],
//       'First Aid': ['First Aid Kits', 'Bandages', 'Medical Dressings', 'Safety Supplies'],
//       'Fitness & Wellness': ['Massage Equipment', 'Yoga Accessories', 'Wellness Devices', 'Recovery Equipment'],
//       'Medical Supplies': ['Medical Consumables', 'Protective Equipment', 'Clinical Supplies', 'Other Medical Supplies'],
//     },
  
//     'Baby, Kids & Maternity': {
//       'Baby Clothing': ['Baby Bodysuits', 'Baby Dresses', 'Baby Sets', 'Baby Sleepwear', 'Baby Shoes'],
//       'Baby Feeding': ['Baby Bottles', 'Feeding Sets', 'Breast Pumps', 'Sterilizers', 'High Chairs'],
//       'Baby Nursery': ['Baby Cots', 'Cribs', 'Bassinets', 'Baby Mattresses', 'Changing Tables'],
//       'Baby Transport': ['Baby Strollers', 'Car Seats', 'Baby Carriers', 'Travel Systems'],
//       'Baby Care': ['Diapers', 'Wipes', 'Baby Bath Products', 'Baby Monitors', 'Baby Grooming'],
//       'Maternity': ['Maternity Dresses', 'Maternity Tops', 'Maternity Trousers', 'Nursing Wear', 'Maternity Accessories'],
//       'Kids Accessories': ['School Bags', 'Kids Watches', 'Hair Accessories', 'Kids Sunglasses'],
//     },
  
//     'Toys, Games & Gaming': {
//       'Toys': ['Educational Toys', 'Building Blocks', 'Dolls', 'Action Figures', 'Soft Toys', 'Remote Control Toys'],
//       'Outdoor Toys': ['Bicycles', 'Scooters', 'Ride-on Toys', 'Outdoor Play Sets', 'Slides'],
//       'Board Games': ['Board Games', 'Card Games', 'Puzzles', 'Family Games'],
//       'Video Games': ['PlayStation Games', 'Xbox Games', 'Nintendo Games', 'PC Games'],
//       'Gaming Consoles': ['PlayStation', 'Xbox', 'Nintendo Switch', 'Other Consoles'],
//       'Gaming Accessories': ['Controllers', 'Gaming Headsets', 'Gaming Chairs', 'Gaming Keyboards', 'Gaming Mice'],
//       'Musical & Learning Toys': ['Musical Toys', 'Science Kits', 'Learning Tablets', 'STEM Toys'],
//     },
  
//     'Sports & Outdoors': {
//       'Fitness Equipment': ['Treadmills', 'Exercise Bikes', 'Dumbbells', 'Weight Plates', 'Resistance Bands', 'Gym Benches'],
//       'Team Sports': ['Football Equipment', 'Basketball Equipment', 'Volleyball Equipment', 'Rugby Equipment'],
//       'Outdoor Recreation': ['Camping Gear', 'Hiking Gear', 'Tents', 'Sleeping Bags', 'Outdoor Backpacks'],
//       'Cycling': ['Bicycles', 'Mountain Bikes', 'Road Bikes', 'Bike Accessories', 'Helmets'],
//       'Swimming': ['Swimming Goggles', 'Swimwear', 'Swimming Accessories', 'Training Equipment'],
//       'Racket Sports': ['Tennis Equipment', 'Badminton Equipment', 'Table Tennis Equipment'],
//       'Sportswear': ['Sports Jerseys', 'Tracksuits', 'Sports Shorts', 'Sports Bras', 'Sports Socks'],
//       'Sports Accessories': ['Water Bottles', 'Sports Bags', 'Protective Gear', 'Fitness Trackers'],
//     },
  
//     'Food & Groceries': {
//       'Food Staples': ['Rice', 'Beans', 'Garri', 'Yam', 'Flour', 'Semolina', 'Pasta', 'Noodles'],
//       'Fresh Produce': ['Fruits', 'Vegetables', 'Tubers', 'Fresh Herbs'],
//       'Meat & Poultry': ['Beef', 'Chicken', 'Turkey', 'Goat Meat', 'Pork'],
//       'Fish & Seafood': ['Fresh Fish', 'Frozen Fish', 'Dried Fish', 'Seafood'],
//       'Dairy & Eggs': ['Milk', 'Cheese', 'Yoghurt', 'Butter', 'Eggs'],
//       'Drinks & Beverages': ['Water', 'Juices', 'Soft Drinks', 'Tea', 'Coffee', 'Malt Drinks'],
//       'Snacks & Confectionery': ['Biscuits', 'Chocolates', 'Sweets', 'Chips', 'Nuts'],
//       'Cooking Ingredients': ['Spices', 'Seasonings', 'Cooking Oil', 'Sauces', 'Condiments'],
//       'Bakery': ['Bread', 'Cakes', 'Pastries', 'Doughnuts', 'Baking Supplies'],
//       'Packaged & Canned Foods': ['Canned Foods', 'Packaged Meals', 'Breakfast Foods', 'Instant Foods'],
//     },
  
//     'Agriculture & Farming': {
//       'Farm Produce': ['Grains', 'Tubers', 'Vegetables', 'Fruits', 'Cash Crops'],
//       'Livestock': ['Poultry', 'Cattle', 'Goats', 'Sheep', 'Pigs', 'Fish'],
//       'Farm Equipment': ['Tractors', 'Ploughs', 'Harvesters', 'Irrigation Equipment', 'Sprayers'],
//       'Farm Tools': ['Cutlasses', 'Hoes', 'Shovels', 'Rakes', 'Pruning Tools'],
//       'Seeds & Seedlings': ['Crop Seeds', 'Vegetable Seeds', 'Fruit Seedlings', 'Tree Seedlings'],
//       'Animal Feed & Supplies': ['Poultry Feed', 'Fish Feed', 'Livestock Feed', 'Animal Housing'],
//       'Fertilizers & Soil Care': ['Organic Fertilizers', 'Chemical Fertilizers', 'Soil Enhancers', 'Compost'],
//       'Agricultural Processing': ['Grinding Machines', 'Threshers', 'Dryers', 'Processing Equipment'],
//     },
  
//     'Automobiles & Vehicles': {
//       'Cars': ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Wagon', 'Pickup', 'Luxury Cars'],
//       'Motorcycles': ['Motorbikes', 'Scooters', 'Tricycles', 'Electric Motorcycles'],
//       'Commercial Vehicles': ['Buses', 'Trucks', 'Vans', 'Buses & Coasters'],
//       'Vehicle Parts': ['Engine Parts', 'Body Parts', 'Suspension Parts', 'Brakes', 'Transmission Parts', 'Electrical Parts'],
//       'Car Accessories': ['Car Mats', 'Seat Covers', 'Car Cameras', 'Car Chargers', 'Car Audio', 'Car Organizers'],
//       'Tyres & Wheels': ['Car Tyres', 'Motorcycle Tyres', 'Rims', 'Alloy Wheels', 'Wheel Accessories'],
//       'Vehicle Care': ['Car Cleaning', 'Polishes', 'Car Wash Equipment', 'Vehicle Maintenance Tools'],
//       'Automotive Electronics': ['Car Stereos', 'GPS Devices', 'Dash Cameras', 'Parking Sensors', 'Car Alarms'],
//       'Vehicle Rentals': ['Car Hire', 'Bus Hire', 'Truck Hire', 'Motorcycle Hire'],
//     },
  
//     'Property & Real Estate': {
//       'Residential Properties': ['Houses for Sale', 'Houses for Rent', 'Apartments for Sale', 'Apartments for Rent', 'Duplexes', 'Bungalows'],
//       'Commercial Properties': ['Office Spaces', 'Shops', 'Warehouses', 'Commercial Buildings', 'Hotels'],
//       'Land & Plots': ['Residential Land', 'Commercial Land', 'Agricultural Land', 'Industrial Land'],
//       'Short Let & Vacation': ['Short Let Apartments', 'Holiday Homes', 'Serviced Apartments', 'Guest Houses'],
//       'Property Development': ['New Developments', 'Estate Projects', 'Building Projects'],
//       'Property Services': ['Property Management', 'Real Estate Consultancy', 'Property Valuation', 'Property Inspection'],
//     },
  
//     'Industrial & Commercial Equipment': {
//       'Industrial Machinery': ['Generators', 'Compressors', 'Welding Machines', 'CNC Machines', 'Production Machines'],
//       'Construction Equipment': ['Excavators', 'Bulldozers', 'Cranes', 'Concrete Mixers', 'Scaffolding'],
//       'Power & Electrical Equipment': ['Generators', 'Transformers', 'Inverters', 'Solar Equipment', 'Electrical Panels'],
//       'Safety Equipment': ['Safety Boots', 'Hard Hats', 'Protective Clothing', 'Safety Goggles', 'Fire Extinguishers'],
//       'Tools & Hardware': ['Power Tools', 'Hand Tools', 'Drills', 'Grinders', 'Wrenches', 'Tool Sets'],
//       'Office & Commercial Equipment': ['POS Machines', 'Cash Registers', 'Barcode Scanners', 'Office Machines'],
//       'Packaging Equipment': ['Packaging Machines', 'Sealing Machines', 'Label Printers', 'Packaging Materials'],
//       'Restaurant & Catering Equipment': ['Commercial Ovens', 'Freezers', 'Industrial Mixers', 'Kitchen Equipment'],
//     },
  
//     'Building, Construction & Plumbing': {
//       'Building Materials': ['Cement', 'Blocks', 'Bricks', 'Roofing Sheets', 'Tiles', 'Glass'],
//       'Plumbing': ['Pipes', 'Fittings', 'Taps', 'Water Tanks', 'Water Pumps', 'Bathroom Fixtures'],
//       'Electrical Materials': ['Cables', 'Sockets', 'Switches', 'Circuit Breakers', 'Lighting Materials'],
//       'Doors & Windows': ['Security Doors', 'Wooden Doors', 'Aluminium Windows', 'Glass Doors', 'Window Accessories'],
//       'Paints & Finishes': ['Wall Paints', 'Wood Paints', 'Primers', 'Varnishes', 'Wallpapers'],
//       'Flooring & Tiles': ['Ceramic Tiles', 'Porcelain Tiles', 'Marble', 'Vinyl Flooring', 'Wood Flooring'],
//       'Roofing & Ceiling': ['Roofing Sheets', 'Ceiling Boards', 'Roof Accessories', 'Insulation'],
//     },
  
//     'Books, Education & Stationery': {
//       'Books': ['Fiction', 'Non-Fiction', 'Textbooks', 'Children Books', 'Religious Books', 'Business Books'],
//       'School Supplies': ['Notebooks', 'Pens', 'Pencils', 'School Bags', 'Geometry Sets', 'Art Supplies'],
//       'Office Stationery': ['Paper', 'Files', 'Folders', 'Staplers', 'Office Organizers'],
//       'Educational Materials': ['Learning Charts', 'Teaching Aids', 'Educational Kits', 'Study Materials'],
//       'Musical Education': ['Music Books', 'Music Learning Kits', 'Sheet Music'],
//       'Professional & Exam Materials': ['Exam Preparation', 'Professional Study Guides', 'Past Questions'],
//     },
  
//     'Arts, Crafts & Musical Instruments': {
//       'Musical Instruments': ['Keyboards', 'Pianos', 'Guitars', 'Drums', 'Violins', 'Wind Instruments'],
//       'Studio & Music Equipment': ['Mixers', 'Audio Interfaces', 'Studio Monitors', 'Microphones', 'DJ Equipment'],
//       'Art Supplies': ['Paints', 'Brushes', 'Canvases', 'Drawing Pencils', 'Easels'],
//       'Handmade Crafts': ['Handmade Jewellery', 'Decorative Crafts', 'Wood Crafts', 'Textile Crafts'],
//       'Photography & Art': ['Art Prints', 'Photographs', 'Paintings', 'Sculptures'],
//       'Craft Materials': ['Beads', 'Threads', 'Yarns', 'Fabrics', 'Craft Tools'],
//     },
  
//     'Pets & Animals': {
//       'Dogs': ['Puppies', 'Adult Dogs', 'Dog Food', 'Dog Accessories', 'Dog Grooming'],
//       'Cats': ['Kittens', 'Adult Cats', 'Cat Food', 'Cat Accessories', 'Cat Litter'],
//       'Birds': ['Parrots', 'Pet Birds', 'Bird Cages', 'Bird Food'],
//       'Fish & Aquatics': ['Aquarium Fish', 'Fish Tanks', 'Aquarium Equipment', 'Fish Food'],
//       'Other Pets': ['Rabbits', 'Hamsters', 'Turtles', 'Other Small Pets'],
//       'Pet Accessories': ['Pet Beds', 'Pet Carriers', 'Leashes', 'Collars', 'Feeding Bowls'],
//       'Pet Services': ['Pet Grooming', 'Pet Boarding', 'Pet Training', 'Veterinary Services'],
//     },
  
//     'Services': {
//       'Home Services': ['Cleaning', 'Plumbing', 'Electrical Repairs', 'Painting', 'Carpentry', 'Gardening'],
//       'Professional Services': ['Legal Services', 'Accounting', 'Consulting', 'Business Registration', 'Tax Services'],
//       'Technology Services': ['Web Development', 'Software Development', 'IT Support', 'Cybersecurity', 'Data Services'],
//       'Design & Creative Services': ['Graphic Design', 'UI/UX Design', 'Photography', 'Video Editing', 'Animation'],
//       'Marketing & Advertising': ['Digital Marketing', 'Social Media Management', 'SEO', 'Advertising', 'Branding'],
//       'Education & Training': ['Tutoring', 'Online Courses', 'Vocational Training', 'Corporate Training'],
//       'Transport & Logistics': ['Moving Services', 'Delivery', 'Haulage', 'Courier Services'],
//       'Events & Entertainment': ['Event Planning', 'Catering', 'DJ Services', 'MC Services', 'Live Entertainment'],
//       'Beauty Services': ['Hair Styling', 'Barbing', 'Makeup', 'Nail Services', 'Spa Services'],
//       'Automotive Services': ['Car Repairs', 'Car Wash', 'Auto Electrical', 'Vehicle Inspection'],
//       'Other Services': ['General Services', 'Repairs', 'Maintenance', 'Other Professional Services'],
//     },
  
//     'Travel, Tourism & Hospitality': {
//       'Travel Services': ['Flight Booking', 'Travel Packages', 'Visa Assistance', 'Travel Consultancy'],
//       'Accommodation': ['Hotels', 'Guest Houses', 'Resorts', 'Lodges'],
//       'Tours & Experiences': ['City Tours', 'Adventure Tours', 'Cultural Tours', 'Excursions'],
//       'Hospitality Equipment': ['Hotel Furniture', 'Restaurant Equipment', 'Hotel Supplies'],
//     },
  
//     'Office & Business Supplies': {
//       'Office Furniture': ['Office Chairs', 'Office Desks', 'Cabinets', 'Conference Tables'],
//       'Office Machines': ['Printers', 'Scanners', 'Photocopiers', 'Shredders'],
//       'Business Equipment': ['POS Systems', 'Cash Registers', 'Barcode Scanners', 'Queue Systems'],
//       'Office Supplies': ['Paper', 'Files', 'Writing Materials', 'Desk Accessories'],
//       'Packaging & Shipping': ['Cartons', 'Envelopes', 'Packaging Tape', 'Shipping Bags'],
//     },
  
//     'Security & Safety': {
//       'Security Systems': ['CCTV Cameras', 'Alarm Systems', 'Access Control', 'Intercom Systems'],
//       'Security Accessories': ['Locks', 'Safes', 'Door Locks', 'Security Sensors'],
//       'Fire Safety': ['Fire Extinguishers', 'Smoke Detectors', 'Fire Alarms', 'Fire Blankets'],
//       'Personal Safety': ['Safety Helmets', 'Protective Clothing', 'Safety Boots', 'Safety Gloves'],
//     },
  
//     'Renewable Energy & Solar': {
//       'Solar Panels': ['Monocrystalline Panels', 'Polycrystalline Panels', 'Flexible Solar Panels'],
//       'Solar Inverters': ['Hybrid Inverters', 'Off-grid Inverters', 'Grid-tied Inverters'],
//       'Batteries & Storage': ['Lithium Batteries', 'Gel Batteries', 'Tubular Batteries', 'Battery Accessories'],
//       'Solar Accessories': ['Charge Controllers', 'Solar Cables', 'Mounting Structures', 'Solar Lights'],
//       'Power Backup': ['UPS Systems', 'Inverter Systems', 'Portable Power Stations'],
//     },
  
//     'Garden, Outdoor & Pet Supplies': {
//       'Garden Equipment': ['Lawn Mowers', 'Trimmers', 'Hoses', 'Sprinklers', 'Garden Tools'],
//       'Plants & Gardening': ['Indoor Plants', 'Outdoor Plants', 'Seeds', 'Pots', 'Planters'],
//       'Outdoor Furniture': ['Garden Chairs', 'Patio Sets', 'Outdoor Tables', 'Hammocks'],
//       'Outdoor Living': ['Barbecue Equipment', 'Outdoor Tents', 'Umbrellas', 'Outdoor Decor'],
//     },
  
//     'Other Products': {
//       'Collectibles': ['Antiques', 'Coins', 'Stamps', 'Memorabilia', 'Collectible Figures'],
//       'Gifts & Occasions': ['Gift Sets', 'Party Supplies', 'Greeting Cards', 'Gift Wrapping'],
//       'Religious Items': ['Religious Books', 'Decorative Items', 'Accessories', 'Other Religious Items'],
//       'Miscellaneous': ['General Items', 'Uncategorized Products', 'Other Products'],
//     },
//   };

//   const categoryTaxonomy = Object.entries(PRODUCT_CATEGORIES).map(([name, categories]) => ({
//     name,
//     categories: Object.entries(categories).map(([categoryName, subcategories]) => ({
//       name: categoryName,
//       subcategories,
//     })),
//     images: categoryImages[name] || categoryImages['Other Products'],
//     alt: name,
//   }));

//   const [categoryImageIndices, setCategoryImageIndices] = useState(() =>
//     categoryTaxonomy.map(() => 0)
//   );

//   // CATEGORY IMAGE ROTATION
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCategoryImageIndices((previous) =>
//         previous.map((index, i) => (index + 1) % categoryTaxonomy[i].images.length)
//       );
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   const openMainCategory = (category) => {
//     setActiveMainCategory(category);
//     setActiveCategory(null);
//     setCategoryLevel('category');
//   };

//   const openCategory = (category) => {
//     setActiveCategory(category);
//     setCategoryLevel('subcategory');
//   };

//   const goBackCategoryLevel = () => {
//     if (categoryLevel === 'subcategory') {
//       setActiveCategory(null);
//       setCategoryLevel('category');
//     } else {
//       setActiveMainCategory(null);
//       setCategoryLevel('main');
//     }
//   };

//   const browseCategory = (mainCategory, category = '', subcategory = '') => {
//     const params = new URLSearchParams();
//     params.set('main_category', mainCategory);
//     if (category) params.set('category', category);
//     if (subcategory) params.set('subcategory', subcategory);
//     navigate(`/shop?${params.toString()}`);
//   };

//   // FEATURES
//   const features = [
//     {
//       icon: <Truck className="h-6 w-6" />,
//       title: 'Fast Delivery',
//       desc: 'Convenient delivery options for your orders',
//     },
//     {
//       icon: <Shield className="h-6 w-6" />,
//       title: 'Secure Shopping',
//       desc: 'Shop with confidence on our marketplace',
//     },
//     {
//       icon: <Zap className="h-6 w-6" />,
//       title: 'Easy Shopping',
//       desc: 'Find products that match your needs',
//     },
//     {
//       icon: <Heart className="h-6 w-6" />,
//       title: 'Buyer and Seller Connection',
//       desc: 'Connect with sellers about their products',
//     },
//   ];

//   // DEMO FALLBACK PRODUCTS
//   const mockProducts = [
//     {
//       id: 'demo-1',
//       title: 'iPhone 14 Pro Max',
//       price: 1200000,
//       category: 'Electronics',
//       images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop'],
//       views: 1520,
//       seller_name: 'Apple Store NG',
//       likes_count: 45,
//     },
//     {
//       id: 'demo-2',
//       title: 'Nike Air Max 270',
//       price: 85000,
//       category: 'Fashion',
//       images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'],
//       views: 3200,
//       seller_name: 'Nike Official',
//       likes_count: 89,
//     },
//     {
//       id: 'demo-3',
//       title: 'Samsung Galaxy S23 Ultra',
//       price: 950000,
//       category: 'Electronics',
//       images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop'],
//       views: 980,
//       seller_name: 'Samsung NG',
//       likes_count: 34,
//     },
//     {
//       id: 'demo-4',
//       title: 'Sony WH-1000XM5',
//       price: 350000,
//       category: 'Electronics',
//       images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop'],
//       views: 2100,
//       seller_name: 'Sony Store',
//       likes_count: 67,
//     },
//     {
//       id: 'demo-5',
//       title: 'Gucci Handbag',
//       price: 450000,
//       category: 'Fashion',
//       images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop'],
//       views: 560,
//       seller_name: 'Luxury Hub',
//       likes_count: 23,
//     },
//     {
//       id: 'demo-6',
//       title: 'Dyson V15 Vacuum',
//       price: 650000,
//       category: 'Home & Garden',
//       images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop'],
//       views: 430,
//       seller_name: 'Dyson NG',
//       likes_count: 12,
//     },
//     {
//       id: 'demo-7',
//       title: 'MacBook Pro M3',
//       price: 2500000,
//       category: 'Electronics',
//       images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop'],
//       views: 890,
//       seller_name: 'Apple Store NG',
//       likes_count: 56,
//     },
//     {
//       id: 'demo-8',
//       title: 'Adidas Ultraboost',
//       price: 75000,
//       category: 'Fashion',
//       images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop'],
//       views: 1670,
//       seller_name: 'Adidas NG',
//       likes_count: 78,
//     },
//   ];

//   // NORMALIZE API RESPONSE SHAPES
//   const normalizeProducts = (response) => {
//     if (Array.isArray(response)) return response;
//     if (Array.isArray(response?.products)) return response.products;
//     if (Array.isArray(response?.data)) return response.data;
//     if (Array.isArray(response?.data?.products)) return response.data.products;
//     return [];
//   };

//   const normalizeUsers = (response) => {
//     if (Array.isArray(response)) return response;
//     if (Array.isArray(response?.users)) return response.users;
//     if (Array.isArray(response?.data)) return response.data;
//     if (Array.isArray(response?.data?.users)) return response.data.users;
//     return [];
//   };

//   // LOAD PUBLIC PREMIUM SELLERS
//   useEffect(() => {
//     let cancelled = false;

//     const loadPremiumSellers = async () => {
//       setPremiumSellersLoading(true);

//       try {
//         const response = await premiumService.getPublicSellers();

//         const sellers = Array.isArray(response)
//           ? response
//           : Array.isArray(response?.sellers)
//             ? response.sellers
//             : Array.isArray(response?.data?.sellers)
//               ? response.data.sellers
//               : [];

//         if (!cancelled) {
//           const sortedSellers = [...sellers].sort(
//             (a, b) =>
//               Number(b.product_count ?? b.products_count ?? b.total_products ?? 0) -
//               Number(a.product_count ?? a.products_count ?? a.total_products ?? 0)
//           );

//           setPremiumSellers(sortedSellers);
//           setPremiumActiveIndex(0);
//           premiumActiveIndexRef.current = 0;

//           // Load up to five of each seller's newest products for the
//           // small product showroom at the top of their premium card.
//           const productResults = await Promise.allSettled(
//             sortedSellers.map(async (seller) => {
//               const sellerId =
//                 seller?.id || seller?.user_id || seller?._id;

//               if (!sellerId) return { sellerId: null, products: [] };

//               const productsResponse = await usersService.getUserProducts(
//                 sellerId,
//                 { limit: 5, sort: 'newest' }
//               );

//               const sellerProducts = Array.isArray(productsResponse)
//                 ? productsResponse
//                 : Array.isArray(productsResponse?.products)
//                   ? productsResponse.products
//                   : Array.isArray(productsResponse?.data)
//                     ? productsResponse.data
//                     : Array.isArray(productsResponse?.data?.products)
//                       ? productsResponse.data.products
//                       : [];

//               return {
//                 sellerId: String(sellerId),
//                 products: sellerProducts.slice(0, 5),
//               };
//             })
//           );

//           if (!cancelled) {
//             const productsBySeller = {};
//             productResults.forEach((result) => {
//               if (result.status === 'fulfilled' && result.value.sellerId) {
//                 productsBySeller[result.value.sellerId] = result.value.products;
//               }
//             });
//             setPremiumSellerProducts(productsBySeller);
//           }
//         }
//       } catch (error) {
//         console.error('Unable to load premium sellers:', error);

//         if (!cancelled) {
//           setPremiumSellers([]);
//         }
//       } finally {
//         if (!cancelled) {
//           setPremiumSellersLoading(false);
//         }
//       }
//     };

//     loadPremiumSellers();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   // PREMIUM SELLER CAROUSEL CONTROLS
//   const goToPremiumSeller = (requestedIndex) => {
//     const container = premiumCarouselRef.current;

//     if (!container || premiumSellers.length === 0) return;

//     const nextIndex =
//       (requestedIndex + premiumSellers.length) % premiumSellers.length;

//     premiumActiveIndexRef.current = nextIndex;
//     setPremiumActiveIndex(nextIndex);

//     container.scrollTo({
//       left: nextIndex * container.clientWidth,
//       behavior: 'smooth',
//     });
//   };

//   const nextPremiumSeller = () => {
//     goToPremiumSeller(premiumActiveIndexRef.current + 1);
//   };

//   const previousPremiumSeller = () => {
//     goToPremiumSeller(premiumActiveIndexRef.current - 1);
//   };

//   const handlePremiumCarouselScroll = () => {
//     const container = premiumCarouselRef.current;

//     if (!container || container.clientWidth === 0) return;

//     const nextIndex = Math.round(
//       container.scrollLeft / container.clientWidth
//     );

//     const safeIndex = Math.min(
//       Math.max(nextIndex, 0),
//       premiumSellers.length - 1
//     );

//     premiumActiveIndexRef.current = safeIndex;
//     setPremiumActiveIndex((previous) =>
//       previous === safeIndex ? previous : safeIndex
//     );
//   };

//   // AUTOMATIC PREMIUM SELLER SLIDESHOW
//   useEffect(() => {
//     if (premiumSellers.length <= 1 || premiumCarouselPaused) return undefined;

//     const interval = setInterval(() => {
//       const nextIndex =
//         (premiumActiveIndexRef.current + 1) % premiumSellers.length;

//       goToPremiumSeller(nextIndex);
//     }, 4500);

//     return () => clearInterval(interval);
//   }, [premiumSellers.length, premiumCarouselPaused]);

//   // KEEP CAROUSEL POSITION CORRECT WHEN THE WINDOW RESIZES
//   useEffect(() => {
//     const handleResize = () => {
//       const container = premiumCarouselRef.current;

//       if (!container) return;

//       container.scrollTo({
//         left: premiumActiveIndexRef.current * container.clientWidth,
//         behavior: 'auto',
//       });
//     };

//     window.addEventListener('resize', handleResize);

//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   // LOAD HOMEPAGE PRODUCTS
//   useEffect(() => {
//     let cancelled = false;

//     const loadProducts = async () => {
//       setLoading(true);

//       const [
//         featuredRes,
//         promotedRes,
//         trendingRes,
//         newArrivalsRes,
//         discountRes,
//       ] = await Promise.allSettled([
//         productsService.getFeaturedProducts(),
//         productsService.getPromotedProducts(8),
//         productsService.getTrendingProducts(),
//         productsService.getProducts({ sort: 'newest', limit: 8 }),
//         productsService.getProducts({ sort: 'newest', limit: 100 }),
//       ]);

//       if (cancelled) return;

//       const featured = featuredRes.status === 'fulfilled'
//         ? normalizeProducts(featuredRes.value) : [];

//       const promoted = promotedRes.status === 'fulfilled'
//         ? normalizeProducts(promotedRes.value) : [];

//       const trending = trendingRes.status === 'fulfilled'
//         ? normalizeProducts(trendingRes.value) : [];

//       const newest = newArrivalsRes.status === 'fulfilled'
//         ? normalizeProducts(newArrivalsRes.value) : [];

//       const discountCandidates = discountRes.status === 'fulfilled'
//         ? normalizeProducts(discountRes.value) : [];

//       const activeDiscounts = discountCandidates
//         .filter((product) => {
//           const regularPrice = Number(product?.regular_price ?? product?.price);
//           const salePrice = Number(
//             product?.effective_price ?? product?.discounted_price
//           );

//           return (
//             product?.is_promotion_active === true &&
//             Number(product?.discount_percent) > 0 &&
//             Number.isFinite(regularPrice) &&
//             Number.isFinite(salePrice) &&
//             regularPrice > salePrice &&
//             salePrice > 0
//           );
//         })
//         .filter((product, index, products) =>
//           products.findIndex((item) => item.id === product.id) === index
//         );

//       // Build a genuinely mixed Trending Now shelf. The trending endpoint can
//       // sometimes return several products from the same narrow product type
//       // (for example, shoes only), so supplement it with the wider newest
//       // marketplace catalogue and choose different product types first.
//       const trendingPool = [
//         ...trending,
//         ...discountCandidates,
//         ...newest,
//       ].filter((product, index, products) =>
//         product?.id && products.findIndex((item) => item?.id === product.id) === index
//       );

//       const getTrendingGroup = (product) => {
//         const details = [
//           product?.title,
//           product?.name,
//           product?.category,
//           product?.main_category,
//           product?.subcategory,
//         ].filter(Boolean).join(' ').toLowerCase();

//         if (/shoe|sneaker|sandal|slipper|boot|heel|footwear/.test(details)) return 'footwear';
//         if (/phone|iphone|smartphone|samsung galaxy/.test(details)) return 'phones';
//         if (/laptop|computer|tablet|monitor|keyboard|printer|camera|headphone|earphone|speaker|electronics/.test(details)) return 'electronics';
//         if (/bag|handbag|backpack|purse|wallet|luggage/.test(details)) return 'bags';
//         if (/dress|shirt|trouser|jeans|jacket|cloth|fashion|wear|gown|skirt/.test(details)) return 'clothing';
//         if (/watch|jewell?ery|necklace|bracelet|ring|sunglasses|accessor/.test(details)) return 'accessories';
//         if (/beauty|make.?up|cosmetic|skin.?care|hair|perfume/.test(details)) return 'beauty';
//         if (/sofa|chair|table|bed|furniture|kitchen|home|garden|decor|appliance/.test(details)) return 'home';
//         if (/car|vehicle|motorcycle|bike|auto|tyre|tire/.test(details)) return 'automotive';
//         if (/food|drink|grocery|snack/.test(details)) return 'food';

//         return String(
//           product?.subcategory || product?.category || product?.main_category || 'other'
//         ).trim().toLowerCase();
//       };

//       const mixedTrending = [];
//       const usedTrendingGroups = new Set();

//       trendingPool.forEach((product) => {
//         const group = getTrendingGroup(product);
//         if (mixedTrending.length < 8 && !usedTrendingGroups.has(group)) {
//           mixedTrending.push(product);
//           usedTrendingGroups.add(group);
//         }
//       });

//       // If fewer than eight distinct product types are available, fill the
//       // remaining spaces with the next most relevant unique marketplace items.
//       trendingPool.forEach((product) => {
//         if (mixedTrending.length < 8 && !mixedTrending.some((item) => item.id === product.id)) {
//           mixedTrending.push(product);
//         }
//       });

//       setFeaturedProducts(featured.length ? featured : mockProducts);
//       setPromotedProducts(promoted);
//       setDiscountProducts(activeDiscounts);
//       setTrendingProducts(mixedTrending.length ? mixedTrending : [...mockProducts].reverse());
//       setNewArrivals(newest.length ? newest : mockProducts);
//       setLoading(false);
//     };

//     loadProducts();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   // SELLER SEARCH — REAL REGISTERED USERS
//   useEffect(() => {
//     const query = sellerSearchQuery.trim();

//     if (query.length < 2) {
//       setSellerSearchResults([]);
//       setSellerSearchError('');
//       setSellerSearchLoading(false);
//       return;
//     }

//     let cancelled = false;

//     const timer = setTimeout(async () => {
//       setSellerSearchLoading(true);
//       setSellerSearchError('');

//       try {
//         const response = await usersService.searchUsers(query);
//         const users = normalizeUsers(response);

//         if (!cancelled) {
//           setSellerSearchResults(users);
//         }
//       } catch (error) {
//         if (!cancelled) {
//           setSellerSearchResults([]);
//           setSellerSearchError(
//             'Unable to search users right now. Please try again.'
//           );
//         }
//       } finally {
//         if (!cancelled) {
//           setSellerSearchLoading(false);
//         }
//       }
//     }, 350);

//     return () => {
//       cancelled = true;
//       clearTimeout(timer);
//     };
//   }, [sellerSearchQuery]);

//   // SEARCH PRODUCTS
//   const handleSearch = () => {
//     const params = new URLSearchParams();

//     if (searchQuery.trim()) params.set('search', searchQuery.trim());
//     if (selectedMainCategory) params.set('main_category', selectedMainCategory);
//     if (selectedCategory) params.set('category', selectedCategory);
//     if (selectedSubcategory) params.set('subcategory', selectedSubcategory);

//     const query = params.toString();
//     navigate(query ? `/shop?${query}` : '/shop');
//   };

//   const handleKeyPress = (event) => {
//     if (event.key === 'Enter') handleSearch();
//   };

//   // BECOME A SELLER
//   const handleSellerClick = () => {
//     if (isAuthenticated || user) {
//       navigate('/dashboard/listings');
//     } else {
//       navigate('/signup');
//     }
//   };

//   // SELLER HELPERS
//   const getSellerName = (seller) => {
//     const firstName = seller?.first_name?.trim() || '';
//     const lastName = seller?.last_name?.trim() || '';
//     const fullName = `${firstName} ${lastName}`.trim();

//     return (
//       seller?.full_name ||
//       fullName ||
//       seller?.name ||
//       seller?.username ||
//       seller?.email ||
//       'Nexoleolite User'
//     );
//   };

//   const getSellerAvatar = (seller) => (
//     seller?.avatar ||
//     seller?.avatar_url ||
//     seller?.profile_picture ||
//     seller?.profile_image ||
//     ''
//   );

//   const getSellerUsername = (seller) => (
//     seller?.username || seller?.full_name || seller?.name || 'Seller'
//   );

//   const getSellerId = (seller) => (
//     seller?.id || seller?.user_id || seller?._id
//   );

//   const getSellerProductCount = (seller) => (
//     Number(
//       seller?.product_count ??
//       seller?.products_count ??
//       seller?.total_products ??
//       0
//     )
//   );

//   const getSellerProductImage = (product) => {
//     const images = product?.images || product?.image_urls || [];
//     const firstImage = Array.isArray(images) ? images[0] : images;
//     return (
//       (typeof firstImage === 'string' ? firstImage : firstImage?.url) ||
//       product?.image_url ||
//       product?.thumbnail_url ||
//       product?.image ||
//       ''
//     );
//   };

//   const sellerSearchShowcaseProducts = premiumSellers
//     .slice(0, 10)
//     .flatMap((seller, sellerIndex) => {
//       const sellerId = getSellerId(seller);
//       const sellerProducts = premiumSellerProducts[String(sellerId)] || [];

//       return sellerProducts.slice(0, 5).map((product, productIndex) => ({
//         product,
//         image: getSellerProductImage(product),
//         sellerIndex,
//         productIndex,
//       }));
//     })
//     .filter((item) => item.image);

//   // Use one real product from each of the first 10 premium sellers as the
//   // hero slideshow. This keeps the hero showcasing actual marketplace stock.
//   const heroPremiumProductSlides = premiumSellers
//     .slice(0, 10)
//     .map((seller, sellerIndex) => {
//       const sellerId = getSellerId(seller);
//       const products = premiumSellerProducts[String(sellerId)] || [];
//       const product = products.find((item) => getSellerProductImage(item));
//       const image = product ? getSellerProductImage(product) : '';
//       return image ? { image, seller, sellerIndex, product } : null;
//     })
//     .filter(Boolean);

//   const fallbackHeroBackgroundImages = [
//     'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1920&h=1080&fit=crop',
//     'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=1920&h=1080&fit=crop',
//     'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1920&h=1080&fit=crop',
//     'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1920&h=1080&fit=crop',
//     'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=1920&h=1080&fit=crop',
//     'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1920&h=1080&fit=crop',
//   ];

//   const heroBackgroundImages = heroPremiumProductSlides.length
//     ? heroPremiumProductSlides.map((slide) => slide.image)
//     : fallbackHeroBackgroundImages;

//   useEffect(() => {
//     setHeroImageIndex(0);
//     if (heroBackgroundImages.length <= 1) return undefined;

//     const heroInterval = setInterval(() => {
//       setHeroImageIndex((previous) => (previous + 1) % heroBackgroundImages.length);
//     }, 6000);

//     return () => clearInterval(heroInterval);
//   }, [heroBackgroundImages.length]);

//   const openSellerProfile = (seller) => {
//     const id = getSellerId(seller);
//     if (id) navigate(`/profile/${id}`);
//   };

//   const handleSellerSearch = (event) => {
//     event.preventDefault();
//     const query = sellerSearchQuery.trim();

//     if (query.length >= 2) {
//       document.getElementById('seller-search-results')?.scrollIntoView({
//         behavior: 'smooth',
//         block: 'nearest',
//       });
//     }
//   };

//   const goToPremium = () => {
//     if (isAuthenticated || user) {
//       navigate('/dashboard/premium');
//     } else {
//       navigate('/signup');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="nexo-loading-screen relative min-h-screen flex items-center justify-center px-5 overflow-hidden">
//         <style>{`
//           @keyframes nexoTruckDrive {
//             0% { transform: translateX(-65vw) translateY(5px) scale(.88); opacity: 0; }
//             12% { opacity: 1; }
//             35% { transform: translateX(-12vw) translateY(-2px) scale(1); }
//             65% { transform: translateX(12vw) translateY(1px) scale(1); }
//             88% { opacity: 1; }
//             100% { transform: translateX(65vw) translateY(-3px) scale(.92); opacity: 0; }
//           }
//           @keyframes nexoRoadMove {
//             from { background-position-x: 0; }
//             to { background-position-x: -240px; }
//           }
//           @keyframes nexoLoaderGlow {
//             0%, 100% { opacity: .45; transform: scaleX(.78); }
//             50% { opacity: 1; transform: scaleX(1); }
//           }
//           @keyframes nexoLoaderPulse {
//             0%, 100% { opacity: .45; }
//             50% { opacity: 1; }
//           }
//           @keyframes nexoImageSlide {
//             0%, 20% { opacity: 1; transform: scale(1.04) translateX(0); }
//             25%, 95% { opacity: 0; transform: scale(1.12) translateX(-2%); }
//             100% { opacity: 1; transform: scale(1.04) translateX(0); }
//           }
//           @keyframes nexoImageSlideTwo {
//             0%, 20% { opacity: 0; transform: scale(1.12) translateX(2%); }
//             25%, 45% { opacity: 1; transform: scale(1.04) translateX(0); }
//             50%, 100% { opacity: 0; transform: scale(1.12) translateX(-2%); }
//           }
//           @keyframes nexoImageSlideThree {
//             0%, 45% { opacity: 0; transform: scale(1.12) translateX(2%); }
//             50%, 70% { opacity: 1; transform: scale(1.04) translateX(0); }
//             75%, 100% { opacity: 0; transform: scale(1.12) translateX(-2%); }
//           }
//           @keyframes nexoImageSlideFour {
//             0%, 70% { opacity: 0; transform: scale(1.12) translateX(2%); }
//             75%, 95% { opacity: 1; transform: scale(1.04) translateX(0); }
//             100% { opacity: 0; transform: scale(1.12) translateX(-2%); }
//           }
//           @keyframes nexoLoadingEntrance {
//             from { opacity: 0; transform: translateY(18px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
//           .nexo-loading-screen { background: #171717; color: #fff; isolation: isolate; }
//           .nexo-loading-slide {
//             position: absolute; inset: -2%; z-index: 0; background-size: cover; background-position: center;
//             opacity: 0; will-change: opacity, transform; animation-duration: 24s; animation-timing-function: ease-in-out; animation-iteration-count: infinite;
//           }
//           .nexo-loading-slide-one { background-image: url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=2000&auto=format&fit=crop'); animation-name: nexoImageSlide; }
//           .nexo-loading-slide-two { background-image: url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=2000&auto=format&fit=crop'); animation-name: nexoImageSlideTwo; }
//           .nexo-loading-slide-three { background-image: url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=2000&auto=format&fit=crop'); animation-name: nexoImageSlideThree; }
//           .nexo-loading-slide-four { background-image: url('https://images.unsplash.com/photo-1556761175-b413da4baf72?w=2000&auto=format&fit=crop'); animation-name: nexoImageSlideFour; }
//           .nexo-loading-screen::before {
//             content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none;
//             background: linear-gradient(105deg, rgba(0,0,0,.78), rgba(0,0,0,.48) 52%, rgba(0,0,0,.72));
//           }
//           .nexo-loading-screen::after {
//             content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none;
//             background: radial-gradient(ellipse at 50% 55%, rgba(249,115,22,.12), transparent 55%);
//           }
//           .nexo-loading-content { position: relative; z-index: 2; animation: nexoLoadingEntrance .7s ease-out both; }
//           .nexo-loading-truck { animation: nexoTruckDrive 5.2s ease-in-out infinite; }
//           .nexo-loading-road {
//             background-image: repeating-linear-gradient(90deg, transparent 0 70px, rgba(255,255,255,.75) 70px 125px, transparent 125px 240px);
//             background-size: 240px 100%;
//             animation: nexoRoadMove .7s linear infinite;
//           }
//           .nexo-loading-progress::after {
//             content: ''; display: block; width: 42%; height: 100%; border-radius: 9999px;
//             background: linear-gradient(90deg, #f97316, #ffd08a, #f97316);
//             box-shadow: 0 0 18px rgba(249,115,22,.75); animation: nexoLoaderGlow 1.8s ease-in-out infinite;
//           }
//           .nexo-loading-dots { animation: nexoLoaderPulse 1.2s ease-in-out infinite; }
//           @media (prefers-reduced-motion: reduce) {
//             .nexo-loading-truck, .nexo-loading-road, .nexo-loading-progress::after, .nexo-loading-dots, .nexo-loading-content { animation: none !important; }
//             .nexo-loading-slide { animation: none !important; opacity: 0; }
//             .nexo-loading-slide-one { opacity: 1; }
//           }
//         `}</style>

//         <div className="nexo-loading-slide nexo-loading-slide-one" aria-hidden="true" />
//         <div className="nexo-loading-slide nexo-loading-slide-two" aria-hidden="true" />
//         <div className="nexo-loading-slide nexo-loading-slide-three" aria-hidden="true" />
//         <div className="nexo-loading-slide nexo-loading-slide-four" aria-hidden="true" />

//         <div className="nexo-loading-content w-full max-w-2xl text-center">
//           <div className="inline-flex items-center justify-center gap-3 mb-6">
//             <div className="rounded-2xl bg-orange-500/15 border border-orange-400/30 p-3 shadow-[0_0_35px_rgba(249,115,22,.12)]">
//               <ShoppingBag className="h-8 w-8 text-orange-400" />
//             </div>
//             <div className="text-left">
//               <div className="text-2xl sm:text-3xl font-black tracking-tight">NEXO<span className="text-orange-400">LEOLITE</span></div>
//               <div className="text-xs sm:text-sm text-white/80 tracking-widest uppercase">Shop smart. Sell better.</div>
//             </div>
//           </div>

//           <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight mb-3 drop-shadow-lg">Great finds are just moments away</h1>
//           <p className="text-sm sm:text-base text-white/85 mb-8">Bringing buyers, sellers, and great deals together.</p>

//           <div className="relative h-32 sm:h-36 mx-auto max-w-xl mb-3 overflow-hidden rounded-2xl border border-blue-100/10 bg-black/20 backdrop-blur-sm">
//             <div className="absolute bottom-7 left-0 right-0 h-2 rounded-full bg-white/10" />
//             <div className="absolute bottom-7 left-0 right-0 h-2 nexo-loading-road" />
//             <div className="nexo-loading-truck absolute bottom-8 left-1/2 -translate-x-1/2 text-orange-400 drop-shadow-[0_0_24px_rgba(249,115,22,.75)]">
//               <Truck className="h-16 w-24 sm:h-20 sm:w-28" strokeWidth={1.7} />
//             </div>
//             <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-2 text-orange-200 text-xs sm:text-sm whitespace-nowrap">
//               <ShoppingBag className="h-4 w-4" /> <span>Delivering a better shopping experience</span>
//             </div>
//           </div>

//           <div className="nexo-loading-progress h-2.5 rounded-full bg-white/10 overflow-hidden border border-white/15 mt-6 max-w-md mx-auto" role="progressbar" aria-label="Loading marketplace">
//             <div className="h-full w-full" />
//           </div>
//           <div className="mt-4 text-sm sm:text-base text-white">Preparing your marketplace<span className="nexo-loading-dots">...</span></div>
//           <div className="mt-2 text-xs sm:text-sm text-white/65">Hang tight — your next great find is coming.</div>
//         </div>
//       </div>
//     );
//   }

//   // Reuse a real promoted marketplace listing photo as this section's background.
//   const promotedBackgroundImages = promotedProducts
//     .map((product) => getSellerProductImage(product))
//     .filter(Boolean);
//   const promotedBackgroundImage = promotedBackgroundImages.length
//     ? promotedBackgroundImages[promotedBackgroundIndex % promotedBackgroundImages.length]
//     : '';

//   const handlePromotedPointerDown = (event) => {
//     if (!promotedWheelRef.current) return;
//     const wheel = promotedWheelRef.current;
//     const animation = wheel.getAnimations().find((item) => item.playState !== 'finished');
//     if (!animation) return;

//     // Freeze the wheel at its current position so dragging continues from
//     // the exact product currently facing the visitor.
//     animation.pause();
//     const timing = animation.effect?.getTiming?.() || {};
//     promotedDragRef.current = {
//       active: true,
//       startX: event.clientX,
//       startTime: Number(animation.currentTime) || 0,
//       duration: Number(timing.duration) || 34000,
//       animation,
//     };
//     try { event.currentTarget.setPointerCapture(event.pointerId); } catch (_) {}
//   };

//   const handlePromotedPointerMove = (event) => {
//     const drag = promotedDragRef.current;
//     if (!drag.active || !drag.animation) return;

//     // A horizontal hand/finger movement directly turns the 3D product wheel.
//     // The animation timeline is adjusted instead of applying a temporary CSS
//     // transform, so the selected position is retained after release.
//     const delta = event.clientX - drag.startX;
//     const millisecondsPerDegree = drag.duration / 360;
//     drag.animation.currentTime = drag.startTime - (delta * 0.55 * millisecondsPerDegree);
//   };

//   const handlePromotedPointerEnd = () => {
//     const drag = promotedDragRef.current;
//     if (!drag.active) return;
//     drag.active = false;
//     // Resume automatic rotation from the manually selected position.
//     if (drag.animation) drag.animation.play();
//     drag.animation = null;
//   };

//   // Rotate through real marketplace product photos behind the Trending Now section.
//   const trendingBackgroundImages = trendingProducts
//     .map((product) => getSellerProductImage(product))
//     .filter(Boolean)
//     .filter((image, index, images) => images.indexOf(image) === index);
//   const trendingBackgroundImage = trendingBackgroundImages.length
//     ? trendingBackgroundImages[trendingBackgroundIndex % trendingBackgroundImages.length]
//     : '';

//   return (
//     <div className="min-h-screen bg-white dark:bg-gray-900">
//       {/* HERO SECTION */}
//       <section className="relative overflow-hidden">
//         <style>{`
//           @keyframes nexoleoliteTickerLeft {
//             from { transform: translateX(0); }
//             to { transform: translateX(-50%); }
//           }
//           @keyframes nexoleoliteTickerRight {
//             from { transform: translateX(-50%); }
//             to { transform: translateX(0); }
//           }
//           .nexoleolite-ticker-track {
//             display: flex;
//             width: max-content;
//             will-change: transform;
//           }
//           .nexoleolite-ticker-left { animation: nexoleoliteTickerLeft 32s linear infinite; }
//           .nexoleolite-ticker-right { animation: nexoleoliteTickerRight 38s linear infinite; }
//           .nexoleolite-ticker-track:hover { animation-play-state: paused; }
//           @media (prefers-reduced-motion: reduce) {
//             .nexoleolite-ticker-track { animation: none !important; }
//           }

//           /* PREMIUM SELLER PRODUCT SHOWROOM */
//           @keyframes premiumProductShowroomSlide {
//             from { transform: translateX(0); }
//             to { transform: translateX(-50%); }
//           }
//           .premium-product-showroom-track {
//             display: flex;
//             width: max-content;
//             height: 100%;
//             animation: premiumProductShowroomSlide 24s linear infinite;
//             will-change: transform;
//           }
//           .premium-product-showroom:hover .premium-product-showroom-track {
//             animation-play-state: paused;
//           }
//           .premium-product-showroom-item {
//             width: 150px;
//             min-width: 150px;
//             height: 100%;
//             overflow: hidden;
//             border-right: 1px solid rgba(255,255,255,.16);
//           }
//           .premium-product-showroom-item img {
//             width: 100%;
//             height: 100%;
//             object-fit: cover;
//             opacity: .88;
//           }
//           @media (prefers-reduced-motion: reduce) {
//             .premium-product-showroom-track { animation: none !important; }
//           }

//           /* PREMIUM PRODUCTS FLOATING INSIDE THE HERO */
//           @keyframes nexoHeroProductFloat {
//             0%, 100% {
//               opacity: .20;
//               transform: translate3d(0, 14px, 0) scale(.88) rotate(-7deg);
//             }
//             45% {
//               opacity: .58;
//               transform: translate3d(0, -20px, 0) scale(1.06) rotate(6deg);
//             }
//             72% {
//               opacity: .34;
//               transform: translate3d(0, 5px, 0) scale(.96) rotate(-3deg);
//             }
//           }
//           .nexo-hero-floating-product {
//             position: absolute;
//             width: clamp(42px, 6.2vw, 88px);
//             height: clamp(42px, 6.2vw, 88px);
//             object-fit: cover;
//             border: 2px solid rgba(255,255,255,.88);
//             border-radius: 16px;
//             box-shadow: 0 10px 28px rgba(0,0,0,.30);
//             animation: nexoHeroProductFloat var(--hero-float-duration, 7s) ease-in-out infinite;
//             animation-delay: var(--hero-float-delay, 0s);
//           }
//           @media (max-width: 639px) {
//             .nexo-hero-floating-product {
//               width: clamp(34px, 10vw, 54px);
//               height: clamp(34px, 10vw, 54px);
//               border-radius: 11px;
//               opacity: .30;
//             }
//           }
//           @media (prefers-reduced-motion: reduce) {
//             .nexo-hero-floating-product {
//               animation: none !important;
//               opacity: .24;
//             }
//           }

//           /* PREMIUM SELLER STYLES */
//           .premium-gold-banner {
//             background: var(--premium-banner);
//           }
//           .premium-gold-line {
//             position: absolute;
//             height: 95px;
//             width: 120%;
//             left: -10%;
//             bottom: -45px;
//             border-top: 3px solid var(--premium-accent);
//             border-radius: 50%;
//             transform: rotate(-7deg);
//             filter: drop-shadow(0 0 5px var(--premium-glow));
//           }
//           .premium-gold-line-two {
//             position: absolute;
//             height: 100px;
//             width: 115%;
//             left: -5%;
//             bottom: -58px;
//             border-top: 2px solid var(--premium-accent);
//             border-radius: 50%;
//             transform: rotate(-13deg);
//           }
//           .premium-seller-scroll {
//             scrollbar-width: none;
//             -ms-overflow-style: none;
//             scroll-behavior: smooth;
//             scroll-snap-type: x mandatory;
//           }
//           .premium-seller-scroll::-webkit-scrollbar {
//             display: none;
//           }

//           /* ================================
//              DISCOUNT DEALS CONTINUOUS SLIDER
//           ================================= */
//           @keyframes nexoleoliteDiscountSlide {
//             from { transform: translateX(0); }
//             to { transform: translateX(-50%); }
//           }

//           .nexoleolite-discount-viewport {
//             overflow-x: auto;
//             overflow-y: hidden;
//             scrollbar-width: none;
//             -ms-overflow-style: none;
//             -webkit-overflow-scrolling: touch;
//           }

//           .nexoleolite-discount-viewport::-webkit-scrollbar {
//             display: none;
//           }

//           .nexoleolite-discount-track {
//             display: flex;
//             width: max-content;
//             gap: 0;
//             animation: nexoleoliteDiscountSlide 10s linear infinite;
//             will-change: transform;
//           }

//           .nexoleolite-discount-viewport:hover .nexoleolite-discount-track,
//           .nexoleolite-discount-viewport:active .nexoleolite-discount-track,
//           .nexoleolite-discount-viewport:focus-within .nexoleolite-discount-track {
//             animation-play-state: paused;
//           }

//           .nexoleolite-discount-group {
//             display: flex;
//             flex-shrink: 0;
//             gap: 1.5rem;
//           }

//           .nexoleolite-discount-card {
//             width: 230px;
//             flex: 0 0 230px;
//           }

//           @media (min-width: 640px) {
//             .nexoleolite-discount-card {
//               width: 260px;
//               flex-basis: 260px;
//             }
//           }

//           @media (min-width: 1024px) {
//             .nexoleolite-discount-card {
//               width: 280px;
//               flex-basis: 280px;
//             }
//           }

//           /* NEW ARRIVALS BOUNCE */
//           @keyframes nexoleoliteNewArrivalBounce {
//             0%, 100% { transform: translateY(0); }
//             50% { transform: translateY(-9px); }
//           }

//           .nexoleolite-new-arrival-card {
//             animation: nexoleoliteNewArrivalBounce 3.2s ease-in-out infinite;
//             will-change: transform;
//           }

//           .nexoleolite-new-arrival-card:hover,
//           .nexoleolite-new-arrival-card:focus-within {
//             animation-play-state: paused;
//           }

//           /* FAST DELIVERY ANIMATION */
//           @keyframes nexoleoliteDeliveryTruck {
//             0% {
//               transform: translateX(-115%) translateY(0);
//               opacity: 0;
//             }
//             12% {
//               opacity: 1;
//             }
//             40% {
//               transform: translateX(0) translateY(-2px);
//               opacity: 1;
//             }
//             55% {
//               transform: translateX(0) translateY(0);
//               opacity: 1;
//             }
//             88% {
//               opacity: 1;
//             }
//             100% {
//               transform: translateX(120%) translateY(0);
//               opacity: 0;
//             }
//           }

//           @keyframes nexoleoliteDeliveryText {
//             0%, 10% {
//               opacity: 0;
//               transform: translateX(22px);
//             }
//             25%, 70% {
//               opacity: 1;
//               transform: translateX(0);
//             }
//             88%, 100% {
//               opacity: 0;
//               transform: translateX(-18px);
//             }
//           }

//           @keyframes nexoleoliteRoadMotion {
//             from { background-position-x: 0; }
//             to { background-position-x: -42px; }
//           }

//           .nexoleolite-delivery-scene {
//             position: relative;
//             width: 58px;
//             height: 52px;
//             overflow: hidden;
//             flex-shrink: 0;
//             border-radius: 999px;
//             background: linear-gradient(180deg, rgba(255, 155, 35, .14), rgba(255, 155, 35, .03));
//           }

//           .nexoleolite-delivery-truck {
//             position: absolute;
//             inset: 0;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: #f97316;
//             animation: nexoleoliteDeliveryTruck 4.8s ease-in-out infinite;
//           }

//           .nexoleolite-delivery-truck svg {
//             width: 28px;
//             height: 28px;
//             filter: drop-shadow(0 2px 2px rgba(0, 0, 0, .18));
//           }

//           .nexoleolite-delivery-road {
//             position: absolute;
//             bottom: 7px;
//             left: 0;
//             right: 0;
//             height: 3px;
//             border-radius: 4px;
//             background: repeating-linear-gradient(
//               90deg,
//               #fb923c 0 12px,
//               transparent 12px 22px
//             );
//             animation: nexoleoliteRoadMotion .55s linear infinite;
//           }

//           .nexoleolite-delivery-content {
//             animation: nexoleoliteDeliveryText 4.8s ease-in-out infinite;
//           }

//           @media (prefers-reduced-motion: reduce) {
//             .nexoleolite-discount-track,
//             .nexoleolite-new-arrival-card,
//             .nexoleolite-delivery-truck,
//             .nexoleolite-delivery-road,
//             .nexoleolite-delivery-content {
//               animation: none !important;
//             }
//           }
//         `}</style>

//         {/* HERO BACKGROUND SLIDESHOW */}
//         <div className="absolute inset-0 z-0">
//           {heroBackgroundImages.map((image, index) => {
//             // Keep the current image in view, move the previous image out left,
//             // and bring the next image in from the right for a continuous slide.
//             const slideOffset = (index - heroImageIndex + heroBackgroundImages.length) % heroBackgroundImages.length;
//             const translateX = slideOffset === 0 ? '0%' : slideOffset === heroBackgroundImages.length - 1 ? '-100%' : '100%';

//             return (
//               <img
//                 key={image}
//                 src={image}
//                 alt={heroPremiumProductSlides[index]?.product?.name || heroPremiumProductSlides[index]?.product?.title || 'Premium marketplace product'}
//                 className="absolute inset-0 w-full h-full object-cover"
//                 style={{
//                   boxSizing: 'border-box',
//                   padding: 0,
//                   transform: `translate3d(${translateX}, 0, 0) scale(1)`,
//                   transition: 'transform 1.5s cubic-bezier(0.22, 0.75, 0.25, 1)',
//                   willChange: 'transform',
//                   objectFit: 'cover',
//                   objectPosition: 'center center',
//                 }}
//                 loading={index === 0 ? 'eager' : 'lazy'}
//                 decoding="async"
//               />
//             );
//           })}
//           <div className="absolute inset-0 bg-gradient-to-br from-black/45 via-black/55 to-black/70 dark:from-black/55 dark:via-black/65 dark:to-black/80" />
//         </div>

//         {/* A SINGLE PREMIUM PRODUCT IS SHOWN AT A TIME IN THE HERO. */}

//         {/* HERO SLIDESHOW INDICATORS */}
//         <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
//           {heroBackgroundImages.map((image, index) => (
//             <span
//               key={image}
//               className={`h-1.5 rounded-full transition-all duration-500 ${
//                 index === heroImageIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/50'
//               }`}
//             />
//           ))}
//         </div>

//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
//           {/* WELCOME TICKER */}
//           <div className="overflow-hidden py-3 sm:py-4 mb-6 sm:mb-8">
//             <div className="nexoleolite-ticker-track nexoleolite-ticker-left">
//               {[0, 1].map((copy) => (
//                 <div
//                   key={copy}
//                   className="flex shrink-0 items-center gap-5 px-5 sm:gap-8 sm:px-8"
//                   aria-hidden={copy === 1 ? 'true' : undefined}
//                 >
//                   <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-lg">
//                     WELCOME TO <span className="text-brand-orange">NEXOLEOLITE</span> — WHERE BUYERS AND SELLERS CONNECT
//                   </span>
//                   <span className="text-brand-orange text-xl sm:text-2xl drop-shadow" aria-hidden="true">
//                     ✦
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* HERO MAIN CONTENT */}
//           <div className="text-center max-w-4xl mx-auto">
//             <h1 className="font-bold text-white mb-6 drop-shadow-lg leading-tight">
//               <span className="block whitespace-nowrap text-[clamp(1.45rem,5.5vw,4rem)]">
//                 Buy &amp; Sell Everything
//               </span>
//               <span className="block text-brand-orange text-4xl sm:text-5xl md:text-6xl">
//                 Anywhere
//               </span>
//             </h1>

//             <p className="text-lg md:text-xl text-gray-100 mb-10 drop-shadow">
//               Discover products, connect with sellers, and shop on Nexoleolite.
//             </p>

//             {/* PRODUCT SEARCH */}
//             <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-2 flex flex-col md:flex-row gap-2">
//               <div className="flex-1 flex items-center px-4">
//                 <Search className="h-5 w-5 text-gray-400 shrink-0" />
//                 <input
//                   type="text"
//                   placeholder={searchPlaceholder}
//                   value={searchQuery}
//                   onChange={(event) => setSearchQuery(event.target.value)}
//                   onKeyDown={handleKeyPress}
//                   className="flex-1 min-w-0 px-3 py-3 outline-none bg-transparent text-gray-900 dark:text-white"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-2 md:min-w-[390px]">
//                 <select
//                   value={selectedMainCategory}
//                   onChange={(event) => {
//                     setSelectedMainCategory(event.target.value);
//                     setSelectedCategory('');
//                     setSelectedSubcategory('');
//                   }}
//                   className="min-w-0 rounded-lg px-3 py-3 outline-none bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
//                   aria-label="Main product category"
//                 >
//                   <option value="">All main categories</option>
//                   {categoryTaxonomy.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
//                 </select>
//                 <select
//                   value={selectedCategory}
//                   onChange={(event) => { setSelectedCategory(event.target.value); setSelectedSubcategory(''); }}
//                   disabled={!selectedMainCategory}
//                   className="min-w-0 rounded-lg px-3 py-3 outline-none bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm disabled:opacity-50"
//                   aria-label="Product category"
//                 >
//                   <option value="">All categories</option>
//                   {(categoryTaxonomy.find((item) => item.name === selectedMainCategory)?.categories || []).map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
//                 </select>
//                 <select
//                   value={selectedSubcategory}
//                   onChange={(event) => setSelectedSubcategory(event.target.value)}
//                   disabled={!selectedCategory}
//                   className="min-w-0 rounded-lg px-3 py-3 outline-none bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm disabled:opacity-50"
//                   aria-label="Product subcategory"
//                 >
//                   <option value="">All subcategories</option>
//                   {(categoryTaxonomy.find((item) => item.name === selectedMainCategory)?.categories.find((item) => item.name === selectedCategory)?.subcategories || []).map((item) => <option key={item} value={item}>{item}</option>)}
//                 </select>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSearch}
//                 className="bg-brand-orange text-white px-8 py-3 rounded-xl hover:bg-orange-600 transition font-medium flex items-center justify-center gap-2"
//               >
//                 Search <ArrowRight className="h-4 w-4" />
//               </button>
//             </div>

//             {/* HERO BUTTONS */}
//             <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
//               <Link
//                 to="/shop"
//                 className="inline-flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-3 rounded-xl hover:bg-orange-600 transition font-medium"
//               >
//                 <ShoppingBag className="h-5 w-5" />
//                 Shop Now
//               </Link>

//               <button
//                 type="button"
//                 onClick={handleSellerClick}
//                 className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-3 rounded-xl hover:bg-white hover:text-brand-orange transition font-medium"
//               >
//                 Become a Seller
//               </button>
//             </div>

//             {/* HERO ACTION TICKER */}
//             <div className="mt-8 mx-auto max-w-4xl overflow-hidden rounded-xl border border-white/30 bg-black/25 backdrop-blur-sm py-3">
//               <div className="nexoleolite-ticker-track nexoleolite-ticker-left">
//                 {[0, 1].map((copy) => (
//                   <div
//                     key={copy}
//                     className="flex shrink-0 items-center gap-4 px-5 sm:gap-7 sm:px-8"
//                     aria-hidden={copy === 1 ? 'true' : undefined}
//                   >
//                     {['LIST', 'BUY', 'SELL', 'DISCOVER', 'CONNECT', 'CHAT DIRECTLY', 'GROW'].map((item) => (
//                       <React.Fragment key={`${copy}-${item}`}>
//                         <span className="text-xs sm:text-sm font-extrabold tracking-[0.16em] text-white">
//                           {item}
//                         </span>
//                         <span className="text-brand-orange" aria-hidden="true">•</span>
//                       </React.Fragment>
//                     ))}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FRAUD AWARENESS TICKER */}
//       <section className="relative overflow-hidden border-y border-red-200 bg-red-50 dark:bg-red-950/40 dark:border-red-900">
//         <div className="overflow-hidden py-3 sm:py-4">
//           <div className="nexoleolite-ticker-track nexoleolite-ticker-right">
//             {[0, 1].map((copy) => (
//               <div
//                 key={copy}
//                 className="flex shrink-0 items-center gap-4 px-5 sm:gap-7 sm:px-8"
//                 aria-hidden={copy === 1 ? 'true' : undefined}
//               >
//                 {[
//                   '⚠ BEWARE OF FRAUD',
//                   'CHAT DIRECTLY WITH BUYERS AND SELLERS',
//                   'NEVER TRANSFER MONEY TO UNKNOWN ACCOUNTS',
//                   'PAY ONLY THROUGH OFFICIAL NEXOLEOLITE CHECKOUT',
//                   'NEVER SHARE OTP OR PASSWORD',
//                 ].map((item) => (
//                   <React.Fragment key={`${copy}-${item}`}>
//                     <span className="text-xs sm:text-sm font-extrabold tracking-wide text-red-700 dark:text-red-300">
//                       {item}
//                     </span>
//                     <span className="text-red-400" aria-hidden="true">•</span>
//                   </React.Fragment>
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section className="relative overflow-hidden">
//         <style>{`
//           @keyframes nexoEasyShoppingZap {
//             0%, 100% { transform: translateY(0) rotate(0) scale(1); }
//             18% { transform: translateY(-7px) rotate(-10deg) scale(1.12); }
//             36% { transform: translateY(1px) rotate(8deg) scale(.96); }
//             54% { transform: translateY(-4px) rotate(-5deg) scale(1.08); }
//             72% { transform: translateY(0) rotate(0) scale(1); }
//           }
//           @keyframes nexoEasyShoppingSpark {
//             0%, 100% { opacity: 0; transform: translate(0, 5px) scale(.45); }
//             35%, 65% { opacity: 1; transform: translate(7px, -8px) scale(1); }
//           }
//           @keyframes nexoEasyShoppingCardGlow {
//             0%, 100% { box-shadow: 0 8px 22px rgba(249,115,22,.10); }
//             50% { box-shadow: 0 13px 34px rgba(249,115,22,.25); }
//           }
//           .nexoleolite-feature-card {
//             min-width: 0;
//             transition: transform .3s ease, box-shadow .3s ease;
//           }
//           .nexoleolite-feature-card:hover { transform: translateY(-5px); }
//           .nexoleolite-easy-shopping-card {
//             border: 1px solid rgba(249,115,22,.28);
//             animation: nexoEasyShoppingCardGlow 3s ease-in-out infinite;
//           }
//           .nexoleolite-easy-shopping-zap {
//             display: block;
//             animation: nexoEasyShoppingZap 2.2s ease-in-out infinite;
//           }
//           .nexoleolite-easy-shopping-spark {
//             position: absolute;
//             top: 1px;
//             right: 0;
//             color: #f97316;
//             animation: nexoEasyShoppingSpark 1.8s ease-in-out infinite;
//           }
//           .nexoleolite-easy-shopping-orbit {
//             position: absolute;
//             width: 8px;
//             height: 8px;
//             right: -1px;
//             bottom: 3px;
//             border-radius: 999px;
//             background: #fdba74;
//             box-shadow: 0 0 0 4px rgba(249,115,22,.12);
//             animation: nexoEasyShoppingSpark 2.1s ease-in-out infinite .35s;
//           }
//           @media (prefers-reduced-motion: reduce) {
//             .nexoleolite-feature-card,
//             .nexoleolite-easy-shopping-card,
//             .nexoleolite-easy-shopping-zap,
//             .nexoleolite-easy-shopping-spark,
//             .nexoleolite-easy-shopping-orbit { animation: none !important; transition: none !important; }
//           }
//         `}</style>
//         <div className="absolute inset-0 z-0">
//           <img
//             src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=600&fit=crop"
//             alt="Shopping bags and products"
//             className="w-full h-full object-cover"
//             loading="lazy"
//           />
//           <div className="absolute inset-0 bg-white/70 dark:bg-gray-900/70" />
//         </div>

//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {features.map((feature) => (
//               <div
//                 key={feature.title}
//                 className={`nexoleolite-feature-card flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md backdrop-blur-sm ${
//                   feature.title === 'Easy Shopping' ? 'nexoleolite-easy-shopping-card' : ''
//                 }`}
//               >
//                 {/* FAST DELIVERY AND EASY SHOPPING ANIMATED ICONS */}
//                 {feature.title === 'Fast Delivery' ? (
//                   <div className="nexoleolite-delivery-scene">
//                     <div className="nexoleolite-delivery-truck">
//                       {feature.icon}
//                     </div>
//                     <div className="nexoleolite-delivery-road" />
//                   </div>
//                 ) : feature.title === 'Easy Shopping' ? (
//                   <div className="relative shrink-0 rounded-full bg-orange-50 p-3 text-brand-orange">
//                     <span className="nexoleolite-easy-shopping-zap">{feature.icon}</span>
//                     <Star className="nexoleolite-easy-shopping-spark h-3.5 w-3.5 fill-current" />
//                     <span className="nexoleolite-easy-shopping-orbit" />
//                   </div>
//                 ) : (
//                   <div className="p-3 bg-brand-orange/10 rounded-full text-brand-orange">
//                     {feature.icon}
//                   </div>
//                 )}

//                 <div className={
//                   feature.title === 'Fast Delivery'
//                     ? 'nexoleolite-delivery-content'
//                     : feature.title === 'Easy Shopping'
//                       ? 'min-w-0'
//                       : ''
//                 }>
//                   <h3 className="font-semibold text-gray-900 dark:text-white">
//                     {feature.title}
//                   </h3>
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     {feature.desc}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* SHOP BY CATEGORY */}
//       <section
//         className="nexo-category-section relative isolate overflow-hidden py-16 bg-orange-50"
//       >
//         {/* Use a real image element so the shop photograph reliably paints behind the section on desktop and mobile. */}
//         <img
//           src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2200&q=85"
//           alt=""
//           aria-hidden="true"
//           loading="eager"
//           fetchPriority="high"
//           className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
//           onError={(event) => {
//             event.currentTarget.onerror = null;
//             event.currentTarget.src = 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=2200&q=85';
//           }}
//         />
//         <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-white/55 via-white/45 to-orange-50/60" />
//         <style>{`
//           @keyframes nexoCategoryEnter {
//             from { opacity: 0; transform: translateY(14px) scale(.98); }
//             to { opacity: 1; transform: translateY(0) scale(1); }
//           }
//           /* Category photos slide in, make a small bounce, then slide out as the next photo arrives. */
//           @keyframes nexoCategorySwim {
//             0% { opacity: 0; transform: translate3d(42%, 5px, 0) scale(.88); }
//             9% { opacity: 1; transform: translate3d(-5%, -3px, 0) scale(1.04); }
//             17% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
//             34% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.035); }
//             48% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
//             78% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
//             100% { opacity: 0; transform: translate3d(-42%, -4px, 0) scale(.9); }
//           }
//           /* The 10 priority category cards visibly bounce to the right and return. */
//           @keyframes nexoCategoryRightBounce {
//             0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
//             18% { transform: translate3d(9px, -5px, 0) scale(1.015); }
//             38% { transform: translate3d(22px, 0, 0) scale(1.025); }
//             54% { transform: translate3d(15px, -7px, 0) scale(1.015); }
//             70% { transform: translate3d(5px, 0, 0) scale(1.005); }
//           }
//           .nexo-category-image-swim {
//             animation: nexoCategorySwim 5s ease-in-out infinite;
//             will-change: transform, opacity;
//           }
//           .nexo-category-card.nexo-category-featured {
//             position: relative;
//             z-index: 1;
//             animation: nexoCategoryRightBounce 3.8s ease-in-out infinite;
//             animation-delay: var(--category-bounce-delay, 0s);
//             will-change: transform;
//           }
//           .nexo-category-card.nexo-category-featured:hover {
//             z-index: 3;
//             animation-play-state: paused;
//           }
//           .nexo-category-card:hover .nexo-category-image-swim {
//             animation-play-state: paused;
//           }
//           @media (max-width: 639px) {
//             .nexo-category-section {
//               background-position: center center;
//               background-attachment: scroll;
//             }
//             .nexo-category-card.nexo-category-featured {
//               animation-duration: 3.5s;
//             }
//             @keyframes nexoCategoryRightBounce {
//               0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
//               20% { transform: translate3d(5px, -4px, 0) scale(1.015); }
//               42% { transform: translate3d(12px, 0, 0) scale(1.02); }
//               58% { transform: translate3d(8px, -5px, 0) scale(1.01); }
//               74% { transform: translate3d(3px, 0, 0) scale(1.005); }
//             }
//           }
//           @media (prefers-reduced-motion: reduce) {
//             .nexo-category-image-swim,
//             .nexo-category-card.nexo-category-featured {
//               animation: none !important;
//               will-change: auto;
//             }
//           }
//         `}</style>
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
//             <div>
//               <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange mb-2">Explore the marketplace</p>
//               <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
//                 Shop by <span className="text-brand-orange">Category</span>
//               </h2>
//               <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Explore main categories, browse collections, and narrow down to exactly what you need.</p>
//             </div>
//             <button type="button" onClick={() => navigate('/shop')} className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:gap-3 transition-all">
//               View all products <ArrowRight className="h-4 w-4" />
//             </button>
//           </div>

//           <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
//             <button type="button" onClick={() => { setCategoryLevel('main'); setActiveMainCategory(null); setActiveCategory(null); }} className={`font-semibold ${categoryLevel === 'main' ? 'text-brand-orange' : 'text-gray-500 hover:text-brand-orange'}`}>All categories</button>
//             {activeMainCategory && <><ChevronRight className="h-4 w-4 text-gray-400" /><button type="button" onClick={() => { setCategoryLevel('category'); setActiveCategory(null); }} className={`font-semibold ${categoryLevel === 'category' ? 'text-brand-orange' : 'text-gray-500 hover:text-brand-orange'}`}>{activeMainCategory.name}</button></>}
//             {activeCategory && <><ChevronRight className="h-4 w-4 text-gray-400" /><span className="font-semibold text-brand-orange">{activeCategory.name}</span></>}
//           </div>

//           <div key={`${categoryLevel}-${activeMainCategory?.name || 'all'}-${activeCategory?.name || ''}`} className={categoryLevel === 'main' ? 'grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4' : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 animate-[nexoCategoryEnter_.35s_ease-out]'}>
//             {categoryLevel === 'main' && categoryTaxonomy.map((category, index) => (
//               <button
//                 key={category.name}
//                 type="button"
//                 onClick={() => openMainCategory(category)}
//                 className={`nexo-category-card group min-w-0 text-left rounded-2xl border border-gray-100 dark:border-gray-700 bg-white/95 dark:bg-gray-800/95 p-2.5 sm:p-3 shadow-sm hover:shadow-xl hover:border-orange-300 dark:hover:border-orange-500 transition-all ${[
//                   'Electronics',
//                   'Phones & Tablets',
//                   'Computers & Accessories',
//                   'Fashion',
//                   'Home & Furniture',
//                   'Home Appliances',
//                   'Beauty & Personal Care',
//                   'Health & Wellness',
//                   'Sports & Outdoors',
//                   'Automotive',
//                 ].includes(category.name) ? 'nexo-category-featured' : ''}`}
//                 style={{ '--category-bounce-delay': `${(index % 10) * 0.22}s` }}
//               >
//                 <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-orange-50 dark:bg-gray-700">
//                   <img
//                     key={`${category.name}-${categoryImageIndices[index]}`}
//                     src={category.images[categoryImageIndices[index] % category.images.length]}
//                     alt={category.alt}
//                     className="nexo-category-image-swim h-full w-full object-cover transition duration-500 group-hover:scale-110"
//                     style={{ animationDelay: `${(index % 6) * 0.32}s` }}
//                     loading="lazy"
//                     decoding="async"
//                     onError={(event) => {
//                       const image = event.currentTarget;
//                       const failed = Number(image.dataset.failedCount || 0);
//                       const nextIndex = failed + 1;

//                       // Try the other image assigned to this category first.
//                       if (nextIndex < category.images.length) {
//                         image.dataset.failedCount = String(nextIndex);
//                         image.src = category.images[nextIndex];
//                         return;
//                       }

//                       // Final image fallback keeps a failed category from rendering blank.
//                       if (image.dataset.sharedFallback !== 'true') {
//                         image.dataset.sharedFallback = 'true';
//                         image.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&h=650&q=85';
//                         return;
//                       }

//                       image.style.display = 'none';
//                     }}
//                   />
//                   <span className="absolute bottom-2 right-2 rounded-full bg-white/95 p-1.5 text-brand-orange shadow"><ChevronRight className="h-4 w-4" /></span>
//                 </div>
//                 <p className="mt-2.5 text-xs sm:text-sm font-bold text-gray-800 dark:text-white">{category.name}</p>
//                 <p className="mt-1 text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{category.categories.length} collections</p>
//               </button>
//             ))}

//             {categoryLevel === 'category' && activeMainCategory?.categories.map((category, index) => (
//               <button key={category.name} type="button" onClick={() => openCategory(category)} className="group text-left rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm hover:shadow-xl hover:border-orange-300 dark:hover:border-orange-500 transition-all animate-[nexoCategoryEnter_.35s_ease-out]" style={{ animationDelay: `${index * 0.05}s` }}>
//                 <div className="flex items-center justify-between gap-2"><span className="font-bold text-gray-800 dark:text-white">{category.name}</span><ChevronRight className="h-5 w-5 shrink-0 text-brand-orange transition-transform group-hover:translate-x-1" /></div>
//                 <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{category.subcategories.length} subcategories</p>
//                 <div className="mt-4 flex flex-wrap gap-1.5">{category.subcategories.slice(0, 3).map((sub) => <span key={sub} className="rounded-full bg-orange-50 dark:bg-orange-900/20 px-2 py-1 text-[10px] text-gray-600 dark:text-gray-300">{sub}</span>)}</div>
//               </button>
//             ))}

//             {categoryLevel === 'subcategory' && activeCategory?.subcategories.map((subcategory, index) => (
//               <button key={subcategory} type="button" onClick={() => browseCategory(activeMainCategory.name, activeCategory.name, subcategory)} className="group flex min-h-[90px] items-center justify-between gap-3 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 text-left shadow-sm hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-500 transition-all animate-[nexoCategoryEnter_.35s_ease-out]" style={{ animationDelay: `${index * 0.04}s` }}>
//                 <span className="text-sm font-semibold text-gray-800 dark:text-white">{subcategory}</span><ArrowRight className="h-4 w-4 shrink-0 text-brand-orange transition-transform group-hover:translate-x-1" />
//               </button>
//             ))}
//           </div>

//           {categoryLevel !== 'main' && (
//             <div className="mt-7 flex flex-col sm:flex-row gap-3">
//               <button type="button" onClick={goBackCategoryLevel} className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:border-brand-orange hover:text-brand-orange transition"><ChevronRight className="h-4 w-4 rotate-180" /> Back</button>
//               <button type="button" onClick={() => browseCategory(activeMainCategory.name, categoryLevel === 'subcategory' ? activeCategory.name : '')} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition">View all {categoryLevel === 'subcategory' ? activeCategory.name : activeMainCategory.name} products <ArrowRight className="h-4 w-4" /></button>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* PREMIUM SELLERS + SELLER SEARCH */}
//       <section className="py-14 sm:py-20 bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//           {/* PREMIUM SELLERS HEADER */}
//           <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-8">
//             <div>
//               <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-brand-orange text-xs font-bold uppercase tracking-wider mb-4">
//                 <Crown className="h-4 w-4" />
//                 Premium Stores
//               </div>
//               <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
//                 Discover <span className="text-brand-orange">Premium Sellers</span>
//               </h2>
//               <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
//                 Discover active Premium sellers on Nexoleolite. Browse their stores,
//                 explore their products, and connect directly with sellers.
//               </p>
//             </div>

//             <Link
//               to="/shop"
//               className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:gap-3 transition-all"
//             >
//               Explore Marketplace <ArrowRight className="h-4 w-4" />
//             </Link>
//           </div>

//           {/* PREMIUM SELLERS CAROUSEL */}
//           {premiumSellersLoading ? (
//             <div className="flex justify-center py-16">
//               <Loader2 className="h-9 w-9 animate-spin text-brand-orange" />
//             </div>
//           ) : premiumSellers.length > 0 ? (
//             <div
//               className="relative"
//               onMouseEnter={() => setPremiumCarouselPaused(true)}
//               onMouseLeave={() => setPremiumCarouselPaused(false)}
//               onFocusCapture={() => setPremiumCarouselPaused(true)}
//               onBlurCapture={(event) => {
//                 if (!event.currentTarget.contains(event.relatedTarget)) {
//                   setPremiumCarouselPaused(false);
//                 }
//               }}
//             >
//               {/* CARD VIEWPORT */}
//               <div
//                 ref={premiumCarouselRef}
//                 onScroll={handlePremiumCarouselScroll}
//                 onTouchStart={(event) => {
//                   touchStartXRef.current = event.touches[0].clientX;
//                   setPremiumCarouselPaused(true);
//                 }}
//                 onTouchEnd={(event) => {
//                   if (touchStartXRef.current !== null) {
//                     const difference =
//                       touchStartXRef.current - event.changedTouches[0].clientX;

//                     if (Math.abs(difference) > 55) {
//                       if (difference > 0) {
//                         nextPremiumSeller();
//                       } else {
//                         previousPremiumSeller();
//                       }
//                     }
//                   }

//                   touchStartXRef.current = null;
//                   setPremiumCarouselPaused(false);
//                 }}
//                 className="premium-seller-scroll flex w-full max-w-[1000px] mx-auto overflow-x-auto snap-x snap-mandatory scroll-smooth rounded-[28px]"
//                 style={{ WebkitOverflowScrolling: 'touch' }}
//                 aria-label="Premium seller carousel"
//               >
//                 {premiumSellers.map((seller, index) => {
//                   const sellerName = getSellerName(seller);
//                   const sellerAvatar = getSellerAvatar(seller);
//                   const sellerUsername = getSellerUsername(seller);
//                   const productCount = getSellerProductCount(seller);
//                   const sellerPlan =
//                     seller?.premium_plan ||
//                     seller?.plan ||
//                     'Premium';
//                   const sellerTier = PREMIUM_SELLER_TIERS[
//                     Math.min(index, PREMIUM_SELLER_TIERS.length - 1)
//                   ];
//                   const tierStyle = {
//                     '--premium-banner': sellerTier.banner,
//                     '--premium-accent': sellerTier.accent,
//                     '--premium-glow': sellerTier.glow,
//                     borderColor: sellerTier.border,
//                   };

//                   return (
//                     <article
//                       key={getSellerId(seller) || index}
//                       className="min-w-full w-full snap-start overflow-hidden rounded-[28px] border bg-[#171717] text-white shadow-[0_18px_55px_rgba(0,0,0,0.28)]"
//                       style={tierStyle}
//                     >
//                       {/* RECENT SELLER PRODUCTS SHOWROOM */}
//                       <div
//                         className="premium-gold-banner premium-product-showroom relative h-[125px] sm:h-[145px] overflow-hidden border-b"
//                         style={{ borderColor: sellerTier.border }}
//                         aria-label={`Recent products from ${sellerName}`}
//                       >
//                         {(() => {
//                           const sellerProducts =
//                             premiumSellerProducts[String(getSellerId(seller))] || [];
//                           const productsWithImages = sellerProducts
//                             .map((product) => ({
//                               product,
//                               image: getSellerProductImage(product),
//                             }))
//                             .filter((item) => item.image);

//                           if (!productsWithImages.length) {
//                             return (
//                               <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-black/70 via-black/25 to-black/70">
//                                 <div className="text-center">
//                                   <ShoppingBag className="mx-auto h-8 w-8" style={{ color: sellerTier.accent }} />
//                                   <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: sellerTier.accent }}>
//                                     Seller Showroom
//                                   </p>
//                                 </div>
//                               </div>
//                             );
//                           }

//                           const showroomItems = [...productsWithImages, ...productsWithImages];

//                           return (
//                             <>
//                               <div className="premium-product-showroom-track">
//                                 {showroomItems.map((item, productIndex) => (
//                                   <div
//                                     key={`${item.product?.id || item.image}-${productIndex}`}
//                                     className="premium-product-showroom-item relative"
//                                   >
//                                     <img
//                                       src={item.image}
//                                       alt={item.product?.title || item.product?.name || 'Seller product'}
//                                       loading="lazy"
//                                     />
//                                     <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2 pb-2 pt-5">
//                                       <p className="truncate text-[10px] sm:text-xs font-semibold text-white">
//                                         {item.product?.title || item.product?.name || 'Recent product'}
//                                       </p>
//                                     </div>
//                                   </div>
//                                 ))}
//                               </div>
//                               <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25" />
//                             </>
//                           );
//                         })()}
//                       </div>

//                       {/* CARD CONTENT */}
//                       <div className="px-4 sm:px-6 pb-5 sm:pb-6">
//                         {/* PREMIUM LABELS */}
//                         <div className="flex items-center justify-between gap-3 pt-5">
//                           <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wide" style={{ backgroundColor: sellerTier.soft, color: sellerTier.accent }}>
//                             <Crown className="h-3.5 w-3.5 fill-current" />
//                             {sellerTier.name} Seller
//                           </span>
//                           <span className="inline-flex items-center rounded-full px-3 py-1.5 text-xs sm:text-sm font-semibold" style={{ backgroundColor: sellerTier.soft, color: sellerTier.accent }}>
//                             RANK #{index + 1}
//                           </span>
//                         </div>

//                         {/* SELLER PROFILE */}
//                         <div className="mt-4 flex items-center gap-4 sm:gap-5">
//                           <div className="h-[88px] w-[88px] sm:h-[110px] sm:w-[110px] shrink-0 overflow-hidden rounded-[20px] border border-white/20 bg-gray-700 shadow-xl">
//                             {sellerAvatar ? (
//                               <img
//                                 src={sellerAvatar}
//                                 alt={sellerName}
//                                 className="h-full w-full object-cover"
//                                 loading="lazy"
//                               />
//                             ) : (
//                               <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-500 to-amber-600 text-4xl font-extrabold text-white">
//                                 {sellerName.charAt(0).toUpperCase()}
//                               </div>
//                             )}
//                           </div>

//                           <div className="min-w-0 flex-1">
//                             <h3 className="truncate text-lg sm:text-xl font-bold text-white">
//                               {sellerName}
//                             </h3>
//                             <p className="mt-1 truncate text-sm sm:text-base text-gray-300">
//                               @{String(sellerUsername).replace(/^@/, '')}
//                             </p>
//                             <div className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: sellerTier.accent }}>
//                               <span className="flex h-4 w-4 items-center justify-center rounded-full border text-[10px]" style={{ borderColor: sellerTier.accent }}>
//                                 ✓
//                               </span>
//                               Premium store
//                             </div>
//                           </div>
//                         </div>

//                         {/* DIVIDER */}
//                         <div className="my-6 border-t" style={{ borderColor: sellerTier.border, opacity: 0.35 }} />

//                         {/* STORE STATISTICS */}
//                         <div className="grid grid-cols-2 gap-4 sm:gap-8">
//                           <div>
//                             <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
//                               {productCount}
//                             </p>
//                             <p className="mt-2 text-sm sm:text-base text-gray-300">
//                               Products listed
//                             </p>
//                           </div>

//                           <div>
//                             <p className="text-2xl sm:text-3xl font-bold text-white capitalize">
//                               {sellerPlan}
//                             </p>
//                             <p className="mt-2 text-sm sm:text-base text-gray-300">
//                               Membership
//                             </p>
//                           </div>
//                         </div>

//                         {/* VISIT STORE BUTTON */}
//                         <button
//                           type="button"
//                           onClick={() => openSellerProfile(seller)}
//                           className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base sm:text-lg font-extrabold uppercase tracking-wide text-[#111111] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-xl focus:outline-none focus:ring-4"
//                           style={{ backgroundColor: sellerTier.accent, boxShadow: `0 10px 24px ${sellerTier.glow}`, '--tw-ring-color': sellerTier.accent }}
//                         >
//                           Visit Seller's Store
//                           <ArrowRight className="h-5 w-5" />
//                         </button>
//                       </div>
//                     </article>
//                   );
//                 })}
//               </div>

//               {/* CAROUSEL CONTROLS */}
//               {premiumSellers.length > 1 && (
//                 <div className="mx-auto mt-5 flex max-w-[1000px] items-center justify-between gap-4">
//                   <div className="flex items-center gap-2">
//                     <button
//                       type="button"
//                       onClick={previousPremiumSeller}
//                       aria-label="Previous premium seller"
//                       className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 shadow-sm transition hover:border-brand-orange hover:bg-brand-orange hover:text-white dark:border-gray-600 dark:bg-gray-800 dark:text-white"
//                     >
//                       <ChevronLeft className="h-5 w-5" />
//                     </button>

//                     <button
//                       type="button"
//                       onClick={nextPremiumSeller}
//                       aria-label="Next premium seller"
//                       className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 shadow-sm transition hover:border-brand-orange hover:bg-brand-orange hover:text-white dark:border-gray-600 dark:bg-gray-800 dark:text-white"
//                     >
//                       <ChevronRight className="h-5 w-5" />
//                     </button>
//                   </div>

//                   <div className="flex items-center justify-center gap-2">
//                     {premiumSellers.map((seller, index) => (
//                       <button
//                         key={getSellerId(seller) || index}
//                         type="button"
//                         onClick={() => goToPremiumSeller(index)}
//                         aria-label={`Go to premium seller ${index + 1}`}
//                         aria-current={premiumActiveIndex === index ? 'true' : undefined}
//                         className={`h-2.5 rounded-full transition-all duration-300 ${
//                           premiumActiveIndex === index
//                             ? 'w-8 bg-brand-orange'
//                             : 'w-2.5 bg-gray-300 hover:bg-orange-300 dark:bg-gray-600'
//                         }`}
//                       />
//                     ))}
//                   </div>

//                   <p className="min-w-[65px] text-right text-xs font-semibold tabular-nums text-gray-500 dark:text-gray-400">
//                     {premiumActiveIndex + 1} / {premiumSellers.length}
//                   </p>
//                 </div>
//               )}

//               <p className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400">
//                 Swipe to explore more Premium sellers
//               </p>
//             </div>
//           ) : (
//             <div className="rounded-3xl border border-orange-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 sm:p-10 text-center shadow-sm">
//               <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-orange-100 dark:bg-orange-900/30 text-brand-orange">
//                 <Store className="h-8 w-8" />
//               </div>
//               <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
//                 Premium stores are growing on Nexoleolite
//               </h3>
//               <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
//                 Premium sellers will appear here so you can explore their stores,
//                 profile photos, and products in one place.
//               </p>
//               <button
//                 type="button"
//                 onClick={goToPremium}
//                 className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-orange px-6 py-3 font-bold text-white hover:bg-orange-600 transition"
//               >
//                 Become a Premium Seller <Crown className="h-4 w-4" />
//               </button>
//             </div>
//           )}

//           {/* PREMIUM PROMO */}
//           <div
//             className="mt-8 relative isolate overflow-hidden rounded-3xl bg-gray-950 text-white shadow-xl"
//             style={{
//               backgroundImage: "url('/premium-store-background.png')",
//               backgroundSize: 'cover',
//               backgroundPosition: 'center',
//               backgroundRepeat: 'no-repeat',
//             }}
//           >
//             {/* Dark overlay keeps the existing text and button easy to read. */}
//             <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-amber-950/45" />
//             <div className="relative z-10 flex flex-row items-center justify-between gap-2 sm:gap-6 p-3 sm:p-8">
//               <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-4">
//                 <div className="shrink-0 rounded-xl sm:rounded-2xl bg-brand-orange p-2 sm:p-3">
//                   <Crown className="h-5 w-5 sm:h-6 sm:w-6" />
//                 </div>
//                 <div className="min-w-0">
//                   <h3 className="text-sm sm:text-2xl font-extrabold leading-tight">
//                     Want your store to stand out?
//                   </h3>
//                   <p className="mt-1 sm:mt-2 text-xs sm:text-base leading-relaxed text-gray-300 max-w-2xl">
//                     Become a Premium seller, showcase your products, boost your
//                     visibility, and give buyers more reasons to discover your store.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={goToPremium}
//                 className="shrink-0 inline-flex items-center justify-center gap-1 sm:gap-2 rounded-lg sm:rounded-xl bg-brand-orange px-2.5 sm:px-6 py-2.5 sm:py-3 text-[11px] sm:text-base font-bold whitespace-nowrap hover:bg-orange-600 transition"
//               >
//                 Explore Premium <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//               </button>
//             </div>
//           </div>

//           {/* SELLER SEARCH */}
//           <div className="seller-search-showcase relative isolate mt-14 overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-800/90 p-6 sm:p-8 shadow-lg">
//             <style>{`
//               @keyframes nexoSellerProductFloat {
//                 0%, 100% { opacity: .16; transform: translate3d(0, 12px, 0) scale(.88) rotate(-5deg); }
//                 45% { opacity: .48; transform: translate3d(0, -16px, 0) scale(1.04) rotate(4deg); }
//                 70% { opacity: .28; transform: translate3d(0, 5px, 0) scale(.96) rotate(-2deg); }
//               }
//               .seller-search-showcase-bg {
//                 position: absolute;
//                 inset: 0;
//                 z-index: 0;
//                 background-image:
//                   linear-gradient(110deg, rgba(255,255,255,.91), rgba(255,255,255,.80)),
//                   url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&h=900&fit=crop');
//                 background-size: cover;
//                 background-position: center;
//               }
//               .dark .seller-search-showcase-bg {
//                 background-image:
//                   linear-gradient(110deg, rgba(17,24,39,.91), rgba(17,24,39,.82)),
//                   url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&h=900&fit=crop');
//               }
//               .seller-search-floating-product {
//                 position: absolute;
//                 width: clamp(38px, 5.5vw, 72px);
//                 height: clamp(38px, 5.5vw, 72px);
//                 border: 2px solid rgba(255,255,255,.9);
//                 border-radius: 15px;
//                 object-fit: cover;
//                 box-shadow: 0 8px 24px rgba(15,23,42,.20);
//                 animation: nexoSellerProductFloat var(--float-duration, 7s) ease-in-out infinite;
//                 animation-delay: var(--float-delay, 0s);
//                 pointer-events: none;
//               }
//               @media (prefers-reduced-motion: reduce) {
//                 .seller-search-floating-product { animation: none !important; opacity: .2; }
//               }
//             `}</style>
//             <div className="seller-search-showcase-bg" aria-hidden="true" />
//             <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
//               {sellerSearchShowcaseProducts.map((item, index) => {
//                 const left = (index * 19 + item.sellerIndex * 7 + item.productIndex * 11) % 94;
//                 const top = (index * 29 + item.sellerIndex * 13 + item.productIndex * 17) % 82;
//                 return (
//                   <img
//                     key={`seller-search-product-${item.sellerIndex}-${item.product?.id || item.productIndex}`}
//                     src={item.image}
//                     alt=""
//                     loading="lazy"
//                     className="seller-search-floating-product"
//                     style={{
//                       left: `${left}%`,
//                       top: `${top}%`,
//                       '--float-delay': `${-((index % 16) * 0.55)}s`,
//                       '--float-duration': `${6 + (index % 5)}s`,
//                     }}
//                   />
//                 );
//               })}
//             </div>
//             <div className="relative z-10">
//             <div className="flex items-start gap-4 mb-6">
//               <div className="shrink-0 rounded-2xl bg-gray-100 dark:bg-gray-700 p-3 text-brand-orange">
//                 <Users className="h-6 w-6" />
//               </div>
//               <div>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
//                   Find a <span className="text-brand-orange">Seller</span>
//                 </h2>
//                 <p className="mt-2 text-gray-600 dark:text-gray-400">
//                   Search Nexoleolite users by name or username and visit their public profile.
//                 </p>
//               </div>
//             </div>

//             <form onSubmit={handleSellerSearch} className="relative max-w-3xl">
//               <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
//               <input
//                 type="search"
//                 value={sellerSearchQuery}
//                 onChange={(event) => setSellerSearchQuery(event.target.value)}
//                 placeholder={sellerSearchPlaceholder || 'Search for a seller by name...'}
//                 className="w-full rounded-2xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white pl-12 pr-12 py-4 outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition"
//                 aria-label="Search registered Nexoleolite users"
//               />
//               {sellerSearchQuery && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSellerSearchQuery('');
//                     setSellerSearchResults([]);
//                     setSellerSearchError('');
//                   }}
//                   className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 dark:hover:text-white"
//                   aria-label="Clear seller search"
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               )}
//             </form>

//             <div id="seller-search-results" className="mt-6">
//               {sellerSearchQuery.trim().length < 2 ? (
//                 <div className="rounded-2xl bg-gray-50 dark:bg-gray-900 p-6 text-center">
//                   <Users className="h-8 w-8 text-gray-400 mx-auto" />
//                   <p className="mt-3 text-gray-500 dark:text-gray-400">
//                     Enter at least 2 characters to search registered users.
//                   </p>
//                 </div>
//               ) : sellerSearchLoading ? (
//                 <div className="flex items-center justify-center gap-3 py-10 text-gray-500">
//                   <Loader2 className="h-5 w-5 animate-spin text-brand-orange" />
//                   Searching users...
//                 </div>
//               ) : sellerSearchError ? (
//                 <div className="rounded-2xl bg-red-50 dark:bg-red-900/20 p-5 text-center text-red-600 dark:text-red-400">
//                   {sellerSearchError}
//                 </div>
//               ) : sellerSearchResults.length > 0 ? (
//                 <>
//                   <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
//                     {sellerSearchResults.length} matching account{sellerSearchResults.length !== 1 ? 's' : ''}
//                   </p>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//                     {sellerSearchResults.map((seller, index) => {
//                       const sellerId = getSellerId(seller);
//                       const avatar = getSellerAvatar(seller);
//                       const sellerName = getSellerName(seller);

//                       return (
//                         <div
//                           key={sellerId || seller.username || index}
//                           className="flex items-center gap-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 hover:border-brand-orange/50 transition"
//                         >
//                           <div className="shrink-0 w-14 h-14 rounded-full overflow-hidden bg-orange-100 dark:bg-orange-900/30">
//                             {avatar ? (
//                               <img
//                                 src={avatar}
//                                 alt={sellerName}
//                                 className="w-full h-full object-cover"
//                                 loading="lazy"
//                               />
//                             ) : (
//                               <div className="w-full h-full flex items-center justify-center text-brand-orange font-bold text-xl">
//                                 {sellerName.charAt(0).toUpperCase()}
//                               </div>
//                             )}
//                           </div>

//                           <div className="flex-1 min-w-0">
//                             <p className="font-semibold text-gray-900 dark:text-white truncate">
//                               {sellerName}
//                             </p>
//                             <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
//                               @{seller.username || 'user'}
//                             </p>
//                             {seller.is_premium && (
//                               <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-orange mt-1">
//                                 <Crown className="h-3 w-3" /> Premium
//                               </span>
//                             )}
//                           </div>

//                           {sellerId && (
//                             <button
//                               type="button"
//                               onClick={() => openSellerProfile(seller)}
//                               className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-brand-orange px-3 py-2 text-sm font-semibold text-white hover:bg-orange-600 transition"
//                             >
//                               View <ArrowRight className="h-3.5 w-3.5" />
//                             </button>
//                           )}
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </>
//               ) : (
//                 <div className="rounded-2xl bg-gray-50 dark:bg-gray-900 p-8 text-center">
//                   <Search className="h-8 w-8 text-gray-400 mx-auto" />
//                   <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">
//                     No users found
//                   </h3>
//                   <p className="mt-1 text-gray-500 dark:text-gray-400">
//                     Try a different name or username.
//                   </p>
//                 </div>
//               )}
//             </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ADVERTISEMENTS */}
//       <AdsCarousel />

//       {/* PROMOTED PRODUCTS — CIRCULAR ROLLING CAROUSEL */}
//       {promotedProducts.length > 0 && (
//         <section
//           className="nexo-promoted-section relative isolate overflow-hidden py-16"
//           style={{ backgroundColor: '#7c2d12' }}
//         >
//           {promotedBackgroundImage && (
//             <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
//               <img
//                 key={promotedBackgroundImage}
//                 src={promotedBackgroundImage}
//                 alt=""
//                 className="nexo-promoted-background-slide h-full w-full object-cover"
//               />
//             </div>
//           )}
//           <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(115deg,rgba(20,12,8,.84),rgba(35,20,10,.68)_52%,rgba(124,45,18,.66))]" />
//           <style>{`
//             @keyframes nexoPromotedWheelRoll {
//               from { transform: translate(-50%, -50%) rotateY(0deg); }
//               to { transform: translate(-50%, -50%) rotateY(360deg); }
//             }

//             @keyframes nexoPromotedBackgroundSlide {
//               from { opacity: 0; transform: scale(1.06) translateX(3%); }
//               to { opacity: 1; transform: scale(1) translateX(0); }
//             }

//             .nexo-promoted-background-slide {
//               animation: nexoPromotedBackgroundSlide 1.15s ease both;
//             }

//             .nexo-promoted-wheel-stage {
//               cursor: grab;
//               touch-action: pan-y;
//               user-select: none;
//               -webkit-user-select: none;
//             }
//             .nexo-promoted-wheel-stage:active { cursor: grabbing; }

//             .nexo-promoted-wheel-stage {
//               --promoted-radius: 430px;
//               position: relative;
//               width: 100%;
//               height: 590px;
//               overflow: hidden;
//               perspective: 1500px;
//               perspective-origin: 50% 45%;
//               isolation: isolate;
//             }

//             .nexo-promoted-wheel-stage::before {
//               content: "";
//               position: absolute;
//               z-index: 0;
//               left: 50%;
//               top: 52%;
//               width: min(88%, 1080px);
//               height: 72%;
//               border: 1px dashed rgba(249, 115, 22, .22);
//               border-radius: 50%;
//               transform: translate(-50%, -50%) rotateX(67deg);
//               pointer-events: none;
//             }

//             .nexo-promoted-wheel {
//               position: absolute;
//               z-index: 1;
//               top: 48%;
//               left: 50%;
//               width: 1px;
//               height: 1px;
//               transform-style: preserve-3d;
//               animation: nexoPromotedWheelRoll 34s linear infinite;
//               will-change: transform;
//             }

//             .nexo-promoted-wheel-stage:hover .nexo-promoted-wheel {
//               animation-play-state: paused;
//             }

//             .nexo-promoted-wheel-card {
//               position: absolute;
//               top: 0;
//               left: 0;
//               width: clamp(260px, 26vw, 350px);
//               transform-style: preserve-3d;
//               backface-visibility: hidden;
//               -webkit-backface-visibility: hidden;
//             }

//             .nexo-promoted-wheel-card > div {
//               width: 100%;
//             }

//             @media (max-width: 767px) {
//               .nexo-promoted-wheel-stage {
//                 --promoted-radius: 255px;
//                 height: 490px;
//                 perspective: 1000px;
//               }

//               .nexo-promoted-wheel {
//                 top: 46%;
//                 animation-duration: 28s;
//               }

//               .nexo-promoted-wheel-card {
//                 width: min(68vw, 270px);
//               }

//               .nexo-promoted-wheel-stage::before {
//                 width: 96%;
//                 height: 65%;
//               }
//             }

//             @media (max-width: 380px) {
//               .nexo-promoted-wheel-stage {
//                 --promoted-radius: 225px;
//                 height: 455px;
//               }

//               .nexo-promoted-wheel-card {
//                 width: 245px;
//               }
//             }

//             @media (prefers-reduced-motion: reduce) {
//               .nexo-promoted-wheel {
//                 animation: none !important;
//                 transform: translate(-50%, -50%) rotateY(0deg);
//                 position: relative;
//                 top: auto;
//                 left: auto;
//                 width: 100%;
//                 height: auto;
//                 display: grid;
//                 grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
//                 gap: 1.5rem;
//               }

//               .nexo-promoted-wheel-card {
//                 position: relative;
//                 top: auto;
//                 left: auto;
//                 width: 100%;
//                 transform: none !important;
//               }

//               .nexo-promoted-wheel-stage {
//                 height: auto;
//                 overflow: visible;
//                 perspective: none;
//               }

//               .nexo-promoted-wheel-stage::before {
//                 display: none;
//               }
//             }
//           `}</style>

//           <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex justify-between items-center gap-4 mb-8">
//               <div>
//                 <h2 className="text-2xl font-bold text-white flex items-center gap-2">
//                   <Zap className="h-6 w-6 text-brand-orange" />
//                   Promoted Products
//                 </h2>
//                 <p className="mt-2 text-sm text-white/85">
//                   Products sellers are promoting on Nexoleolite.
//                 </p>
//               </div>
//               <Link
//                 to="/shop?boosted=true"
//                 className="text-brand-orange flex items-center gap-1 hover:gap-2 transition shrink-0"
//               >
//                 View All <ChevronRight className="h-4 w-4" />
//               </Link>
//             </div>

//             <div
//               className="nexo-promoted-wheel-stage"
//               aria-label="Promoted products. Drag or swipe horizontally to rotate."
//               onPointerDown={handlePromotedPointerDown}
//               onPointerMove={handlePromotedPointerMove}
//               onPointerUp={handlePromotedPointerEnd}
//               onPointerCancel={handlePromotedPointerEnd}
//               onLostPointerCapture={handlePromotedPointerEnd}
//             >
//               <div className="nexo-promoted-wheel" ref={promotedWheelRef}>
//                 {promotedProducts.slice(0, 8).map((product, index, products) => {
//                   const angle = (360 / products.length) * index;

//                   return (
//                     <div
//                       key={product.id}
//                       className="nexo-promoted-wheel-card"
//                       style={{
//                         /* Let each card face outward with the wheel.
//                            Counter-rotating the card made its back face point
//                            toward the viewer halfway through the rotation. */
//                         transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(var(--promoted-radius))`,
//                       }}
//                     >
//                       <div className="relative min-w-0">
//                         <span className="absolute top-2 left-2 z-10 inline-flex items-center gap-1 rounded-full bg-brand-orange px-3 py-1 text-xs font-semibold text-white shadow">
//                           <Zap className="h-3 w-3" />
//                           Promoted
//                         </span>
//                         <ProductCard product={product} />
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* DISCOUNT DEALS — CONTINUOUS SLIDING CAROUSEL */}
//       {discountProducts.length > 0 && (
//         <section className="py-16 bg-gradient-to-br from-red-50 via-orange-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
//                   <Zap className="h-6 w-6 text-red-500" />
//                   Discount Deals
//                 </h2>
//                 <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
//                   Save more on products with active discounts. Limited-time offers from sellers.
//                 </p>
//               </div>
//               <Link
//                 to="/shop?discounted=true"
//                 className="inline-flex items-center gap-1 text-brand-orange hover:gap-2 transition shrink-0 font-medium"
//               >
//                 View All Deals <ChevronRight className="h-4 w-4" />
//               </Link>
//             </div>

//             {/* SLIDING PRODUCT TRACK */}
//             <div
//               className="nexoleolite-discount-viewport rounded-2xl"
//               aria-label="Discount deals carousel"
//             >
//               <div className="nexoleolite-discount-track">
//                 {/* FIRST SET */}
//                 <div className="nexoleolite-discount-group">
//                   {discountProducts.slice(0, 8).map((product) => (
//                     <div
//                       key={`discount-first-${product.id}`}
//                       className="nexoleolite-discount-card relative"
//                     >
//                       <ProductCard product={product} />
//                     </div>
//                   ))}
//                 </div>

//                 {/* DUPLICATE SET FOR SEAMLESS LOOP */}
//                 <div
//                   className="nexoleolite-discount-group"
//                   aria-hidden="true"
//                 >
//                   {discountProducts.slice(0, 8).map((product) => (
//                     <div
//                       key={`discount-second-${product.id}`}
//                       className="nexoleolite-discount-card relative"
//                     >
//                       <ProductCard product={product} />
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* FEATURED PRODUCTS */}
//       <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center mb-8">
//             <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
//               Featured Products
//             </h2>
//             <Link
//               to="/shop"
//               className="text-brand-orange flex items-center gap-1 hover:gap-2 transition"
//             >
//               View All <ChevronRight className="h-4 w-4" />
//             </Link>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {featuredProducts.slice(0, 8).map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* NEW ARRIVALS — STAGGERED BOUNCE ANIMATION */}
//       <section className="py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center mb-8">
//             <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
//               New Arrivals
//             </h2>
//             <Link
//               to="/shop?sort=newest"
//               className="text-brand-orange flex items-center gap-1 hover:gap-2 transition"
//             >
//               View All <ChevronRight className="h-4 w-4" />
//             </Link>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {newArrivals.slice(0, 8).map((product, index) => (
//               <div
//                 key={product.id}
//                 className="nexoleolite-new-arrival-card"
//                 style={{
//                   animationDelay: `${(index % 4) * 0.25}s`,
//                 }}
//               >
//                 <ProductCard product={product} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* TRENDING PRODUCTS */}
//       <section
//         className="relative isolate overflow-hidden py-16"
//         style={{ backgroundColor: '#7c2d12' }}
//       >
//         {trendingBackgroundImage && (
//           <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
//             <img
//               key={trendingBackgroundImage}
//               src={trendingBackgroundImage}
//               alt=""
//               className="nexo-trending-background-slide h-full w-full object-cover"
//             />
//           </div>
//         )}
//         <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(115deg,rgba(20,12,8,.84),rgba(35,20,10,.68)_52%,rgba(124,45,18,.66))]" />
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center mb-8">
//             <h2 className="text-2xl font-bold text-white flex items-center gap-2">
//               <TrendingUp className="h-6 w-6 text-orange-300" />
//               Trending Now
//             </h2>
//             <Link
//               to="/shop?sort=popular"
//               className="text-orange-200 flex items-center gap-1 hover:gap-2 transition"
//             >
//               View All <ChevronRight className="h-4 w-4" />
//             </Link>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {trendingProducts.slice(0, 8).map((product, index) => (
//               <div
//                 key={product.id}
//                 className="nexo-trending-flip-card"
//                 style={{ animationDelay: `${(index % 4) * 0.65}s` }}
//               >
//                 <ProductCard product={product} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* SELLER CALL TO ACTION */}
//       <section className="bg-gradient-to-br from-brand-orange/20 via-brand-light/30 to-white dark:from-brand-orange/30 dark:via-brand-dark/50 dark:to-gray-900 py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
//             Ready to Start Selling?
//           </h2>
//           <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
//             Join Nexoleolite, showcase your products, connect with buyers, and grow your business.
//           </p>
//           <button
//             type="button"
//             onClick={handleSellerClick}
//             className="inline-flex items-center gap-2 bg-brand-orange text-white px-8 py-3 rounded-xl font-semibold hover:bg-orange-600 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1"
//           >
//             Become a Seller <ArrowRight className="h-4 w-4" />
//           </button>
//         </div>
//       </section>

//       {/* TRENDING PRODUCT 3D FLIP */}
//       <style>{`
//         @keyframes nexoTrendingBackgroundSlide {
//           from { opacity: 0; transform: scale(1.07) translateX(4%); }
//           to { opacity: 1; transform: scale(1) translateX(0); }
//         }
//         .nexo-trending-background-slide {
//           animation: nexoTrendingBackgroundSlide 1.2s ease both;
//         }
//         @keyframes nexoTrendingProductFlip {
//           0%, 12% { transform: perspective(1200px) rotateY(0deg); }
//           22% { transform: perspective(1200px) rotateY(-12deg) translateY(-3px); }
//           38% { transform: perspective(1200px) rotateY(180deg); }
//           52% { transform: perspective(1200px) rotateY(360deg); }
//           64%, 100% { transform: perspective(1200px) rotateY(360deg); }
//         }
//         .nexo-trending-flip-card {
//           min-width: 0;
//           transform-style: preserve-3d;
//           backface-visibility: hidden;
//           animation: nexoTrendingProductFlip 8.5s cubic-bezier(.45, .05, .25, 1) infinite;
//           will-change: transform;
//         }
//         .nexo-trending-flip-card:hover {
//           animation-play-state: paused;
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .nexo-trending-flip-card {
//             animation: none !important;
//             will-change: auto;
//           }
//         }
//       `}</style>

//       {/* MARKETPLACE SAFETY REMINDER */}
//       <style>{`
//         @keyframes nexoleoliteSafetyBounce {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-10px); }
//         }
//         .nexoleolite-safety-bounce {
//           animation: nexoleoliteSafetyBounce 2s ease-in-out infinite;
//           will-change: transform;
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .nexoleolite-safety-bounce {
//             animation: none;
//             will-change: auto;
//           }
//         }
//       `}</style>
//       <section className="py-10 sm:py-14 bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="relative overflow-hidden rounded-3xl border border-orange-200 dark:border-orange-900/60 bg-white dark:bg-gray-800 shadow-lg nexoleolite-safety-bounce">
//             <div className="absolute inset-y-0 left-0 w-1.5 bg-brand-orange" />
//             <div className="flex flex-col md:flex-row md:items-center gap-5 p-6 sm:p-8">
//               <div className="shrink-0 rounded-2xl bg-orange-100 dark:bg-orange-900/30 p-4 text-brand-orange">
//                 <Shield className="h-8 w-8" />
//               </div>
//               <div className="flex-1">
//                 <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-600 dark:text-red-400 mb-2">
//                   Stay alert • Shop safely
//                 </p>
//                 <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">
//                   Your safety matters on Nexoleolite
//                 </h2>
//                 <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
//                   Buyers and sellers can chat directly to ask questions and discuss products. Be careful of fraud: never transfer money to unknown accounts, complete payments only through official Nexoleolite checkout, and never share your OTP or password.
//                 </p>
//               </div>
//               <Link
//                 to="/shop"
//                 className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-3 font-semibold text-white hover:bg-orange-600 transition"
//               >
//                 Shop Safely <ArrowRight className="h-4 w-4" />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default LandingPage;





import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, MapPin, Star, TrendingUp, ChevronRight, ChevronLeft,
  ShoppingBag, ArrowRight, Zap, Shield, Truck, Heart, Crown,
  Store, Users, X, Loader2,
} from 'lucide-react';

import ProductCard from '../../components/ui/ProductCard';
import AdsCarousel from '../../components/common/AdsCarousel';
import { productsService } from '../../services/products';
import { usersService } from '../../services/users';
import { premiumService } from '../../services/premium';
import api from '../../services/api';
import { useAuthStore } from '../../store/authStore';

const PREMIUM_SELLER_TIERS = [
  { name: 'Gold', accent: '#fbbf24', soft: 'rgba(251,191,36,.16)', border: 'rgba(251,191,36,.78)', glow: 'rgba(245,158,11,.72)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(245,158,11,.78), transparent 34%), linear-gradient(155deg,#090909 0%,#21150b 42%,#050505 70%,#5a2b08 100%)' },
  { name: 'Silver', accent: '#d1d5db', soft: 'rgba(209,213,219,.16)', border: 'rgba(209,213,219,.78)', glow: 'rgba(203,213,225,.7)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(203,213,225,.58), transparent 34%), linear-gradient(155deg,#080a0d 0%,#252a31 42%,#080a0d 72%,#59616b 100%)' },
  { name: 'Bronze', accent: '#cd7f32', soft: 'rgba(205,127,50,.17)', border: 'rgba(205,127,50,.8)', glow: 'rgba(205,127,50,.72)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(205,127,50,.7), transparent 34%), linear-gradient(155deg,#100905 0%,#2b180d 42%,#090604 72%,#633719 100%)' },
  { name: 'Platinum', accent: '#9ca3af', soft: 'rgba(156,163,175,.17)', border: 'rgba(156,163,175,.8)', glow: 'rgba(156,163,175,.7)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(156,163,175,.58), transparent 34%), linear-gradient(155deg,#08090c 0%,#252a35 42%,#08090c 72%,#555d6d 100%)' },
  { name: 'Diamond', accent: '#67e8f9', soft: 'rgba(103,232,249,.15)', border: 'rgba(103,232,249,.78)', glow: 'rgba(34,211,238,.68)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(34,211,238,.55), transparent 34%), linear-gradient(155deg,#061014 0%,#102a32 42%,#050b10 72%,#15566a 100%)' },
  { name: 'Ruby', accent: '#fb7185', soft: 'rgba(251,113,133,.16)', border: 'rgba(251,113,133,.8)', glow: 'rgba(244,63,94,.68)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(244,63,94,.62), transparent 34%), linear-gradient(155deg,#100609 0%,#32101b 42%,#090407 72%,#681b32 100%)' },
  { name: 'Sapphire', accent: '#60a5fa', soft: 'rgba(96,165,250,.16)', border: 'rgba(96,165,250,.8)', glow: 'rgba(59,130,246,.7)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(59,130,246,.62), transparent 34%), linear-gradient(155deg,#050914 0%,#101e3c 42%,#050811 72%,#173d78 100%)' },
  { name: 'Emerald', accent: '#34d399', soft: 'rgba(52,211,153,.16)', border: 'rgba(52,211,153,.8)', glow: 'rgba(16,185,129,.68)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(16,185,129,.58), transparent 34%), linear-gradient(155deg,#04100c 0%,#103026 42%,#040a08 72%,#145c43 100%)' },
  { name: 'Amethyst', accent: '#c4b5fd', soft: 'rgba(196,181,253,.16)', border: 'rgba(196,181,253,.8)', glow: 'rgba(139,92,246,.7)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(139,92,246,.62), transparent 34%), linear-gradient(155deg,#0b0712 0%,#24143a 42%,#08050e 72%,#4b2875 100%)' },
  { name: 'Onyx', accent: '#e5e7eb', soft: 'rgba(229,231,235,.14)', border: 'rgba(107,114,128,.9)', glow: 'rgba(107,114,128,.65)', banner: 'radial-gradient(ellipse at 82% 15%, rgba(107,114,128,.62), transparent 34%), linear-gradient(155deg,#030303 0%,#171717 42%,#050505 72%,#383838 100%)' },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [promotedProducts, setPromotedProducts] = useState([]);
  const [promotedBackgroundIndex, setPromotedBackgroundIndex] = useState(0);
  const [trendingBackgroundIndex, setTrendingBackgroundIndex] = useState(0);
  const promotedWheelRef = useRef(null);
  const promotedDragRef = useRef({ active: false, startX: 0, startTime: 0, duration: 34000, animation: null });
  const [discountProducts, setDiscountProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [homepageVideos, setHomepageVideos] = useState([]);

  // LOAD HOMEPAGE SHOWCASE VIDEOS (public feed managed from Admin Dashboard)
  useEffect(() => {
    let cancelled = false;

    const loadHomepageVideos = async () => {
      try {
        const response = await api.get('/admin/homepage-videos');
        const payload = response?.data;
        const videos = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.videos)
            ? payload.videos
            : [];

        if (!cancelled) setHomepageVideos(videos);
      } catch (error) {
        console.error('Unable to load homepage showcase videos:', error);
        if (!cancelled) setHomepageVideos([]);
      }
    };

    loadHomepageVideos();
    return () => { cancelled = true; };
  }, []);

  // PREMIUM SELLERS
  const [premiumSellers, setPremiumSellers] = useState([]);
  const [premiumSellersLoading, setPremiumSellersLoading] = useState(true);
  const [premiumSellerProducts, setPremiumSellerProducts] = useState({});
  const premiumCarouselRef = useRef(null);
  const premiumActiveIndexRef = useRef(0);
  const touchStartXRef = useRef(null);
  const [premiumActiveIndex, setPremiumActiveIndex] = useState(0);
  const [premiumCarouselPaused, setPremiumCarouselPaused] = useState(false);

  // SELLER SEARCH
  const [sellerSearchQuery, setSellerSearchQuery] = useState('');
  const [sellerSearchResults, setSellerSearchResults] = useState([]);
  const [sellerSearchLoading, setSellerSearchLoading] = useState(false);
  const [sellerSearchError, setSellerSearchError] = useState('');
  const [sellerSearchPlaceholder, setSellerSearchPlaceholder] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMainCategory, setSelectedMainCategory] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [categoryLevel, setCategoryLevel] = useState('main');
  const [activeMainCategory, setActiveMainCategory] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const [searchPlaceholder, setSearchPlaceholder] = useState('');

  // Rotate through real promoted-product photos in the section background.
  useEffect(() => {
    const imageCount = promotedProducts
      .map((product) => getSellerProductImage(product))
      .filter(Boolean).length;
    if (imageCount < 2) return undefined;
    const timer = window.setInterval(() => {
      setPromotedBackgroundIndex((current) => (current + 1) % imageCount);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [promotedProducts]);

  // Give Trending Now its own automatic background slideshow, independent of
  // the product cards and the Promoted Products background.
  useEffect(() => {
    const imageCount = trendingProducts
      .map((product) => getSellerProductImage(product))
      .filter(Boolean)
      .filter((image, index, images) => images.indexOf(image) === index).length;
    if (imageCount < 2) return undefined;
    const timer = window.setInterval(() => {
      setTrendingBackgroundIndex((current) => (current + 1) % imageCount);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [trendingProducts]);

  // ANIMATED SEARCH PLACEHOLDER
  useEffect(() => {
    const phrases = [
      'What are you looking for?',
      'Search phones, laptops, and electronics...',
      'Find fashion, shoes, and accessories...',
      'Discover something amazing...',
      'Search for your favorite products...',
    ];

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeout;

    const animatePlaceholder = () => {
      const currentPhrase = phrases[phraseIndex];

      if (!deleting) {
        characterIndex++;
        setSearchPlaceholder(currentPhrase.substring(0, characterIndex));

        if (characterIndex >= currentPhrase.length) {
          deleting = true;
          timeout = setTimeout(animatePlaceholder, 1800);
          return;
        }

        timeout = setTimeout(animatePlaceholder, 75);
      } else {
        characterIndex--;
        setSearchPlaceholder(currentPhrase.substring(0, characterIndex));

        if (characterIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timeout = setTimeout(animatePlaceholder, 400);
          return;
        }

        timeout = setTimeout(animatePlaceholder, 35);
      }
    };

    animatePlaceholder();

    return () => clearTimeout(timeout);
  }, []);

  // SELLER SEARCH PLACEHOLDER TYPEWRITER
  useEffect(() => {
    const phrases = [
      'Search for a seller by name...',
      'Find a store or username...',
      'Discover sellers on Nexoleolite...',
    ];

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeout;

    const animateSellerPlaceholder = () => {
      const phrase = phrases[phraseIndex];

      if (!deleting) {
        characterIndex += 1;
        setSellerSearchPlaceholder(phrase.substring(0, characterIndex));
        if (characterIndex >= phrase.length) {
          deleting = true;
          timeout = setTimeout(animateSellerPlaceholder, 1500);
          return;
        }
        timeout = setTimeout(animateSellerPlaceholder, 70);
      } else {
        characterIndex -= 1;
        setSellerSearchPlaceholder(phrase.substring(0, characterIndex));
        if (characterIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timeout = setTimeout(animateSellerPlaceholder, 350);
          return;
        }
        timeout = setTimeout(animateSellerPlaceholder, 32);
      }
    };

    animateSellerPlaceholder();
    return () => clearTimeout(timeout);
  }, []);

  // COMPLETE THREE-LEVEL MARKETPLACE TAXONOMY
  // Keep these labels consistent with product upload and the Shop page.
  const categoryImages = {
    'Electronics': [
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Phones & Tablets': [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Computers & Accessories': [
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Fashion & Clothing': [
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Shoes & Footwear': [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Bags, Luggage & Accessories': [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Home, Furniture & Decor': [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Home Appliances': [
      'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Beauty & Personal Care': [
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Health & Wellness': [
      'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Baby, Kids & Maternity': [
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Toys, Games & Gaming': [
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Sports & Outdoors': [
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Food & Groceries': [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Agriculture & Farming': [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&h=650&q=85',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&h=650&q=85',
    ],
    'Automobiles & Vehicles': [
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Property & Real Estate': [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Industrial & Commercial Equipment': [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Building, Construction & Plumbing': [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Books, Education & Stationery': [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Arts, Crafts & Musical Instruments': [
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Pets & Animals': [
      'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Services': [
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Travel, Tourism & Hospitality': [
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Office & Business Supplies': [
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Security & Safety': [
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Renewable Energy & Solar': [
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Garden, Outdoor & Pet Supplies': [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=700&h=500&q=85',
    ],
    'Other Products': [
      'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=700&h=500&q=85',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&h=500&q=85',
    ],
  };

  // Shared three-level taxonomy: keep LandingPage aligned with product uploads.
  const PRODUCT_CATEGORIES = {
    'Electronics': {
      'Televisions': ['LED TVs', 'OLED TVs', 'QLED TVs', 'Smart TVs', 'Android TVs', 'Projectors', 'TV Accessories'],
      'Audio & Sound': ['Speakers', 'Home Theatres', 'Soundbars', 'Headphones', 'Earphones', 'Microphones', 'Amplifiers', 'Radios'],
      'Cameras & Photography': ['Digital Cameras', 'DSLR Cameras', 'Mirrorless Cameras', 'Action Cameras', 'Security Cameras', 'Camera Lenses', 'Camera Accessories'],
      'Video Equipment': ['Projectors', 'Video Recorders', 'Streaming Devices', 'Video Accessories'],
      'Accessories': ['Chargers', 'Power Banks', 'Cables', 'Adapters', 'Remote Controls', 'Batteries', 'Memory Cards'],
      'Smart Home': ['Smart Lights', 'Smart Plugs', 'Smart Speakers', 'Smart Sensors', 'Smart Doorbells', 'Home Automation'],
      'Gaming Electronics': ['Gaming Consoles', 'Gaming Controllers', 'VR Headsets', 'Gaming Accessories'],
      'Other Electronics': ['Other Electronic Devices', 'Electronic Parts', 'Other Accessories'],
    },
  
    'Phones & Tablets': {
      'Mobile Phones': ['Android Phones', 'iPhones', 'Basic Phones', 'Feature Phones', 'Refurbished Phones'],
      'Tablets': ['Android Tablets', 'iPads', 'Windows Tablets', 'Kids Tablets', 'Drawing Tablets'],
      'Phone Accessories': ['Phone Cases', 'Screen Protectors', 'Chargers', 'Power Banks', 'Phone Holders', 'Cables', 'Phone Batteries'],
      'Smart Watches': ['Apple Watches', 'Samsung Watches', 'Fitness Watches', 'Other Smart Watches'],
      'Phone Parts': ['Screens', 'Batteries', 'Charging Ports', 'Cameras', 'Phone Boards', 'Other Phone Parts'],
      'Other Mobile Devices': ['Mobile Hotspots', 'Feature Devices', 'Other Mobile Accessories'],
    },
  
    'Computers & Accessories': {
      'Laptops': ['Windows Laptops', 'MacBooks', 'Chromebooks', 'Gaming Laptops', 'Business Laptops', 'Laptop Parts'],
      'Desktop Computers': ['Desktop PCs', 'All-in-One Computers', 'Gaming Desktops', 'Workstations', 'Mini PCs'],
      'Computer Accessories': ['Keyboards', 'Mice', 'Monitors', 'Webcams', 'Laptop Bags', 'Laptop Stands', 'Cooling Pads'],
      'Computer Components': ['Processors', 'Motherboards', 'RAM', 'Graphics Cards', 'Hard Drives', 'SSDs', 'Power Supplies', 'Computer Cases'],
      'Networking': ['Routers', 'Modems', 'Switches', 'Network Cables', 'Wi-Fi Adapters', 'Range Extenders'],
      'Printers & Scanners': ['Inkjet Printers', 'Laser Printers', 'Photocopiers', 'Scanners', 'Printer Ink', 'Toners'],
      'Storage Devices': ['Flash Drives', 'External Hard Drives', 'Memory Cards', 'External SSDs'],
      'Software': ['Operating Systems', 'Business Software', 'Security Software', 'Productivity Software', 'Other Software'],
    },
  
    'Fashion & Clothing': {
      'Men Clothing': ['Shirts', 'T-Shirts', 'Trousers', 'Jeans', 'Shorts', 'Suits', 'Traditional Wear', 'Jackets', 'Underwear', 'Sportswear'],
      'Women Clothing': ['Dresses', 'Tops', 'Blouses', 'Skirts', 'Trousers', 'Jeans', 'Jumpsuits', 'Traditional Wear', 'Jackets', 'Lingerie'],
      'Unisex Clothing': ['T-Shirts', 'Hoodies', 'Sweatshirts', 'Jeans', 'Jackets', 'Tracksuits'],
      'Children Clothing': ['Baby Clothes', 'Boys Clothing', 'Girls Clothing', 'School Uniforms', 'Children Traditional Wear'],
      'Traditional & Cultural Wear': ['Ankara', 'Agbada', 'Kaftans', 'Senator Wear', 'Boubou', 'Native Blouses', 'Traditional Accessories'],
      'Wedding & Occasion Wear': ['Wedding Dresses', 'Bridesmaid Dresses', 'Evening Gowns', 'Party Wear', 'Ceremonial Wear'],
      'Fabric & Textiles': ['Ankara Fabrics', 'Lace Fabrics', 'Aso Oke', 'Cotton Fabrics', 'Silk Fabrics', 'Chiffon', 'Other Fabrics'],
    },
  
    'Shoes & Footwear': {
      'Men Shoes': ['Sneakers', 'Formal Shoes', 'Loafers', 'Sandals', 'Slippers', 'Boots', 'Sports Shoes'],
      'Women Shoes': ['Heels', 'Flats', 'Sneakers', 'Sandals', 'Slippers', 'Boots', 'Wedges'],
      'Children Shoes': ['Baby Shoes', 'School Shoes', 'Children Sneakers', 'Sandals', 'Slippers'],
      'Sports Footwear': ['Running Shoes', 'Football Boots', 'Basketball Shoes', 'Training Shoes', 'Hiking Boots'],
      'Shoe Accessories': ['Shoe Care', 'Insoles', 'Laces', 'Shoe Racks', 'Shoe Storage'],
    },
  
    'Bags, Luggage & Accessories': {
      'Bags': ['Handbags', 'Backpacks', 'School Bags', 'Laptop Bags', 'Travel Bags', 'Crossbody Bags', 'Tote Bags', 'Wallets'],
      'Luggage': ['Suitcases', 'Travel Boxes', 'Travel Backpacks', 'Luggage Sets'],
      'Fashion Accessories': ['Belts', 'Caps', 'Hats', 'Scarves', 'Sunglasses', 'Gloves', 'Ties'],
      'Jewellery': ['Necklaces', 'Bracelets', 'Rings', 'Earrings', 'Anklets', 'Watches', 'Jewellery Sets'],
      'Watches': ['Men Watches', 'Women Watches', 'Luxury Watches', 'Digital Watches', 'Smart Watches'],
    },
  
    'Home, Furniture & Decor': {
      'Living Room Furniture': ['Sofas', 'Chairs', 'Coffee Tables', 'TV Stands', 'Shelves', 'Side Tables'],
      'Bedroom Furniture': ['Beds', 'Wardrobes', 'Dressers', 'Bedside Tables', 'Mattresses', 'Bedroom Sets'],
      'Dining Furniture': ['Dining Tables', 'Dining Chairs', 'Dining Sets', 'Bar Stools'],
      'Office Furniture': ['Office Chairs', 'Office Desks', 'Filing Cabinets', 'Bookshelves', 'Reception Furniture'],
      'Kitchen Furniture': ['Kitchen Cabinets', 'Kitchen Shelves', 'Kitchen Tables', 'Pantry Storage'],
      'Home Decor': ['Wall Art', 'Mirrors', 'Rugs', 'Curtains', 'Cushions', 'Vases', 'Clocks', 'Decorative Items'],
      'Lighting': ['Ceiling Lights', 'Chandeliers', 'Table Lamps', 'Floor Lamps', 'Wall Lights', 'Outdoor Lighting'],
      'Home Storage': ['Storage Boxes', 'Shelves', 'Cabinets', 'Organizers', 'Laundry Baskets'],
      'Bathroom Accessories': ['Bathroom Cabinets', 'Shower Accessories', 'Bathroom Mirrors', 'Towel Racks', 'Bath Mats'],
    },
  
    'Home Appliances': {
      'Kitchen Appliances': ['Refrigerators', 'Freezers', 'Microwaves', 'Blenders', 'Mixers', 'Air Fryers', 'Toasters', 'Rice Cookers', 'Electric Kettles', 'Cookers'],
      'Laundry Appliances': ['Washing Machines', 'Dryers', 'Irons', 'Steamers'],
      'Cooling Appliances': ['Air Conditioners', 'Fans', 'Air Coolers', 'Air Purifiers'],
      'Cleaning Appliances': ['Vacuum Cleaners', 'Pressure Washers', 'Steam Cleaners', 'Floor Cleaners'],
      'Water Appliances': ['Water Dispensers', 'Water Purifiers', 'Water Heaters', 'Pumps'],
      'Home Appliance Accessories': ['Appliance Parts', 'Remote Controls', 'Replacement Filters', 'Other Accessories'],
    },
  
    'Beauty & Personal Care': {
      'Skincare': ['Face Creams', 'Moisturizers', 'Cleansers', 'Serums', 'Sunscreens', 'Face Masks', 'Body Lotions'],
      'Makeup': ['Foundation', 'Powder', 'Lipsticks', 'Lip Gloss', 'Eyeshadow', 'Mascara', 'Makeup Brushes'],
      'Hair Care': ['Shampoos', 'Conditioners', 'Hair Oils', 'Hair Creams', 'Wigs', 'Hair Extensions', 'Hair Accessories'],
      'Hair Styling Tools': ['Hair Dryers', 'Straighteners', 'Curling Irons', 'Clippers', 'Trimmers'],
      'Fragrances': ['Perfumes', 'Body Sprays', 'Deodorants', 'Essential Oils'],
      'Nail Care': ['Nail Polish', 'Artificial Nails', 'Nail Kits', 'Nail Tools'],
      'Bath & Body': ['Bath Soaps', 'Body Wash', 'Body Scrubs', 'Bath Sets', 'Personal Hygiene'],
      'Beauty Equipment': ['Facial Machines', 'Makeup Mirrors', 'Beauty Chairs', 'Salon Equipment'],
    },
  
    'Health & Wellness': {
      'Health Equipment': ['Blood Pressure Monitors', 'Thermometers', 'Glucometers', 'Nebulizers', 'Medical Scales'],
      'Mobility & Support': ['Wheelchairs', 'Walking Sticks', 'Crutches', 'Support Braces', 'Mobility Aids'],
      'First Aid': ['First Aid Kits', 'Bandages', 'Medical Dressings', 'Safety Supplies'],
      'Fitness & Wellness': ['Massage Equipment', 'Yoga Accessories', 'Wellness Devices', 'Recovery Equipment'],
      'Medical Supplies': ['Medical Consumables', 'Protective Equipment', 'Clinical Supplies', 'Other Medical Supplies'],
    },
  
    'Baby, Kids & Maternity': {
      'Baby Clothing': ['Baby Bodysuits', 'Baby Dresses', 'Baby Sets', 'Baby Sleepwear', 'Baby Shoes'],
      'Baby Feeding': ['Baby Bottles', 'Feeding Sets', 'Breast Pumps', 'Sterilizers', 'High Chairs'],
      'Baby Nursery': ['Baby Cots', 'Cribs', 'Bassinets', 'Baby Mattresses', 'Changing Tables'],
      'Baby Transport': ['Baby Strollers', 'Car Seats', 'Baby Carriers', 'Travel Systems'],
      'Baby Care': ['Diapers', 'Wipes', 'Baby Bath Products', 'Baby Monitors', 'Baby Grooming'],
      'Maternity': ['Maternity Dresses', 'Maternity Tops', 'Maternity Trousers', 'Nursing Wear', 'Maternity Accessories'],
      'Kids Accessories': ['School Bags', 'Kids Watches', 'Hair Accessories', 'Kids Sunglasses'],
    },
  
    'Toys, Games & Gaming': {
      'Toys': ['Educational Toys', 'Building Blocks', 'Dolls', 'Action Figures', 'Soft Toys', 'Remote Control Toys'],
      'Outdoor Toys': ['Bicycles', 'Scooters', 'Ride-on Toys', 'Outdoor Play Sets', 'Slides'],
      'Board Games': ['Board Games', 'Card Games', 'Puzzles', 'Family Games'],
      'Video Games': ['PlayStation Games', 'Xbox Games', 'Nintendo Games', 'PC Games'],
      'Gaming Consoles': ['PlayStation', 'Xbox', 'Nintendo Switch', 'Other Consoles'],
      'Gaming Accessories': ['Controllers', 'Gaming Headsets', 'Gaming Chairs', 'Gaming Keyboards', 'Gaming Mice'],
      'Musical & Learning Toys': ['Musical Toys', 'Science Kits', 'Learning Tablets', 'STEM Toys'],
    },
  
    'Sports & Outdoors': {
      'Fitness Equipment': ['Treadmills', 'Exercise Bikes', 'Dumbbells', 'Weight Plates', 'Resistance Bands', 'Gym Benches'],
      'Team Sports': ['Football Equipment', 'Basketball Equipment', 'Volleyball Equipment', 'Rugby Equipment'],
      'Outdoor Recreation': ['Camping Gear', 'Hiking Gear', 'Tents', 'Sleeping Bags', 'Outdoor Backpacks'],
      'Cycling': ['Bicycles', 'Mountain Bikes', 'Road Bikes', 'Bike Accessories', 'Helmets'],
      'Swimming': ['Swimming Goggles', 'Swimwear', 'Swimming Accessories', 'Training Equipment'],
      'Racket Sports': ['Tennis Equipment', 'Badminton Equipment', 'Table Tennis Equipment'],
      'Sportswear': ['Sports Jerseys', 'Tracksuits', 'Sports Shorts', 'Sports Bras', 'Sports Socks'],
      'Sports Accessories': ['Water Bottles', 'Sports Bags', 'Protective Gear', 'Fitness Trackers'],
    },
  
    'Food & Groceries': {
      'Food Staples': ['Rice', 'Beans', 'Garri', 'Yam', 'Flour', 'Semolina', 'Pasta', 'Noodles'],
      'Fresh Produce': ['Fruits', 'Vegetables', 'Tubers', 'Fresh Herbs'],
      'Meat & Poultry': ['Beef', 'Chicken', 'Turkey', 'Goat Meat', 'Pork'],
      'Fish & Seafood': ['Fresh Fish', 'Frozen Fish', 'Dried Fish', 'Seafood'],
      'Dairy & Eggs': ['Milk', 'Cheese', 'Yoghurt', 'Butter', 'Eggs'],
      'Drinks & Beverages': ['Water', 'Juices', 'Soft Drinks', 'Tea', 'Coffee', 'Malt Drinks'],
      'Snacks & Confectionery': ['Biscuits', 'Chocolates', 'Sweets', 'Chips', 'Nuts'],
      'Cooking Ingredients': ['Spices', 'Seasonings', 'Cooking Oil', 'Sauces', 'Condiments'],
      'Bakery': ['Bread', 'Cakes', 'Pastries', 'Doughnuts', 'Baking Supplies'],
      'Packaged & Canned Foods': ['Canned Foods', 'Packaged Meals', 'Breakfast Foods', 'Instant Foods'],
    },
  
    'Agriculture & Farming': {
      'Farm Produce': ['Grains', 'Tubers', 'Vegetables', 'Fruits', 'Cash Crops'],
      'Livestock': ['Poultry', 'Cattle', 'Goats', 'Sheep', 'Pigs', 'Fish'],
      'Farm Equipment': ['Tractors', 'Ploughs', 'Harvesters', 'Irrigation Equipment', 'Sprayers'],
      'Farm Tools': ['Cutlasses', 'Hoes', 'Shovels', 'Rakes', 'Pruning Tools'],
      'Seeds & Seedlings': ['Crop Seeds', 'Vegetable Seeds', 'Fruit Seedlings', 'Tree Seedlings'],
      'Animal Feed & Supplies': ['Poultry Feed', 'Fish Feed', 'Livestock Feed', 'Animal Housing'],
      'Fertilizers & Soil Care': ['Organic Fertilizers', 'Chemical Fertilizers', 'Soil Enhancers', 'Compost'],
      'Agricultural Processing': ['Grinding Machines', 'Threshers', 'Dryers', 'Processing Equipment'],
    },
  
    'Automobiles & Vehicles': {
      'Cars': ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Wagon', 'Pickup', 'Luxury Cars'],
      'Motorcycles': ['Motorbikes', 'Scooters', 'Tricycles', 'Electric Motorcycles'],
      'Commercial Vehicles': ['Buses', 'Trucks', 'Vans', 'Buses & Coasters'],
      'Vehicle Parts': ['Engine Parts', 'Body Parts', 'Suspension Parts', 'Brakes', 'Transmission Parts', 'Electrical Parts'],
      'Car Accessories': ['Car Mats', 'Seat Covers', 'Car Cameras', 'Car Chargers', 'Car Audio', 'Car Organizers'],
      'Tyres & Wheels': ['Car Tyres', 'Motorcycle Tyres', 'Rims', 'Alloy Wheels', 'Wheel Accessories'],
      'Vehicle Care': ['Car Cleaning', 'Polishes', 'Car Wash Equipment', 'Vehicle Maintenance Tools'],
      'Automotive Electronics': ['Car Stereos', 'GPS Devices', 'Dash Cameras', 'Parking Sensors', 'Car Alarms'],
      'Vehicle Rentals': ['Car Hire', 'Bus Hire', 'Truck Hire', 'Motorcycle Hire'],
    },
  
    'Property & Real Estate': {
      'Residential Properties': ['Houses for Sale', 'Houses for Rent', 'Apartments for Sale', 'Apartments for Rent', 'Duplexes', 'Bungalows'],
      'Commercial Properties': ['Office Spaces', 'Shops', 'Warehouses', 'Commercial Buildings', 'Hotels'],
      'Land & Plots': ['Residential Land', 'Commercial Land', 'Agricultural Land', 'Industrial Land'],
      'Short Let & Vacation': ['Short Let Apartments', 'Holiday Homes', 'Serviced Apartments', 'Guest Houses'],
      'Property Development': ['New Developments', 'Estate Projects', 'Building Projects'],
      'Property Services': ['Property Management', 'Real Estate Consultancy', 'Property Valuation', 'Property Inspection'],
    },
  
    'Industrial & Commercial Equipment': {
      'Industrial Machinery': ['Generators', 'Compressors', 'Welding Machines', 'CNC Machines', 'Production Machines'],
      'Construction Equipment': ['Excavators', 'Bulldozers', 'Cranes', 'Concrete Mixers', 'Scaffolding'],
      'Power & Electrical Equipment': ['Generators', 'Transformers', 'Inverters', 'Solar Equipment', 'Electrical Panels'],
      'Safety Equipment': ['Safety Boots', 'Hard Hats', 'Protective Clothing', 'Safety Goggles', 'Fire Extinguishers'],
      'Tools & Hardware': ['Power Tools', 'Hand Tools', 'Drills', 'Grinders', 'Wrenches', 'Tool Sets'],
      'Office & Commercial Equipment': ['POS Machines', 'Cash Registers', 'Barcode Scanners', 'Office Machines'],
      'Packaging Equipment': ['Packaging Machines', 'Sealing Machines', 'Label Printers', 'Packaging Materials'],
      'Restaurant & Catering Equipment': ['Commercial Ovens', 'Freezers', 'Industrial Mixers', 'Kitchen Equipment'],
    },
  
    'Building, Construction & Plumbing': {
      'Building Materials': ['Cement', 'Blocks', 'Bricks', 'Roofing Sheets', 'Tiles', 'Glass'],
      'Plumbing': ['Pipes', 'Fittings', 'Taps', 'Water Tanks', 'Water Pumps', 'Bathroom Fixtures'],
      'Electrical Materials': ['Cables', 'Sockets', 'Switches', 'Circuit Breakers', 'Lighting Materials'],
      'Doors & Windows': ['Security Doors', 'Wooden Doors', 'Aluminium Windows', 'Glass Doors', 'Window Accessories'],
      'Paints & Finishes': ['Wall Paints', 'Wood Paints', 'Primers', 'Varnishes', 'Wallpapers'],
      'Flooring & Tiles': ['Ceramic Tiles', 'Porcelain Tiles', 'Marble', 'Vinyl Flooring', 'Wood Flooring'],
      'Roofing & Ceiling': ['Roofing Sheets', 'Ceiling Boards', 'Roof Accessories', 'Insulation'],
    },
  
    'Books, Education & Stationery': {
      'Books': ['Fiction', 'Non-Fiction', 'Textbooks', 'Children Books', 'Religious Books', 'Business Books'],
      'School Supplies': ['Notebooks', 'Pens', 'Pencils', 'School Bags', 'Geometry Sets', 'Art Supplies'],
      'Office Stationery': ['Paper', 'Files', 'Folders', 'Staplers', 'Office Organizers'],
      'Educational Materials': ['Learning Charts', 'Teaching Aids', 'Educational Kits', 'Study Materials'],
      'Musical Education': ['Music Books', 'Music Learning Kits', 'Sheet Music'],
      'Professional & Exam Materials': ['Exam Preparation', 'Professional Study Guides', 'Past Questions'],
    },
  
    'Arts, Crafts & Musical Instruments': {
      'Musical Instruments': ['Keyboards', 'Pianos', 'Guitars', 'Drums', 'Violins', 'Wind Instruments'],
      'Studio & Music Equipment': ['Mixers', 'Audio Interfaces', 'Studio Monitors', 'Microphones', 'DJ Equipment'],
      'Art Supplies': ['Paints', 'Brushes', 'Canvases', 'Drawing Pencils', 'Easels'],
      'Handmade Crafts': ['Handmade Jewellery', 'Decorative Crafts', 'Wood Crafts', 'Textile Crafts'],
      'Photography & Art': ['Art Prints', 'Photographs', 'Paintings', 'Sculptures'],
      'Craft Materials': ['Beads', 'Threads', 'Yarns', 'Fabrics', 'Craft Tools'],
    },
  
    'Pets & Animals': {
      'Dogs': ['Puppies', 'Adult Dogs', 'Dog Food', 'Dog Accessories', 'Dog Grooming'],
      'Cats': ['Kittens', 'Adult Cats', 'Cat Food', 'Cat Accessories', 'Cat Litter'],
      'Birds': ['Parrots', 'Pet Birds', 'Bird Cages', 'Bird Food'],
      'Fish & Aquatics': ['Aquarium Fish', 'Fish Tanks', 'Aquarium Equipment', 'Fish Food'],
      'Other Pets': ['Rabbits', 'Hamsters', 'Turtles', 'Other Small Pets'],
      'Pet Accessories': ['Pet Beds', 'Pet Carriers', 'Leashes', 'Collars', 'Feeding Bowls'],
      'Pet Services': ['Pet Grooming', 'Pet Boarding', 'Pet Training', 'Veterinary Services'],
    },
  
    'Services': {
      'Home Services': ['Cleaning', 'Plumbing', 'Electrical Repairs', 'Painting', 'Carpentry', 'Gardening'],
      'Professional Services': ['Legal Services', 'Accounting', 'Consulting', 'Business Registration', 'Tax Services'],
      'Technology Services': ['Web Development', 'Software Development', 'IT Support', 'Cybersecurity', 'Data Services'],
      'Design & Creative Services': ['Graphic Design', 'UI/UX Design', 'Photography', 'Video Editing', 'Animation'],
      'Marketing & Advertising': ['Digital Marketing', 'Social Media Management', 'SEO', 'Advertising', 'Branding'],
      'Education & Training': ['Tutoring', 'Online Courses', 'Vocational Training', 'Corporate Training'],
      'Transport & Logistics': ['Moving Services', 'Delivery', 'Haulage', 'Courier Services'],
      'Events & Entertainment': ['Event Planning', 'Catering', 'DJ Services', 'MC Services', 'Live Entertainment'],
      'Beauty Services': ['Hair Styling', 'Barbing', 'Makeup', 'Nail Services', 'Spa Services'],
      'Automotive Services': ['Car Repairs', 'Car Wash', 'Auto Electrical', 'Vehicle Inspection'],
      'Other Services': ['General Services', 'Repairs', 'Maintenance', 'Other Professional Services'],
    },
  
    'Travel, Tourism & Hospitality': {
      'Travel Services': ['Flight Booking', 'Travel Packages', 'Visa Assistance', 'Travel Consultancy'],
      'Accommodation': ['Hotels', 'Guest Houses', 'Resorts', 'Lodges'],
      'Tours & Experiences': ['City Tours', 'Adventure Tours', 'Cultural Tours', 'Excursions'],
      'Hospitality Equipment': ['Hotel Furniture', 'Restaurant Equipment', 'Hotel Supplies'],
    },
  
    'Office & Business Supplies': {
      'Office Furniture': ['Office Chairs', 'Office Desks', 'Cabinets', 'Conference Tables'],
      'Office Machines': ['Printers', 'Scanners', 'Photocopiers', 'Shredders'],
      'Business Equipment': ['POS Systems', 'Cash Registers', 'Barcode Scanners', 'Queue Systems'],
      'Office Supplies': ['Paper', 'Files', 'Writing Materials', 'Desk Accessories'],
      'Packaging & Shipping': ['Cartons', 'Envelopes', 'Packaging Tape', 'Shipping Bags'],
    },
  
    'Security & Safety': {
      'Security Systems': ['CCTV Cameras', 'Alarm Systems', 'Access Control', 'Intercom Systems'],
      'Security Accessories': ['Locks', 'Safes', 'Door Locks', 'Security Sensors'],
      'Fire Safety': ['Fire Extinguishers', 'Smoke Detectors', 'Fire Alarms', 'Fire Blankets'],
      'Personal Safety': ['Safety Helmets', 'Protective Clothing', 'Safety Boots', 'Safety Gloves'],
    },
  
    'Renewable Energy & Solar': {
      'Solar Panels': ['Monocrystalline Panels', 'Polycrystalline Panels', 'Flexible Solar Panels'],
      'Solar Inverters': ['Hybrid Inverters', 'Off-grid Inverters', 'Grid-tied Inverters'],
      'Batteries & Storage': ['Lithium Batteries', 'Gel Batteries', 'Tubular Batteries', 'Battery Accessories'],
      'Solar Accessories': ['Charge Controllers', 'Solar Cables', 'Mounting Structures', 'Solar Lights'],
      'Power Backup': ['UPS Systems', 'Inverter Systems', 'Portable Power Stations'],
    },
  
    'Garden, Outdoor & Pet Supplies': {
      'Garden Equipment': ['Lawn Mowers', 'Trimmers', 'Hoses', 'Sprinklers', 'Garden Tools'],
      'Plants & Gardening': ['Indoor Plants', 'Outdoor Plants', 'Seeds', 'Pots', 'Planters'],
      'Outdoor Furniture': ['Garden Chairs', 'Patio Sets', 'Outdoor Tables', 'Hammocks'],
      'Outdoor Living': ['Barbecue Equipment', 'Outdoor Tents', 'Umbrellas', 'Outdoor Decor'],
    },
  
    'Other Products': {
      'Collectibles': ['Antiques', 'Coins', 'Stamps', 'Memorabilia', 'Collectible Figures'],
      'Gifts & Occasions': ['Gift Sets', 'Party Supplies', 'Greeting Cards', 'Gift Wrapping'],
      'Religious Items': ['Religious Books', 'Decorative Items', 'Accessories', 'Other Religious Items'],
      'Miscellaneous': ['General Items', 'Uncategorized Products', 'Other Products'],
    },
  };

  const categoryTaxonomy = Object.entries(PRODUCT_CATEGORIES).map(([name, categories]) => ({
    name,
    categories: Object.entries(categories).map(([categoryName, subcategories]) => ({
      name: categoryName,
      subcategories,
    })),
    images: categoryImages[name] || categoryImages['Other Products'],
    alt: name,
  }));

  const [categoryImageIndices, setCategoryImageIndices] = useState(() =>
    categoryTaxonomy.map(() => 0)
  );

  // CATEGORY IMAGE ROTATION
  useEffect(() => {
    const interval = setInterval(() => {
      setCategoryImageIndices((previous) =>
        previous.map((index, i) => (index + 1) % categoryTaxonomy[i].images.length)
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const openMainCategory = (category) => {
    setActiveMainCategory(category);
    setActiveCategory(null);
    setCategoryLevel('category');
  };

  const openCategory = (category) => {
    setActiveCategory(category);
    setCategoryLevel('subcategory');
  };

  const goBackCategoryLevel = () => {
    if (categoryLevel === 'subcategory') {
      setActiveCategory(null);
      setCategoryLevel('category');
    } else {
      setActiveMainCategory(null);
      setCategoryLevel('main');
    }
  };

  const browseCategory = (mainCategory, category = '', subcategory = '') => {
    const params = new URLSearchParams();
    params.set('main_category', mainCategory);
    if (category) params.set('category', category);
    if (subcategory) params.set('subcategory', subcategory);
    navigate(`/shop?${params.toString()}`);
  };

  // FEATURES
  const features = [
    {
      icon: <Truck className="h-6 w-6" />,
      title: 'Fast Delivery',
      desc: 'Convenient delivery options for your orders',
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Secure Shopping',
      desc: 'Shop with confidence on our marketplace',
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Easy Shopping',
      desc: 'Find products that match your needs',
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: 'Buyer and Seller Connection',
      desc: 'Connect with sellers about their products',
    },
  ];

  // DEMO FALLBACK PRODUCTS
  const mockProducts = [
    {
      id: 'demo-1',
      title: 'iPhone 14 Pro Max',
      price: 1200000,
      category: 'Electronics',
      images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop'],
      views: 1520,
      seller_name: 'Apple Store NG',
      likes_count: 45,
    },
    {
      id: 'demo-2',
      title: 'Nike Air Max 270',
      price: 85000,
      category: 'Fashion',
      images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'],
      views: 3200,
      seller_name: 'Nike Official',
      likes_count: 89,
    },
    {
      id: 'demo-3',
      title: 'Samsung Galaxy S23 Ultra',
      price: 950000,
      category: 'Electronics',
      images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop'],
      views: 980,
      seller_name: 'Samsung NG',
      likes_count: 34,
    },
    {
      id: 'demo-4',
      title: 'Sony WH-1000XM5',
      price: 350000,
      category: 'Electronics',
      images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop'],
      views: 2100,
      seller_name: 'Sony Store',
      likes_count: 67,
    },
    {
      id: 'demo-5',
      title: 'Gucci Handbag',
      price: 450000,
      category: 'Fashion',
      images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop'],
      views: 560,
      seller_name: 'Luxury Hub',
      likes_count: 23,
    },
    {
      id: 'demo-6',
      title: 'Dyson V15 Vacuum',
      price: 650000,
      category: 'Home & Garden',
      images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop'],
      views: 430,
      seller_name: 'Dyson NG',
      likes_count: 12,
    },
    {
      id: 'demo-7',
      title: 'MacBook Pro M3',
      price: 2500000,
      category: 'Electronics',
      images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop'],
      views: 890,
      seller_name: 'Apple Store NG',
      likes_count: 56,
    },
    {
      id: 'demo-8',
      title: 'Adidas Ultraboost',
      price: 75000,
      category: 'Fashion',
      images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop'],
      views: 1670,
      seller_name: 'Adidas NG',
      likes_count: 78,
    },
  ];

  // NORMALIZE API RESPONSE SHAPES
  const normalizeProducts = (response) => {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.products)) return response.products;
    if (Array.isArray(response?.data)) return response.data;
    if (Array.isArray(response?.data?.products)) return response.data.products;
    return [];
  };

  const normalizeUsers = (response) => {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.users)) return response.users;
    if (Array.isArray(response?.data)) return response.data;
    if (Array.isArray(response?.data?.users)) return response.data.users;
    return [];
  };

  // LOAD PUBLIC PREMIUM SELLERS
  useEffect(() => {
    let cancelled = false;

    const loadPremiumSellers = async () => {
      setPremiumSellersLoading(true);

      try {
        const response = await premiumService.getPublicSellers();

        const sellers = Array.isArray(response)
          ? response
          : Array.isArray(response?.sellers)
            ? response.sellers
            : Array.isArray(response?.data?.sellers)
              ? response.data.sellers
              : [];

        if (!cancelled) {
          const sortedSellers = [...sellers].sort(
            (a, b) =>
              Number(b.product_count ?? b.products_count ?? b.total_products ?? 0) -
              Number(a.product_count ?? a.products_count ?? a.total_products ?? 0)
          );

          setPremiumSellers(sortedSellers);
          setPremiumActiveIndex(0);
          premiumActiveIndexRef.current = 0;

          // Load up to five of each seller's newest products for the
          // small product showroom at the top of their premium card.
          const productResults = await Promise.allSettled(
            sortedSellers.map(async (seller) => {
              const sellerId =
                seller?.id || seller?.user_id || seller?._id;

              if (!sellerId) return { sellerId: null, products: [] };

              const productsResponse = await usersService.getUserProducts(
                sellerId,
                { limit: 5, sort: 'newest' }
              );

              const sellerProducts = Array.isArray(productsResponse)
                ? productsResponse
                : Array.isArray(productsResponse?.products)
                  ? productsResponse.products
                  : Array.isArray(productsResponse?.data)
                    ? productsResponse.data
                    : Array.isArray(productsResponse?.data?.products)
                      ? productsResponse.data.products
                      : [];

              return {
                sellerId: String(sellerId),
                products: sellerProducts.slice(0, 5),
              };
            })
          );

          if (!cancelled) {
            const productsBySeller = {};
            productResults.forEach((result) => {
              if (result.status === 'fulfilled' && result.value.sellerId) {
                productsBySeller[result.value.sellerId] = result.value.products;
              }
            });
            setPremiumSellerProducts(productsBySeller);
          }
        }
      } catch (error) {
        console.error('Unable to load premium sellers:', error);

        if (!cancelled) {
          setPremiumSellers([]);
        }
      } finally {
        if (!cancelled) {
          setPremiumSellersLoading(false);
        }
      }
    };

    loadPremiumSellers();

    return () => {
      cancelled = true;
    };
  }, []);

  // PREMIUM SELLER CAROUSEL CONTROLS
  const goToPremiumSeller = (requestedIndex) => {
    const container = premiumCarouselRef.current;

    if (!container || premiumSellers.length === 0) return;

    const nextIndex =
      (requestedIndex + premiumSellers.length) % premiumSellers.length;

    premiumActiveIndexRef.current = nextIndex;
    setPremiumActiveIndex(nextIndex);

    container.scrollTo({
      left: nextIndex * container.clientWidth,
      behavior: 'smooth',
    });
  };

  const nextPremiumSeller = () => {
    goToPremiumSeller(premiumActiveIndexRef.current + 1);
  };

  const previousPremiumSeller = () => {
    goToPremiumSeller(premiumActiveIndexRef.current - 1);
  };

  const handlePremiumCarouselScroll = () => {
    const container = premiumCarouselRef.current;

    if (!container || container.clientWidth === 0) return;

    const nextIndex = Math.round(
      container.scrollLeft / container.clientWidth
    );

    const safeIndex = Math.min(
      Math.max(nextIndex, 0),
      premiumSellers.length - 1
    );

    premiumActiveIndexRef.current = safeIndex;
    setPremiumActiveIndex((previous) =>
      previous === safeIndex ? previous : safeIndex
    );
  };

  // AUTOMATIC PREMIUM SELLER SLIDESHOW
  useEffect(() => {
    if (premiumSellers.length <= 1 || premiumCarouselPaused) return undefined;

    const interval = setInterval(() => {
      const nextIndex =
        (premiumActiveIndexRef.current + 1) % premiumSellers.length;

      goToPremiumSeller(nextIndex);
    }, 4500);

    return () => clearInterval(interval);
  }, [premiumSellers.length, premiumCarouselPaused]);

  // KEEP CAROUSEL POSITION CORRECT WHEN THE WINDOW RESIZES
  useEffect(() => {
    const handleResize = () => {
      const container = premiumCarouselRef.current;

      if (!container) return;

      container.scrollTo({
        left: premiumActiveIndexRef.current * container.clientWidth,
        behavior: 'auto',
      });
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // LOAD HOMEPAGE PRODUCTS
  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      setLoading(true);

      const [
        featuredRes,
        promotedRes,
        trendingRes,
        newArrivalsRes,
        discountRes,
      ] = await Promise.allSettled([
        productsService.getFeaturedProducts(),
        productsService.getPromotedProducts(8),
        productsService.getTrendingProducts(),
        productsService.getProducts({ sort: 'newest', limit: 8 }),
        productsService.getProducts({ sort: 'newest', limit: 100 }),
      ]);

      if (cancelled) return;

      const featured = featuredRes.status === 'fulfilled'
        ? normalizeProducts(featuredRes.value) : [];

      const promoted = promotedRes.status === 'fulfilled'
        ? normalizeProducts(promotedRes.value) : [];

      const trending = trendingRes.status === 'fulfilled'
        ? normalizeProducts(trendingRes.value) : [];

      const newest = newArrivalsRes.status === 'fulfilled'
        ? normalizeProducts(newArrivalsRes.value) : [];

      const discountCandidates = discountRes.status === 'fulfilled'
        ? normalizeProducts(discountRes.value) : [];

      const activeDiscounts = discountCandidates
        .filter((product) => {
          const regularPrice = Number(product?.regular_price ?? product?.price);
          const salePrice = Number(
            product?.effective_price ?? product?.discounted_price
          );

          return (
            product?.is_promotion_active === true &&
            Number(product?.discount_percent) > 0 &&
            Number.isFinite(regularPrice) &&
            Number.isFinite(salePrice) &&
            regularPrice > salePrice &&
            salePrice > 0
          );
        })
        .filter((product, index, products) =>
          products.findIndex((item) => item.id === product.id) === index
        );

      // Build a genuinely mixed Trending Now shelf. The trending endpoint can
      // sometimes return several products from the same narrow product type
      // (for example, shoes only), so supplement it with the wider newest
      // marketplace catalogue and choose different product types first.
      const trendingPool = [
        ...trending,
        ...discountCandidates,
        ...newest,
      ].filter((product, index, products) =>
        product?.id && products.findIndex((item) => item?.id === product.id) === index
      );

      const getTrendingGroup = (product) => {
        const details = [
          product?.title,
          product?.name,
          product?.category,
          product?.main_category,
          product?.subcategory,
        ].filter(Boolean).join(' ').toLowerCase();

        if (/shoe|sneaker|sandal|slipper|boot|heel|footwear/.test(details)) return 'footwear';
        if (/phone|iphone|smartphone|samsung galaxy/.test(details)) return 'phones';
        if (/laptop|computer|tablet|monitor|keyboard|printer|camera|headphone|earphone|speaker|electronics/.test(details)) return 'electronics';
        if (/bag|handbag|backpack|purse|wallet|luggage/.test(details)) return 'bags';
        if (/dress|shirt|trouser|jeans|jacket|cloth|fashion|wear|gown|skirt/.test(details)) return 'clothing';
        if (/watch|jewell?ery|necklace|bracelet|ring|sunglasses|accessor/.test(details)) return 'accessories';
        if (/beauty|make.?up|cosmetic|skin.?care|hair|perfume/.test(details)) return 'beauty';
        if (/sofa|chair|table|bed|furniture|kitchen|home|garden|decor|appliance/.test(details)) return 'home';
        if (/car|vehicle|motorcycle|bike|auto|tyre|tire/.test(details)) return 'automotive';
        if (/food|drink|grocery|snack/.test(details)) return 'food';

        return String(
          product?.subcategory || product?.category || product?.main_category || 'other'
        ).trim().toLowerCase();
      };

      const mixedTrending = [];
      const usedTrendingGroups = new Set();

      trendingPool.forEach((product) => {
        const group = getTrendingGroup(product);
        if (mixedTrending.length < 8 && !usedTrendingGroups.has(group)) {
          mixedTrending.push(product);
          usedTrendingGroups.add(group);
        }
      });

      // If fewer than eight distinct product types are available, fill the
      // remaining spaces with the next most relevant unique marketplace items.
      trendingPool.forEach((product) => {
        if (mixedTrending.length < 8 && !mixedTrending.some((item) => item.id === product.id)) {
          mixedTrending.push(product);
        }
      });

      setFeaturedProducts(featured.length ? featured : mockProducts);
      setPromotedProducts(promoted);
      setDiscountProducts(activeDiscounts);
      setTrendingProducts(mixedTrending.length ? mixedTrending : [...mockProducts].reverse());
      setNewArrivals(newest.length ? newest : mockProducts);
      setLoading(false);
    };

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  // SELLER SEARCH — REAL REGISTERED USERS
  useEffect(() => {
    const query = sellerSearchQuery.trim();

    if (query.length < 2) {
      setSellerSearchResults([]);
      setSellerSearchError('');
      setSellerSearchLoading(false);
      return;
    }

    let cancelled = false;

    const timer = setTimeout(async () => {
      setSellerSearchLoading(true);
      setSellerSearchError('');

      try {
        const response = await usersService.searchUsers(query);
        const users = normalizeUsers(response);

        if (!cancelled) {
          setSellerSearchResults(users);
        }
      } catch (error) {
        if (!cancelled) {
          setSellerSearchResults([]);
          setSellerSearchError(
            'Unable to search users right now. Please try again.'
          );
        }
      } finally {
        if (!cancelled) {
          setSellerSearchLoading(false);
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [sellerSearchQuery]);

  // SEARCH PRODUCTS
  const handleSearch = () => {
    const params = new URLSearchParams();

    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    if (selectedMainCategory) params.set('main_category', selectedMainCategory);
    if (selectedCategory) params.set('category', selectedCategory);
    if (selectedSubcategory) params.set('subcategory', selectedSubcategory);

    const query = params.toString();
    navigate(query ? `/shop?${query}` : '/shop');
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') handleSearch();
  };

  // BECOME A SELLER
  const handleSellerClick = () => {
    if (isAuthenticated || user) {
      navigate('/dashboard/listings');
    } else {
      navigate('/signup');
    }
  };

  // SELLER HELPERS
  const getSellerName = (seller) => {
    const firstName = seller?.first_name?.trim() || '';
    const lastName = seller?.last_name?.trim() || '';
    const fullName = `${firstName} ${lastName}`.trim();

    return (
      seller?.full_name ||
      fullName ||
      seller?.name ||
      seller?.username ||
      seller?.email ||
      'Nexoleolite User'
    );
  };

  const getSellerAvatar = (seller) => (
    seller?.avatar ||
    seller?.avatar_url ||
    seller?.profile_picture ||
    seller?.profile_image ||
    ''
  );

  const getSellerUsername = (seller) => (
    seller?.username || seller?.full_name || seller?.name || 'Seller'
  );

  const getSellerId = (seller) => (
    seller?.id || seller?.user_id || seller?._id
  );

  const getSellerProductCount = (seller) => (
    Number(
      seller?.product_count ??
      seller?.products_count ??
      seller?.total_products ??
      0
    )
  );

  const getSellerProductImage = (product) => {
    const images = product?.images || product?.image_urls || [];
    const firstImage = Array.isArray(images) ? images[0] : images;
    return (
      (typeof firstImage === 'string' ? firstImage : firstImage?.url) ||
      product?.image_url ||
      product?.thumbnail_url ||
      product?.image ||
      ''
    );
  };

  const sellerSearchShowcaseProducts = premiumSellers
    .slice(0, 10)
    .flatMap((seller, sellerIndex) => {
      const sellerId = getSellerId(seller);
      const sellerProducts = premiumSellerProducts[String(sellerId)] || [];

      return sellerProducts.slice(0, 5).map((product, productIndex) => ({
        product,
        image: getSellerProductImage(product),
        sellerIndex,
        productIndex,
      }));
    })
    .filter((item) => item.image);

  // Use one real product from each of the first 10 premium sellers as the
  // hero slideshow. This keeps the hero showcasing actual marketplace stock.
  const heroPremiumProductSlides = premiumSellers
    .slice(0, 10)
    .map((seller, sellerIndex) => {
      const sellerId = getSellerId(seller);
      const products = premiumSellerProducts[String(sellerId)] || [];
      const product = products.find((item) => getSellerProductImage(item));
      const image = product ? getSellerProductImage(product) : '';
      return image ? { image, seller, sellerIndex, product } : null;
    })
    .filter(Boolean);

  const fallbackHeroBackgroundImages = [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1920&h=1080&fit=crop',
  ];

  const heroBackgroundImages = heroPremiumProductSlides.length
    ? heroPremiumProductSlides.map((slide) => slide.image)
    : fallbackHeroBackgroundImages;

  useEffect(() => {
    setHeroImageIndex(0);
    if (heroBackgroundImages.length <= 1) return undefined;

    const heroInterval = setInterval(() => {
      setHeroImageIndex((previous) => (previous + 1) % heroBackgroundImages.length);
    }, 6000);

    return () => clearInterval(heroInterval);
  }, [heroBackgroundImages.length]);

  const openSellerProfile = (seller) => {
    const id = getSellerId(seller);
    if (id) navigate(`/profile/${id}`);
  };

  const handleSellerSearch = (event) => {
    event.preventDefault();
    const query = sellerSearchQuery.trim();

    if (query.length >= 2) {
      document.getElementById('seller-search-results')?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  };

  const goToPremium = () => {
    if (isAuthenticated || user) {
      navigate('/dashboard/premium');
    } else {
      navigate('/signup');
    }
  };

  if (loading) {
    return (
      <div className="nexo-loading-screen relative min-h-screen flex items-center justify-center px-5 overflow-hidden">
        <style>{`
          @keyframes nexoTruckDrive {
            0% { transform: translateX(-65vw) translateY(5px) scale(.88); opacity: 0; }
            12% { opacity: 1; }
            35% { transform: translateX(-12vw) translateY(-2px) scale(1); }
            65% { transform: translateX(12vw) translateY(1px) scale(1); }
            88% { opacity: 1; }
            100% { transform: translateX(65vw) translateY(-3px) scale(.92); opacity: 0; }
          }
          @keyframes nexoRoadMove {
            from { background-position-x: 0; }
            to { background-position-x: -240px; }
          }
          @keyframes nexoLoaderGlow {
            0%, 100% { opacity: .45; transform: scaleX(.78); }
            50% { opacity: 1; transform: scaleX(1); }
          }
          @keyframes nexoLoaderPulse {
            0%, 100% { opacity: .45; }
            50% { opacity: 1; }
          }
          @keyframes nexoImageSlide {
            0%, 20% { opacity: 1; transform: scale(1.04) translateX(0); }
            25%, 95% { opacity: 0; transform: scale(1.12) translateX(-2%); }
            100% { opacity: 1; transform: scale(1.04) translateX(0); }
          }
          @keyframes nexoImageSlideTwo {
            0%, 20% { opacity: 0; transform: scale(1.12) translateX(2%); }
            25%, 45% { opacity: 1; transform: scale(1.04) translateX(0); }
            50%, 100% { opacity: 0; transform: scale(1.12) translateX(-2%); }
          }
          @keyframes nexoImageSlideThree {
            0%, 45% { opacity: 0; transform: scale(1.12) translateX(2%); }
            50%, 70% { opacity: 1; transform: scale(1.04) translateX(0); }
            75%, 100% { opacity: 0; transform: scale(1.12) translateX(-2%); }
          }
          @keyframes nexoImageSlideFour {
            0%, 70% { opacity: 0; transform: scale(1.12) translateX(2%); }
            75%, 95% { opacity: 1; transform: scale(1.04) translateX(0); }
            100% { opacity: 0; transform: scale(1.12) translateX(-2%); }
          }
          @keyframes nexoLoadingEntrance {
            from { opacity: 0; transform: translateY(18px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .nexo-loading-screen { background: #171717; color: #fff; isolation: isolate; }
          .nexo-loading-slide {
            position: absolute; inset: -2%; z-index: 0; background-size: cover; background-position: center;
            opacity: 0; will-change: opacity, transform; animation-duration: 24s; animation-timing-function: ease-in-out; animation-iteration-count: infinite;
          }
          .nexo-loading-slide-one { background-image: url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=2000&auto=format&fit=crop'); animation-name: nexoImageSlide; }
          .nexo-loading-slide-two { background-image: url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=2000&auto=format&fit=crop'); animation-name: nexoImageSlideTwo; }
          .nexo-loading-slide-three { background-image: url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=2000&auto=format&fit=crop'); animation-name: nexoImageSlideThree; }
          .nexo-loading-slide-four { background-image: url('https://images.unsplash.com/photo-1556761175-b413da4baf72?w=2000&auto=format&fit=crop'); animation-name: nexoImageSlideFour; }
          .nexo-loading-screen::before {
            content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none;
            background: linear-gradient(105deg, rgba(0,0,0,.78), rgba(0,0,0,.48) 52%, rgba(0,0,0,.72));
          }
          .nexo-loading-screen::after {
            content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none;
            background: radial-gradient(ellipse at 50% 55%, rgba(249,115,22,.12), transparent 55%);
          }
          .nexo-loading-content { position: relative; z-index: 2; animation: nexoLoadingEntrance .7s ease-out both; }
          .nexo-loading-truck { animation: nexoTruckDrive 5.2s ease-in-out infinite; }
          .nexo-loading-road {
            background-image: repeating-linear-gradient(90deg, transparent 0 70px, rgba(255,255,255,.75) 70px 125px, transparent 125px 240px);
            background-size: 240px 100%;
            animation: nexoRoadMove .7s linear infinite;
          }
          .nexo-loading-progress::after {
            content: ''; display: block; width: 42%; height: 100%; border-radius: 9999px;
            background: linear-gradient(90deg, #f97316, #ffd08a, #f97316);
            box-shadow: 0 0 18px rgba(249,115,22,.75); animation: nexoLoaderGlow 1.8s ease-in-out infinite;
          }
          .nexo-loading-dots { animation: nexoLoaderPulse 1.2s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) {
            .nexo-loading-truck, .nexo-loading-road, .nexo-loading-progress::after, .nexo-loading-dots, .nexo-loading-content { animation: none !important; }
            .nexo-loading-slide { animation: none !important; opacity: 0; }
            .nexo-loading-slide-one { opacity: 1; }
          }
        `}</style>

        <div className="nexo-loading-slide nexo-loading-slide-one" aria-hidden="true" />
        <div className="nexo-loading-slide nexo-loading-slide-two" aria-hidden="true" />
        <div className="nexo-loading-slide nexo-loading-slide-three" aria-hidden="true" />
        <div className="nexo-loading-slide nexo-loading-slide-four" aria-hidden="true" />

        <div className="nexo-loading-content w-full max-w-2xl text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="rounded-2xl bg-orange-500/15 border border-orange-400/30 p-3 shadow-[0_0_35px_rgba(249,115,22,.12)]">
              <ShoppingBag className="h-8 w-8 text-orange-400" />
            </div>
            <div className="text-left">
              <div className="text-2xl sm:text-3xl font-black tracking-tight">NEXO<span className="text-orange-400">LEOLITE</span></div>
              <div className="text-xs sm:text-sm text-white/80 tracking-widest uppercase">Shop smart. Sell better.</div>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight mb-3 drop-shadow-lg">Great finds are just moments away</h1>
          <p className="text-sm sm:text-base text-white/85 mb-8">Bringing buyers, sellers, and great deals together.</p>

          <div className="relative h-32 sm:h-36 mx-auto max-w-xl mb-3 overflow-hidden rounded-2xl border border-blue-100/10 bg-black/20 backdrop-blur-sm">
            <div className="absolute bottom-7 left-0 right-0 h-2 rounded-full bg-white/10" />
            <div className="absolute bottom-7 left-0 right-0 h-2 nexo-loading-road" />
            <div className="nexo-loading-truck absolute bottom-8 left-1/2 -translate-x-1/2 text-orange-400 drop-shadow-[0_0_24px_rgba(249,115,22,.75)]">
              <Truck className="h-16 w-24 sm:h-20 sm:w-28" strokeWidth={1.7} />
            </div>
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-2 text-orange-200 text-xs sm:text-sm whitespace-nowrap">
              <ShoppingBag className="h-4 w-4" /> <span>Delivering a better shopping experience</span>
            </div>
          </div>

          <div className="nexo-loading-progress h-2.5 rounded-full bg-white/10 overflow-hidden border border-white/15 mt-6 max-w-md mx-auto" role="progressbar" aria-label="Loading marketplace">
            <div className="h-full w-full" />
          </div>
          <div className="mt-4 text-sm sm:text-base text-white">Preparing your marketplace<span className="nexo-loading-dots">...</span></div>
          <div className="mt-2 text-xs sm:text-sm text-white/65">Hang tight — your next great find is coming.</div>
        </div>
      </div>
    );
  }

  // Reuse a real promoted marketplace listing photo as this section's background.
  const promotedBackgroundImages = promotedProducts
    .map((product) => getSellerProductImage(product))
    .filter(Boolean);
  const promotedBackgroundImage = promotedBackgroundImages.length
    ? promotedBackgroundImages[promotedBackgroundIndex % promotedBackgroundImages.length]
    : '';

  const handlePromotedPointerDown = (event) => {
    if (!promotedWheelRef.current) return;
    const wheel = promotedWheelRef.current;
    const animation = wheel.getAnimations().find((item) => item.playState !== 'finished');
    if (!animation) return;

    // Freeze the wheel at its current position so dragging continues from
    // the exact product currently facing the visitor.
    animation.pause();
    const timing = animation.effect?.getTiming?.() || {};
    promotedDragRef.current = {
      active: true,
      startX: event.clientX,
      startTime: Number(animation.currentTime) || 0,
      duration: Number(timing.duration) || 34000,
      animation,
    };
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch (_) {}
  };

  const handlePromotedPointerMove = (event) => {
    const drag = promotedDragRef.current;
    if (!drag.active || !drag.animation) return;

    // A horizontal hand/finger movement directly turns the 3D product wheel.
    // The animation timeline is adjusted instead of applying a temporary CSS
    // transform, so the selected position is retained after release.
    const delta = event.clientX - drag.startX;
    const millisecondsPerDegree = drag.duration / 360;
    drag.animation.currentTime = drag.startTime - (delta * 0.55 * millisecondsPerDegree);
  };

  const handlePromotedPointerEnd = () => {
    const drag = promotedDragRef.current;
    if (!drag.active) return;
    drag.active = false;
    // Resume automatic rotation from the manually selected position.
    if (drag.animation) drag.animation.play();
    drag.animation = null;
  };

  // Rotate through real marketplace product photos behind the Trending Now section.
  const trendingBackgroundImages = trendingProducts
    .map((product) => getSellerProductImage(product))
    .filter(Boolean)
    .filter((image, index, images) => images.indexOf(image) === index);
  const trendingBackgroundImage = trendingBackgroundImages.length
    ? trendingBackgroundImages[trendingBackgroundIndex % trendingBackgroundImages.length]
    : '';

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <style>{`
          @keyframes nexoleoliteTickerLeft {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          @keyframes nexoleoliteTickerRight {
            from { transform: translateX(-50%); }
            to { transform: translateX(0); }
          }
          .nexoleolite-ticker-track {
            display: flex;
            width: max-content;
            will-change: transform;
          }
          .nexoleolite-ticker-left { animation: nexoleoliteTickerLeft 32s linear infinite; }
          .nexoleolite-ticker-right { animation: nexoleoliteTickerRight 38s linear infinite; }
          .nexoleolite-ticker-track:hover { animation-play-state: paused; }
          @media (prefers-reduced-motion: reduce) {
            .nexoleolite-ticker-track { animation: none !important; }
          }

          /* PREMIUM SELLER PRODUCT SHOWROOM */
          @keyframes premiumProductShowroomSlide {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .premium-product-showroom-track {
            display: flex;
            width: max-content;
            height: 100%;
            animation: premiumProductShowroomSlide 24s linear infinite;
            will-change: transform;
          }
          .premium-product-showroom:hover .premium-product-showroom-track {
            animation-play-state: paused;
          }
          .premium-product-showroom-item {
            width: 150px;
            min-width: 150px;
            height: 100%;
            overflow: hidden;
            border-right: 1px solid rgba(255,255,255,.16);
          }
          .premium-product-showroom-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: .88;
          }
          @media (prefers-reduced-motion: reduce) {
            .premium-product-showroom-track { animation: none !important; }
          }

          /* PREMIUM PRODUCTS FLOATING INSIDE THE HERO */
          @keyframes nexoHeroProductFloat {
            0%, 100% {
              opacity: .20;
              transform: translate3d(0, 14px, 0) scale(.88) rotate(-7deg);
            }
            45% {
              opacity: .58;
              transform: translate3d(0, -20px, 0) scale(1.06) rotate(6deg);
            }
            72% {
              opacity: .34;
              transform: translate3d(0, 5px, 0) scale(.96) rotate(-3deg);
            }
          }
          .nexo-hero-floating-product {
            position: absolute;
            width: clamp(42px, 6.2vw, 88px);
            height: clamp(42px, 6.2vw, 88px);
            object-fit: cover;
            border: 2px solid rgba(255,255,255,.88);
            border-radius: 16px;
            box-shadow: 0 10px 28px rgba(0,0,0,.30);
            animation: nexoHeroProductFloat var(--hero-float-duration, 7s) ease-in-out infinite;
            animation-delay: var(--hero-float-delay, 0s);
          }
          @media (max-width: 639px) {
            .nexo-category-marquee-stack { gap: 10px; }
            .nexo-category-marquee-group > button { width: 148px; flex-basis: 148px; }
            .nexo-category-marquee-track-1 { animation-duration: 38s; }
            .nexo-category-marquee-track-2 { animation-duration: 43s; }
            .nexo-category-marquee-track-3 { animation-duration: 48s; }
            .nexo-hero-floating-product {
              width: clamp(34px, 10vw, 54px);
              height: clamp(34px, 10vw, 54px);
              border-radius: 11px;
              opacity: .30;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .nexo-hero-floating-product {
              animation: none !important;
              opacity: .24;
            }
          }

          /* PREMIUM SELLER STYLES */
          .premium-gold-banner {
            background: var(--premium-banner);
          }
          .premium-gold-line {
            position: absolute;
            height: 95px;
            width: 120%;
            left: -10%;
            bottom: -45px;
            border-top: 3px solid var(--premium-accent);
            border-radius: 50%;
            transform: rotate(-7deg);
            filter: drop-shadow(0 0 5px var(--premium-glow));
          }
          .premium-gold-line-two {
            position: absolute;
            height: 100px;
            width: 115%;
            left: -5%;
            bottom: -58px;
            border-top: 2px solid var(--premium-accent);
            border-radius: 50%;
            transform: rotate(-13deg);
          }
          .premium-seller-scroll {
            scrollbar-width: none;
            -ms-overflow-style: none;
            scroll-behavior: smooth;
            scroll-snap-type: x mandatory;
          }
          .premium-seller-scroll::-webkit-scrollbar {
            display: none;
          }

          /* ================================
             DISCOUNT DEALS CONTINUOUS SLIDER
          ================================= */
          @keyframes nexoleoliteDiscountSlide {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }

          .nexoleolite-discount-viewport {
            overflow-x: auto;
            overflow-y: hidden;
            scrollbar-width: none;
            -ms-overflow-style: none;
            -webkit-overflow-scrolling: touch;
          }

          .nexoleolite-discount-viewport::-webkit-scrollbar {
            display: none;
          }

          .nexoleolite-discount-track {
            display: flex;
            width: max-content;
            gap: 0;
            animation: nexoleoliteDiscountSlide 10s linear infinite;
            will-change: transform;
          }

          .nexoleolite-discount-viewport:hover .nexoleolite-discount-track,
          .nexoleolite-discount-viewport:active .nexoleolite-discount-track,
          .nexoleolite-discount-viewport:focus-within .nexoleolite-discount-track {
            animation-play-state: paused;
          }

          .nexoleolite-discount-group {
            display: flex;
            flex-shrink: 0;
            gap: 1.5rem;
          }

          .nexoleolite-discount-card {
            width: 230px;
            flex: 0 0 230px;
          }

          @media (min-width: 640px) {
            .nexoleolite-discount-card {
              width: 260px;
              flex-basis: 260px;
            }
          }

          @media (min-width: 1024px) {
            .nexoleolite-discount-card {
              width: 280px;
              flex-basis: 280px;
            }
          }

          /* NEW ARRIVALS BOUNCE */
          @keyframes nexoleoliteNewArrivalBounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-9px); }
          }

          .nexoleolite-new-arrival-card {
            animation: nexoleoliteNewArrivalBounce 3.2s ease-in-out infinite;
            will-change: transform;
          }

          .nexoleolite-new-arrival-card:hover,
          .nexoleolite-new-arrival-card:focus-within {
            animation-play-state: paused;
          }

          /* FAST DELIVERY ANIMATION */
          @keyframes nexoleoliteDeliveryTruck {
            0% {
              transform: translateX(-115%) translateY(0);
              opacity: 0;
            }
            12% {
              opacity: 1;
            }
            40% {
              transform: translateX(0) translateY(-2px);
              opacity: 1;
            }
            55% {
              transform: translateX(0) translateY(0);
              opacity: 1;
            }
            88% {
              opacity: 1;
            }
            100% {
              transform: translateX(120%) translateY(0);
              opacity: 0;
            }
          }

          @keyframes nexoleoliteDeliveryText {
            0%, 10% {
              opacity: 0;
              transform: translateX(22px);
            }
            25%, 70% {
              opacity: 1;
              transform: translateX(0);
            }
            88%, 100% {
              opacity: 0;
              transform: translateX(-18px);
            }
          }

          @keyframes nexoleoliteRoadMotion {
            from { background-position-x: 0; }
            to { background-position-x: -42px; }
          }

          .nexoleolite-delivery-scene {
            position: relative;
            width: 58px;
            height: 52px;
            overflow: hidden;
            flex-shrink: 0;
            border-radius: 999px;
            background: linear-gradient(180deg, rgba(255, 155, 35, .14), rgba(255, 155, 35, .03));
          }

          .nexoleolite-delivery-truck {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #f97316;
            animation: nexoleoliteDeliveryTruck 4.8s ease-in-out infinite;
          }

          .nexoleolite-delivery-truck svg {
            width: 28px;
            height: 28px;
            filter: drop-shadow(0 2px 2px rgba(0, 0, 0, .18));
          }

          .nexoleolite-delivery-road {
            position: absolute;
            bottom: 7px;
            left: 0;
            right: 0;
            height: 3px;
            border-radius: 4px;
            background: repeating-linear-gradient(
              90deg,
              #fb923c 0 12px,
              transparent 12px 22px
            );
            animation: nexoleoliteRoadMotion .55s linear infinite;
          }

          .nexoleolite-delivery-content {
            animation: nexoleoliteDeliveryText 4.8s ease-in-out infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .nexoleolite-discount-track,
            .nexoleolite-new-arrival-card,
            .nexoleolite-delivery-truck,
            .nexoleolite-delivery-road,
            .nexoleolite-delivery-content {
              animation: none !important;
            }
          }
        `}</style>

        {/* HERO BACKGROUND SLIDESHOW */}
        <div className="absolute inset-0 z-0">
          {heroBackgroundImages.map((image, index) => {
            // Keep the current image in view, move the previous image out left,
            // and bring the next image in from the right for a continuous slide.
            const slideOffset = (index - heroImageIndex + heroBackgroundImages.length) % heroBackgroundImages.length;
            const translateX = slideOffset === 0 ? '0%' : slideOffset === heroBackgroundImages.length - 1 ? '-100%' : '100%';

            return (
              <img
                key={image}
                src={image}
                alt={heroPremiumProductSlides[index]?.product?.name || heroPremiumProductSlides[index]?.product?.title || 'Premium marketplace product'}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  boxSizing: 'border-box',
                  padding: 0,
                  transform: `translate3d(${translateX}, 0, 0) scale(1)`,
                  transition: 'transform 1.5s cubic-bezier(0.22, 0.75, 0.25, 1)',
                  willChange: 'transform',
                  objectFit: 'cover',
                  objectPosition: 'center center',
                }}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            );
          })}
          <div className="absolute inset-0 bg-gradient-to-br from-black/45 via-black/55 to-black/70 dark:from-black/55 dark:via-black/65 dark:to-black/80" />
        </div>

        {/* A SINGLE PREMIUM PRODUCT IS SHOWN AT A TIME IN THE HERO. */}

        {/* HERO SLIDESHOW INDICATORS */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {heroBackgroundImages.map((image, index) => (
            <span
              key={image}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === heroImageIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          {/* WELCOME TICKER */}
          <div className="overflow-hidden py-3 sm:py-4 mb-6 sm:mb-8">
            <div className="nexoleolite-ticker-track nexoleolite-ticker-left">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex shrink-0 items-center gap-5 px-5 sm:gap-8 sm:px-8"
                  aria-hidden={copy === 1 ? 'true' : undefined}
                >
                  <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-lg">
                    WELCOME TO <span className="text-brand-orange">NEXOLEOLITE</span> — WHERE BUYERS AND SELLERS CONNECT
                  </span>
                  <span className="text-brand-orange text-xl sm:text-2xl drop-shadow" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* HERO MAIN CONTENT */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-bold text-white mb-6 drop-shadow-lg leading-tight">
              <span className="block whitespace-nowrap text-[clamp(1.45rem,5.5vw,4rem)]">
                Buy &amp; Sell Everything
              </span>
              <span className="block text-brand-orange text-4xl sm:text-5xl md:text-6xl">
                Anywhere
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-100 mb-10 drop-shadow">
              Discover products, connect with sellers, and shop on Nexoleolite.
            </p>

            {/* PRODUCT SEARCH */}
            <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-2 flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center px-4">
                <Search className="h-5 w-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onKeyDown={handleKeyPress}
                  className="flex-1 min-w-0 px-3 py-3 outline-none bg-transparent text-gray-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-2 md:min-w-[390px]">
                <select
                  value={selectedMainCategory}
                  onChange={(event) => {
                    setSelectedMainCategory(event.target.value);
                    setSelectedCategory('');
                    setSelectedSubcategory('');
                  }}
                  className="min-w-0 rounded-lg px-3 py-3 outline-none bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                  aria-label="Main product category"
                >
                  <option value="">All main categories</option>
                  {categoryTaxonomy.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
                </select>
                <select
                  value={selectedCategory}
                  onChange={(event) => { setSelectedCategory(event.target.value); setSelectedSubcategory(''); }}
                  disabled={!selectedMainCategory}
                  className="min-w-0 rounded-lg px-3 py-3 outline-none bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm disabled:opacity-50"
                  aria-label="Product category"
                >
                  <option value="">All categories</option>
                  {(categoryTaxonomy.find((item) => item.name === selectedMainCategory)?.categories || []).map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
                </select>
                <select
                  value={selectedSubcategory}
                  onChange={(event) => setSelectedSubcategory(event.target.value)}
                  disabled={!selectedCategory}
                  className="min-w-0 rounded-lg px-3 py-3 outline-none bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm disabled:opacity-50"
                  aria-label="Product subcategory"
                >
                  <option value="">All subcategories</option>
                  {(categoryTaxonomy.find((item) => item.name === selectedMainCategory)?.categories.find((item) => item.name === selectedCategory)?.subcategories || []).map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>

              <button
                type="button"
                onClick={handleSearch}
                className="bg-brand-orange text-white px-8 py-3 rounded-xl hover:bg-orange-600 transition font-medium flex items-center justify-center gap-2"
              >
                Search <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* HERO BUTTONS */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-3 rounded-xl hover:bg-orange-600 transition font-medium"
              >
                <ShoppingBag className="h-5 w-5" />
                Shop Now
              </Link>

              <button
                type="button"
                onClick={handleSellerClick}
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-3 rounded-xl hover:bg-white hover:text-brand-orange transition font-medium"
              >
                Become a Seller
              </button>
            </div>

            {/* HERO ACTION TICKER */}
            <div className="mt-8 mx-auto max-w-4xl overflow-hidden rounded-xl border border-white/30 bg-black/25 backdrop-blur-sm py-3">
              <div className="nexoleolite-ticker-track nexoleolite-ticker-left">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    className="flex shrink-0 items-center gap-4 px-5 sm:gap-7 sm:px-8"
                    aria-hidden={copy === 1 ? 'true' : undefined}
                  >
                    {['LIST', 'BUY', 'SELL', 'DISCOVER', 'CONNECT', 'CHAT DIRECTLY', 'GROW'].map((item) => (
                      <React.Fragment key={`${copy}-${item}`}>
                        <span className="text-xs sm:text-sm font-extrabold tracking-[0.16em] text-white">
                          {item}
                        </span>
                        <span className="text-brand-orange" aria-hidden="true">•</span>
                      </React.Fragment>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FRAUD AWARENESS TICKER */}
      <section className="relative overflow-hidden border-y border-red-200 bg-red-50 dark:bg-red-950/40 dark:border-red-900">
        <div className="overflow-hidden py-3 sm:py-4">
          <div className="nexoleolite-ticker-track nexoleolite-ticker-right">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center gap-4 px-5 sm:gap-7 sm:px-8"
                aria-hidden={copy === 1 ? 'true' : undefined}
              >
                {[
                  '⚠ BEWARE OF FRAUD',
                  'CHAT DIRECTLY WITH BUYERS AND SELLERS',
                  'NEVER TRANSFER MONEY TO UNKNOWN ACCOUNTS',
                  'PAY ONLY THROUGH OFFICIAL NEXOLEOLITE CHECKOUT',
                  'NEVER SHARE OTP OR PASSWORD',
                ].map((item) => (
                  <React.Fragment key={`${copy}-${item}`}>
                    <span className="text-xs sm:text-sm font-extrabold tracking-wide text-red-700 dark:text-red-300">
                      {item}
                    </span>
                    <span className="text-red-400" aria-hidden="true">•</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative overflow-hidden">
        <style>{`
          @keyframes nexoEasyShoppingZap {
            0%, 100% { transform: translateY(0) rotate(0) scale(1); }
            18% { transform: translateY(-7px) rotate(-10deg) scale(1.12); }
            36% { transform: translateY(1px) rotate(8deg) scale(.96); }
            54% { transform: translateY(-4px) rotate(-5deg) scale(1.08); }
            72% { transform: translateY(0) rotate(0) scale(1); }
          }
          @keyframes nexoEasyShoppingSpark {
            0%, 100% { opacity: 0; transform: translate(0, 5px) scale(.45); }
            35%, 65% { opacity: 1; transform: translate(7px, -8px) scale(1); }
          }
          @keyframes nexoEasyShoppingCardGlow {
            0%, 100% { box-shadow: 0 8px 22px rgba(249,115,22,.10); }
            50% { box-shadow: 0 13px 34px rgba(249,115,22,.25); }
          }
          .nexoleolite-feature-card {
            min-width: 0;
            transition: transform .3s ease, box-shadow .3s ease;
          }
          .nexoleolite-feature-card:hover { transform: translateY(-5px); }
          .nexoleolite-easy-shopping-card {
            border: 1px solid rgba(249,115,22,.28);
            animation: nexoEasyShoppingCardGlow 3s ease-in-out infinite;
          }
          .nexoleolite-easy-shopping-zap {
            display: block;
            animation: nexoEasyShoppingZap 2.2s ease-in-out infinite;
          }
          .nexoleolite-easy-shopping-spark {
            position: absolute;
            top: 1px;
            right: 0;
            color: #f97316;
            animation: nexoEasyShoppingSpark 1.8s ease-in-out infinite;
          }
          .nexoleolite-easy-shopping-orbit {
            position: absolute;
            width: 8px;
            height: 8px;
            right: -1px;
            bottom: 3px;
            border-radius: 999px;
            background: #fdba74;
            box-shadow: 0 0 0 4px rgba(249,115,22,.12);
            animation: nexoEasyShoppingSpark 2.1s ease-in-out infinite .35s;
          }
          @media (prefers-reduced-motion: reduce) {
            .nexoleolite-feature-card,
            .nexoleolite-easy-shopping-card,
            .nexoleolite-easy-shopping-zap,
            .nexoleolite-easy-shopping-spark,
            .nexoleolite-easy-shopping-orbit { animation: none !important; transition: none !important; }
          }
        `}</style>
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=600&fit=crop"
            alt="Shopping bags and products"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-white/70 dark:bg-gray-900/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className={`nexoleolite-feature-card flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md backdrop-blur-sm ${
                  feature.title === 'Easy Shopping' ? 'nexoleolite-easy-shopping-card' : ''
                }`}
              >
                {/* FAST DELIVERY AND EASY SHOPPING ANIMATED ICONS */}
                {feature.title === 'Fast Delivery' ? (
                  <div className="nexoleolite-delivery-scene">
                    <div className="nexoleolite-delivery-truck">
                      {feature.icon}
                    </div>
                    <div className="nexoleolite-delivery-road" />
                  </div>
                ) : feature.title === 'Easy Shopping' ? (
                  <div className="relative shrink-0 rounded-full bg-orange-50 p-3 text-brand-orange">
                    <span className="nexoleolite-easy-shopping-zap">{feature.icon}</span>
                    <Star className="nexoleolite-easy-shopping-spark h-3.5 w-3.5 fill-current" />
                    <span className="nexoleolite-easy-shopping-orbit" />
                  </div>
                ) : (
                  <div className="p-3 bg-brand-orange/10 rounded-full text-brand-orange">
                    {feature.icon}
                  </div>
                )}

                <div className={
                  feature.title === 'Fast Delivery'
                    ? 'nexoleolite-delivery-content'
                    : feature.title === 'Easy Shopping'
                      ? 'min-w-0'
                      : ''
                }>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section
        className="nexo-category-section relative isolate overflow-hidden py-16 bg-orange-50"
      >
        {/* Use a real image element so the shop photograph reliably paints behind the section on desktop and mobile. */}
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2200&q=85"
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=2200&q=85';
          }}
        />
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-white/55 via-white/45 to-orange-50/60" />
        <style>{`
          @keyframes nexoCategoryEnter {
            from { opacity: 0; transform: translateY(14px) scale(.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          /* Category photos slide in, make a small bounce, then slide out as the next photo arrives. */
          @keyframes nexoCategorySwim {
            0% { opacity: 0; transform: translate3d(42%, 5px, 0) scale(.88); }
            9% { opacity: 1; transform: translate3d(-5%, -3px, 0) scale(1.04); }
            17% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
            34% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.035); }
            48% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
            78% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
            100% { opacity: 0; transform: translate3d(-42%, -4px, 0) scale(.9); }
          }
          /* The 10 priority category cards visibly bounce to the right and return. */
          @keyframes nexoCategoryRightBounce {
            0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
            18% { transform: translate3d(9px, -5px, 0) scale(1.015); }
            38% { transform: translate3d(22px, 0, 0) scale(1.025); }
            54% { transform: translate3d(15px, -7px, 0) scale(1.015); }
            70% { transform: translate3d(5px, 0, 0) scale(1.005); }
          }
          .nexo-category-marquee-stack {
            display: flex;
            flex-direction: column;
            gap: 14px;
            width: 100%;
          }
          .nexo-category-marquee-viewport {
            width: 100%;
            overflow-x: auto;
            overflow-y: visible;
            scrollbar-width: none;
            -ms-overflow-style: none;
            -webkit-overflow-scrolling: touch;
            touch-action: pan-x;
          }
          .nexo-category-marquee-viewport::-webkit-scrollbar { display: none; }
          .nexo-category-marquee-track {
            display: flex;
            width: max-content;
            gap: 12px;
            will-change: transform;
          }
          .nexo-category-marquee-group {
            display: flex;
            flex: 0 0 auto;
            align-items: stretch;
            gap: 12px;
            padding: 3px 0;
          }
          .nexo-category-marquee-group > button {
            width: clamp(145px, 18vw, 190px);
            flex: 0 0 clamp(145px, 18vw, 190px);
          }
          .nexo-category-marquee-track-1 { animation: nexoCategoryMarqueeLeft 42s linear infinite; }
          .nexo-category-marquee-track-2 { animation: nexoCategoryMarqueeRight 48s linear infinite; }
          .nexo-category-marquee-track-3 { animation: nexoCategoryMarqueeLeft 54s linear infinite; }
          .nexo-category-marquee-viewport:hover .nexo-category-marquee-track,
          .nexo-category-marquee-viewport:active .nexo-category-marquee-track,
          .nexo-category-marquee-viewport:focus-within .nexo-category-marquee-track { animation-play-state: paused; }
          @keyframes nexoCategoryMarqueeLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          @keyframes nexoCategoryMarqueeRight { from { transform: translateX(-50%); } to { transform: translateX(0); } }

          .nexo-category-image-swim {
            animation: nexoCategorySwim 5s ease-in-out infinite;
            will-change: transform, opacity;
          }
          .nexo-category-card.nexo-category-featured {
            position: relative;
            z-index: 1;
            animation: nexoCategoryRightBounce 3.8s ease-in-out infinite;
            animation-delay: var(--category-bounce-delay, 0s);
            will-change: transform;
          }
          .nexo-category-card.nexo-category-featured:hover {
            z-index: 3;
            animation-play-state: paused;
          }
          .nexo-category-card:hover .nexo-category-image-swim {
            animation-play-state: paused;
          }
          @media (max-width: 639px) {
            .nexo-category-marquee-stack { gap: 10px; }
            .nexo-category-marquee-group > button { width: 148px; flex-basis: 148px; }
            .nexo-category-marquee-track-1 { animation-duration: 38s; }
            .nexo-category-marquee-track-2 { animation-duration: 43s; }
            .nexo-category-marquee-track-3 { animation-duration: 48s; }
            .nexo-category-section {
              background-position: center center;
              background-attachment: scroll;
            }
            .nexo-category-card.nexo-category-featured {
              animation-duration: 3.5s;
            }
            @keyframes nexoCategoryRightBounce {
              0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
              20% { transform: translate3d(5px, -4px, 0) scale(1.015); }
              42% { transform: translate3d(12px, 0, 0) scale(1.02); }
              58% { transform: translate3d(8px, -5px, 0) scale(1.01); }
              74% { transform: translate3d(3px, 0, 0) scale(1.005); }
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .nexo-category-image-swim,
            .nexo-category-marquee-track,
            .nexo-category-card.nexo-category-featured {
              animation: none !important;
              will-change: auto;
            }
          }
        `}</style>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange mb-2">Explore the marketplace</p>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Shop by <span className="text-brand-orange">Category</span>
              </h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Explore main categories, browse collections, and narrow down to exactly what you need.</p>
            </div>
            <button type="button" onClick={() => navigate('/shop')} className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:gap-3 transition-all">
              View all products <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
            <button type="button" onClick={() => { setCategoryLevel('main'); setActiveMainCategory(null); setActiveCategory(null); }} className={`font-semibold ${categoryLevel === 'main' ? 'text-brand-orange' : 'text-gray-500 hover:text-brand-orange'}`}>All categories</button>
            {activeMainCategory && <><ChevronRight className="h-4 w-4 text-gray-400" /><button type="button" onClick={() => { setCategoryLevel('category'); setActiveCategory(null); }} className={`font-semibold ${categoryLevel === 'category' ? 'text-brand-orange' : 'text-gray-500 hover:text-brand-orange'}`}>{activeMainCategory.name}</button></>}
            {activeCategory && <><ChevronRight className="h-4 w-4 text-gray-400" /><span className="font-semibold text-brand-orange">{activeCategory.name}</span></>}
          </div>

          <div key={`${categoryLevel}-${activeMainCategory?.name || 'all'}-${activeCategory?.name || ''}`} className={categoryLevel === 'main' ? 'block' : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 animate-[nexoCategoryEnter_.35s_ease-out]'}>
            {categoryLevel === 'main' && (
              <div className="nexo-category-marquee-stack" aria-label="Sliding marketplace categories">
                {[0, 1, 2].map((row) => {
                  const rowCategories = categoryTaxonomy.filter((_, categoryIndex) => categoryIndex % 3 === row);
                  return (
                    <div className="nexo-category-marquee-viewport" key={`category-row-${row}`}>
                      <div className={`nexo-category-marquee-track nexo-category-marquee-track-${row + 1}`}>
                        {[0, 1].map((copy) => (
                          <div className="nexo-category-marquee-group" key={`category-row-${row}-copy-${copy}`} aria-hidden={copy === 1}>
                            {rowCategories.map((category) => {
                              const index = categoryTaxonomy.indexOf(category);
                              return (
              <button
                key={`${category.name}-${copy}`}
                tabIndex={copy === 1 ? -1 : 0}
                type="button"
                onClick={() => openMainCategory(category)}
                className={`nexo-category-card group min-w-0 text-left rounded-2xl border border-gray-100 dark:border-gray-700 bg-white/95 dark:bg-gray-800/95 p-2.5 sm:p-3 shadow-sm hover:shadow-xl hover:border-orange-300 dark:hover:border-orange-500 transition-all ${[
                  'Electronics',
                  'Phones & Tablets',
                  'Computers & Accessories',
                  'Fashion',
                  'Home & Furniture',
                  'Home Appliances',
                  'Beauty & Personal Care',
                  'Health & Wellness',
                  'Sports & Outdoors',
                  'Automotive',
                ].includes(category.name) ? 'nexo-category-featured' : ''}`}
                style={{ '--category-bounce-delay': `${(index % 10) * 0.22}s` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-orange-50 dark:bg-gray-700">
                  <img
                    key={`${category.name}-${categoryImageIndices[index]}`}
                    src={category.images[categoryImageIndices[index] % category.images.length]}
                    alt={category.alt}
                    className="nexo-category-image-swim h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    style={{ animationDelay: `${(index % 6) * 0.32}s` }}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      const image = event.currentTarget;
                      const failed = Number(image.dataset.failedCount || 0);
                      const nextIndex = failed + 1;

                      // Try the other image assigned to this category first.
                      if (nextIndex < category.images.length) {
                        image.dataset.failedCount = String(nextIndex);
                        image.src = category.images[nextIndex];
                        return;
                      }

                      // Final image fallback keeps a failed category from rendering blank.
                      if (image.dataset.sharedFallback !== 'true') {
                        image.dataset.sharedFallback = 'true';
                        image.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&h=650&q=85';
                        return;
                      }

                      image.style.display = 'none';
                    }}
                  />
                  <span className="absolute bottom-2 right-2 rounded-full bg-white/95 p-1.5 text-brand-orange shadow"><ChevronRight className="h-4 w-4" /></span>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm font-bold text-gray-800 dark:text-white">{category.name}</p>
                <p className="mt-1 text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{category.categories.length} collections</p>
              </button>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {categoryLevel === 'category' && activeMainCategory?.categories.map((category, index) => (
              <button key={category.name} type="button" onClick={() => openCategory(category)} className="group text-left rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm hover:shadow-xl hover:border-orange-300 dark:hover:border-orange-500 transition-all animate-[nexoCategoryEnter_.35s_ease-out]" style={{ animationDelay: `${index * 0.05}s` }}>
                <div className="flex items-center justify-between gap-2"><span className="font-bold text-gray-800 dark:text-white">{category.name}</span><ChevronRight className="h-5 w-5 shrink-0 text-brand-orange transition-transform group-hover:translate-x-1" /></div>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{category.subcategories.length} subcategories</p>
                <div className="mt-4 flex flex-wrap gap-1.5">{category.subcategories.slice(0, 3).map((sub) => <span key={sub} className="rounded-full bg-orange-50 dark:bg-orange-900/20 px-2 py-1 text-[10px] text-gray-600 dark:text-gray-300">{sub}</span>)}</div>
              </button>
            ))}

            {categoryLevel === 'subcategory' && activeCategory?.subcategories.map((subcategory, index) => (
              <button key={subcategory} type="button" onClick={() => browseCategory(activeMainCategory.name, activeCategory.name, subcategory)} className="group flex min-h-[90px] items-center justify-between gap-3 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 text-left shadow-sm hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-500 transition-all animate-[nexoCategoryEnter_.35s_ease-out]" style={{ animationDelay: `${index * 0.04}s` }}>
                <span className="text-sm font-semibold text-gray-800 dark:text-white">{subcategory}</span><ArrowRight className="h-4 w-4 shrink-0 text-brand-orange transition-transform group-hover:translate-x-1" />
              </button>
            ))}
          </div>

          {categoryLevel !== 'main' && (
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button type="button" onClick={goBackCategoryLevel} className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:border-brand-orange hover:text-brand-orange transition"><ChevronRight className="h-4 w-4 rotate-180" /> Back</button>
              <button type="button" onClick={() => browseCategory(activeMainCategory.name, categoryLevel === 'subcategory' ? activeCategory.name : '')} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition">View all {categoryLevel === 'subcategory' ? activeCategory.name : activeMainCategory.name} products <ArrowRight className="h-4 w-4" /></button>
            </div>
          )}
        </div>
      </section>


      {/* HOMEPAGE VIDEO SHOWCASE - managed from the Admin Dashboard */}
      {homepageVideos.length > 0 && (
        <section className="py-12 sm:py-16 bg-white dark:bg-gray-900" aria-label="Nexoleolite video showcase">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-7 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange mb-2">Watch and discover</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">Nexoleolite <span className="text-brand-orange">Video Showcase</span></h2>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Discover products, stores and offers from our marketplace.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {homepageVideos.map((video) => (
                <article key={video.id || video.public_id || video.video_url} className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-950 shadow-lg">
                  <video
                    className="block w-full aspect-video object-cover bg-black"
                    src={video.video_url || video.url}
                    poster={video.thumbnail_url || undefined}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    preload="metadata"
                    aria-label={video.title || 'Nexoleolite showcase video'}
                  />
                  {video.title && <div className="px-4 py-3 text-sm font-semibold text-white">{video.title}</div>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PREMIUM SELLERS + SELLER SEARCH */}
      <section className="py-14 sm:py-20 bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* PREMIUM SELLERS HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-brand-orange text-xs font-bold uppercase tracking-wider mb-4">
                <Crown className="h-4 w-4" />
                Premium Stores
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
                Discover <span className="text-brand-orange">Premium Sellers</span>
              </h2>
              <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
                Discover active Premium sellers on Nexoleolite. Browse their stores,
                explore their products, and connect directly with sellers.
              </p>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:gap-3 transition-all"
            >
              Explore Marketplace <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* PREMIUM SELLERS CAROUSEL */}
          {premiumSellersLoading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-9 w-9 animate-spin text-brand-orange" />
            </div>
          ) : premiumSellers.length > 0 ? (
            <div
              className="relative"
              onMouseEnter={() => setPremiumCarouselPaused(true)}
              onMouseLeave={() => setPremiumCarouselPaused(false)}
              onFocusCapture={() => setPremiumCarouselPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setPremiumCarouselPaused(false);
                }
              }}
            >
              {/* CARD VIEWPORT */}
              <div
                ref={premiumCarouselRef}
                onScroll={handlePremiumCarouselScroll}
                onTouchStart={(event) => {
                  touchStartXRef.current = event.touches[0].clientX;
                  setPremiumCarouselPaused(true);
                }}
                onTouchEnd={(event) => {
                  if (touchStartXRef.current !== null) {
                    const difference =
                      touchStartXRef.current - event.changedTouches[0].clientX;

                    if (Math.abs(difference) > 55) {
                      if (difference > 0) {
                        nextPremiumSeller();
                      } else {
                        previousPremiumSeller();
                      }
                    }
                  }

                  touchStartXRef.current = null;
                  setPremiumCarouselPaused(false);
                }}
                className="premium-seller-scroll flex w-full max-w-[1000px] mx-auto overflow-x-auto snap-x snap-mandatory scroll-smooth rounded-[28px]"
                style={{ WebkitOverflowScrolling: 'touch' }}
                aria-label="Premium seller carousel"
              >
                {premiumSellers.map((seller, index) => {
                  const sellerName = getSellerName(seller);
                  const sellerAvatar = getSellerAvatar(seller);
                  const sellerUsername = getSellerUsername(seller);
                  const productCount = getSellerProductCount(seller);
                  const sellerPlan =
                    seller?.premium_plan ||
                    seller?.plan ||
                    'Premium';
                  const sellerTier = PREMIUM_SELLER_TIERS[
                    Math.min(index, PREMIUM_SELLER_TIERS.length - 1)
                  ];
                  const tierStyle = {
                    '--premium-banner': sellerTier.banner,
                    '--premium-accent': sellerTier.accent,
                    '--premium-glow': sellerTier.glow,
                    borderColor: sellerTier.border,
                  };

                  return (
                    <article
                      key={getSellerId(seller) || index}
                      className="min-w-full w-full snap-start overflow-hidden rounded-[28px] border bg-[#171717] text-white shadow-[0_18px_55px_rgba(0,0,0,0.28)]"
                      style={tierStyle}
                    >
                      {/* RECENT SELLER PRODUCTS SHOWROOM */}
                      <div
                        className="premium-gold-banner premium-product-showroom relative h-[125px] sm:h-[145px] overflow-hidden border-b"
                        style={{ borderColor: sellerTier.border }}
                        aria-label={`Recent products from ${sellerName}`}
                      >
                        {(() => {
                          const sellerProducts =
                            premiumSellerProducts[String(getSellerId(seller))] || [];
                          const productsWithImages = sellerProducts
                            .map((product) => ({
                              product,
                              image: getSellerProductImage(product),
                            }))
                            .filter((item) => item.image);

                          if (!productsWithImages.length) {
                            return (
                              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-black/70 via-black/25 to-black/70">
                                <div className="text-center">
                                  <ShoppingBag className="mx-auto h-8 w-8" style={{ color: sellerTier.accent }} />
                                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: sellerTier.accent }}>
                                    Seller Showroom
                                  </p>
                                </div>
                              </div>
                            );
                          }

                          const showroomItems = [...productsWithImages, ...productsWithImages];

                          return (
                            <>
                              <div className="premium-product-showroom-track">
                                {showroomItems.map((item, productIndex) => (
                                  <div
                                    key={`${item.product?.id || item.image}-${productIndex}`}
                                    className="premium-product-showroom-item relative"
                                  >
                                    <img
                                      src={item.image}
                                      alt={item.product?.title || item.product?.name || 'Seller product'}
                                      loading="lazy"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2 pb-2 pt-5">
                                      <p className="truncate text-[10px] sm:text-xs font-semibold text-white">
                                        {item.product?.title || item.product?.name || 'Recent product'}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25" />
                            </>
                          );
                        })()}
                      </div>

                      {/* CARD CONTENT */}
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6">
                        {/* PREMIUM LABELS */}
                        <div className="flex items-center justify-between gap-3 pt-5">
                          <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wide" style={{ backgroundColor: sellerTier.soft, color: sellerTier.accent }}>
                            <Crown className="h-3.5 w-3.5 fill-current" />
                            {sellerTier.name} Seller
                          </span>
                          <span className="inline-flex items-center rounded-full px-3 py-1.5 text-xs sm:text-sm font-semibold" style={{ backgroundColor: sellerTier.soft, color: sellerTier.accent }}>
                            RANK #{index + 1}
                          </span>
                        </div>

                        {/* SELLER PROFILE */}
                        <div className="mt-4 flex items-center gap-4 sm:gap-5">
                          <div className="h-[88px] w-[88px] sm:h-[110px] sm:w-[110px] shrink-0 overflow-hidden rounded-[20px] border border-white/20 bg-gray-700 shadow-xl">
                            {sellerAvatar ? (
                              <img
                                src={sellerAvatar}
                                alt={sellerName}
                                className="h-full w-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-500 to-amber-600 text-4xl font-extrabold text-white">
                                {sellerName.charAt(0).toUpperCase()}
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="truncate text-lg sm:text-xl font-bold text-white">
                              {sellerName}
                            </h3>
                            <p className="mt-1 truncate text-sm sm:text-base text-gray-300">
                              @{String(sellerUsername).replace(/^@/, '')}
                            </p>
                            <div className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: sellerTier.accent }}>
                              <span className="flex h-4 w-4 items-center justify-center rounded-full border text-[10px]" style={{ borderColor: sellerTier.accent }}>
                                ✓
                              </span>
                              Premium store
                            </div>
                          </div>
                        </div>

                        {/* DIVIDER */}
                        <div className="my-6 border-t" style={{ borderColor: sellerTier.border, opacity: 0.35 }} />

                        {/* STORE STATISTICS */}
                        <div className="grid grid-cols-2 gap-4 sm:gap-8">
                          <div>
                            <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                              {productCount}
                            </p>
                            <p className="mt-2 text-sm sm:text-base text-gray-300">
                              Products listed
                            </p>
                          </div>

                          <div>
                            <p className="text-2xl sm:text-3xl font-bold text-white capitalize">
                              {sellerPlan}
                            </p>
                            <p className="mt-2 text-sm sm:text-base text-gray-300">
                              Membership
                            </p>
                          </div>
                        </div>

                        {/* VISIT STORE BUTTON */}
                        <button
                          type="button"
                          onClick={() => openSellerProfile(seller)}
                          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base sm:text-lg font-extrabold uppercase tracking-wide text-[#111111] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-xl focus:outline-none focus:ring-4"
                          style={{ backgroundColor: sellerTier.accent, boxShadow: `0 10px 24px ${sellerTier.glow}`, '--tw-ring-color': sellerTier.accent }}
                        >
                          Visit Seller's Store
                          <ArrowRight className="h-5 w-5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* CAROUSEL CONTROLS */}
              {premiumSellers.length > 1 && (
                <div className="mx-auto mt-5 flex max-w-[1000px] items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={previousPremiumSeller}
                      aria-label="Previous premium seller"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 shadow-sm transition hover:border-brand-orange hover:bg-brand-orange hover:text-white dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <button
                      type="button"
                      onClick={nextPremiumSeller}
                      aria-label="Next premium seller"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 shadow-sm transition hover:border-brand-orange hover:bg-brand-orange hover:text-white dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    {premiumSellers.map((seller, index) => (
                      <button
                        key={getSellerId(seller) || index}
                        type="button"
                        onClick={() => goToPremiumSeller(index)}
                        aria-label={`Go to premium seller ${index + 1}`}
                        aria-current={premiumActiveIndex === index ? 'true' : undefined}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          premiumActiveIndex === index
                            ? 'w-8 bg-brand-orange'
                            : 'w-2.5 bg-gray-300 hover:bg-orange-300 dark:bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="min-w-[65px] text-right text-xs font-semibold tabular-nums text-gray-500 dark:text-gray-400">
                    {premiumActiveIndex + 1} / {premiumSellers.length}
                  </p>
                </div>
              )}

              <p className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400">
                Swipe to explore more Premium sellers
              </p>
            </div>
          ) : (
            <div className="rounded-3xl border border-orange-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 sm:p-10 text-center shadow-sm">
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl bg-orange-100 dark:bg-orange-900/30 text-brand-orange">
                <Store className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
                Premium stores are growing on Nexoleolite
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                Premium sellers will appear here so you can explore their stores,
                profile photos, and products in one place.
              </p>
              <button
                type="button"
                onClick={goToPremium}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-orange px-6 py-3 font-bold text-white hover:bg-orange-600 transition"
              >
                Become a Premium Seller <Crown className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* PREMIUM PROMO */}
          <div
            className="mt-8 relative isolate overflow-hidden rounded-3xl bg-gray-950 text-white shadow-xl"
            style={{
              backgroundImage: "url('/premium-store-background.png')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          >
            {/* Dark overlay keeps the existing text and button easy to read. */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-amber-950/45" />
            <div className="relative z-10 flex flex-row items-center justify-between gap-2 sm:gap-6 p-3 sm:p-8">
              <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-4">
                <div className="shrink-0 rounded-xl sm:rounded-2xl bg-brand-orange p-2 sm:p-3">
                  <Crown className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-2xl font-extrabold leading-tight">
                    Want your store to stand out?
                  </h3>
                  <p className="mt-1 sm:mt-2 text-xs sm:text-base leading-relaxed text-gray-300 max-w-2xl">
                    Become a Premium seller, showcase your products, boost your
                    visibility, and give buyers more reasons to discover your store.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={goToPremium}
                className="shrink-0 inline-flex items-center justify-center gap-1 sm:gap-2 rounded-lg sm:rounded-xl bg-brand-orange px-2.5 sm:px-6 py-2.5 sm:py-3 text-[11px] sm:text-base font-bold whitespace-nowrap hover:bg-orange-600 transition"
              >
                Explore Premium <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>
          </div>

          {/* SELLER SEARCH */}
          <div className="seller-search-showcase relative isolate mt-14 overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-800/90 p-6 sm:p-8 shadow-lg">
            <style>{`
              @keyframes nexoSellerProductFloat {
                0%, 100% { opacity: .16; transform: translate3d(0, 12px, 0) scale(.88) rotate(-5deg); }
                45% { opacity: .48; transform: translate3d(0, -16px, 0) scale(1.04) rotate(4deg); }
                70% { opacity: .28; transform: translate3d(0, 5px, 0) scale(.96) rotate(-2deg); }
              }
              .seller-search-showcase-bg {
                position: absolute;
                inset: 0;
                z-index: 0;
                background-image:
                  linear-gradient(110deg, rgba(255,255,255,.91), rgba(255,255,255,.80)),
                  url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&h=900&fit=crop');
                background-size: cover;
                background-position: center;
              }
              .dark .seller-search-showcase-bg {
                background-image:
                  linear-gradient(110deg, rgba(17,24,39,.91), rgba(17,24,39,.82)),
                  url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&h=900&fit=crop');
              }
              .seller-search-floating-product {
                position: absolute;
                width: clamp(38px, 5.5vw, 72px);
                height: clamp(38px, 5.5vw, 72px);
                border: 2px solid rgba(255,255,255,.9);
                border-radius: 15px;
                object-fit: cover;
                box-shadow: 0 8px 24px rgba(15,23,42,.20);
                animation: nexoSellerProductFloat var(--float-duration, 7s) ease-in-out infinite;
                animation-delay: var(--float-delay, 0s);
                pointer-events: none;
              }
              @media (prefers-reduced-motion: reduce) {
                .seller-search-floating-product { animation: none !important; opacity: .2; }
              }
            `}</style>
            <div className="seller-search-showcase-bg" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
              {sellerSearchShowcaseProducts.map((item, index) => {
                const left = (index * 19 + item.sellerIndex * 7 + item.productIndex * 11) % 94;
                const top = (index * 29 + item.sellerIndex * 13 + item.productIndex * 17) % 82;
                return (
                  <img
                    key={`seller-search-product-${item.sellerIndex}-${item.product?.id || item.productIndex}`}
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="seller-search-floating-product"
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      '--float-delay': `${-((index % 16) * 0.55)}s`,
                      '--float-duration': `${6 + (index % 5)}s`,
                    }}
                  />
                );
              })}
            </div>
            <div className="relative z-10">
            <div className="flex items-start gap-4 mb-6">
              <div className="shrink-0 rounded-2xl bg-gray-100 dark:bg-gray-700 p-3 text-brand-orange">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Find a <span className="text-brand-orange">Seller</span>
                </h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  Search Nexoleolite users by name or username and visit their public profile.
                </p>
              </div>
            </div>

            <form onSubmit={handleSellerSearch} className="relative max-w-3xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="search"
                value={sellerSearchQuery}
                onChange={(event) => setSellerSearchQuery(event.target.value)}
                placeholder={sellerSearchPlaceholder || 'Search for a seller by name...'}
                className="w-full rounded-2xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white pl-12 pr-12 py-4 outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition"
                aria-label="Search registered Nexoleolite users"
              />
              {sellerSearchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSellerSearchQuery('');
                    setSellerSearchResults([]);
                    setSellerSearchError('');
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 dark:hover:text-white"
                  aria-label="Clear seller search"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </form>

            <div id="seller-search-results" className="mt-6">
              {sellerSearchQuery.trim().length < 2 ? (
                <div className="rounded-2xl bg-gray-50 dark:bg-gray-900 p-6 text-center">
                  <Users className="h-8 w-8 text-gray-400 mx-auto" />
                  <p className="mt-3 text-gray-500 dark:text-gray-400">
                    Enter at least 2 characters to search registered users.
                  </p>
                </div>
              ) : sellerSearchLoading ? (
                <div className="flex items-center justify-center gap-3 py-10 text-gray-500">
                  <Loader2 className="h-5 w-5 animate-spin text-brand-orange" />
                  Searching users...
                </div>
              ) : sellerSearchError ? (
                <div className="rounded-2xl bg-red-50 dark:bg-red-900/20 p-5 text-center text-red-600 dark:text-red-400">
                  {sellerSearchError}
                </div>
              ) : sellerSearchResults.length > 0 ? (
                <>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    {sellerSearchResults.length} matching account{sellerSearchResults.length !== 1 ? 's' : ''}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sellerSearchResults.map((seller, index) => {
                      const sellerId = getSellerId(seller);
                      const avatar = getSellerAvatar(seller);
                      const sellerName = getSellerName(seller);

                      return (
                        <div
                          key={sellerId || seller.username || index}
                          className="flex items-center gap-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 hover:border-brand-orange/50 transition"
                        >
                          <div className="shrink-0 w-14 h-14 rounded-full overflow-hidden bg-orange-100 dark:bg-orange-900/30">
                            {avatar ? (
                              <img
                                src={avatar}
                                alt={sellerName}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-brand-orange font-bold text-xl">
                                {sellerName.charAt(0).toUpperCase()}
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-900 dark:text-white truncate">
                              {sellerName}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                              @{seller.username || 'user'}
                            </p>
                            {seller.is_premium && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-orange mt-1">
                                <Crown className="h-3 w-3" /> Premium
                              </span>
                            )}
                          </div>

                          {sellerId && (
                            <button
                              type="button"
                              onClick={() => openSellerProfile(seller)}
                              className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-brand-orange px-3 py-2 text-sm font-semibold text-white hover:bg-orange-600 transition"
                            >
                              View <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="rounded-2xl bg-gray-50 dark:bg-gray-900 p-8 text-center">
                  <Search className="h-8 w-8 text-gray-400 mx-auto" />
                  <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">
                    No users found
                  </h3>
                  <p className="mt-1 text-gray-500 dark:text-gray-400">
                    Try a different name or username.
                  </p>
                </div>
              )}
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADVERTISEMENTS */}
      <AdsCarousel />

      {/* PROMOTED PRODUCTS — CIRCULAR ROLLING CAROUSEL */}
      {promotedProducts.length > 0 && (
        <section
          className="nexo-promoted-section relative isolate overflow-hidden py-16"
          style={{ backgroundColor: '#7c2d12' }}
        >
          {promotedBackgroundImage && (
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <img
                key={promotedBackgroundImage}
                src={promotedBackgroundImage}
                alt=""
                className="nexo-promoted-background-slide h-full w-full object-cover"
              />
            </div>
          )}
          <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(115deg,rgba(20,12,8,.84),rgba(35,20,10,.68)_52%,rgba(124,45,18,.66))]" />
          <style>{`
            @keyframes nexoPromotedWheelRoll {
              from { transform: translate(-50%, -50%) rotateY(0deg); }
              to { transform: translate(-50%, -50%) rotateY(360deg); }
            }

            @keyframes nexoPromotedBackgroundSlide {
              from { opacity: 0; transform: scale(1.06) translateX(3%); }
              to { opacity: 1; transform: scale(1) translateX(0); }
            }

            .nexo-promoted-background-slide {
              animation: nexoPromotedBackgroundSlide 1.15s ease both;
            }

            .nexo-promoted-wheel-stage {
              cursor: grab;
              touch-action: pan-y;
              user-select: none;
              -webkit-user-select: none;
            }
            .nexo-promoted-wheel-stage:active { cursor: grabbing; }

            .nexo-promoted-wheel-stage {
              --promoted-radius: 430px;
              position: relative;
              width: 100%;
              height: 590px;
              overflow: hidden;
              perspective: 1500px;
              perspective-origin: 50% 45%;
              isolation: isolate;
            }

            .nexo-promoted-wheel-stage::before {
              content: "";
              position: absolute;
              z-index: 0;
              left: 50%;
              top: 52%;
              width: min(88%, 1080px);
              height: 72%;
              border: 1px dashed rgba(249, 115, 22, .22);
              border-radius: 50%;
              transform: translate(-50%, -50%) rotateX(67deg);
              pointer-events: none;
            }

            .nexo-promoted-wheel {
              position: absolute;
              z-index: 1;
              top: 48%;
              left: 50%;
              width: 1px;
              height: 1px;
              transform-style: preserve-3d;
              animation: nexoPromotedWheelRoll 34s linear infinite;
              will-change: transform;
            }

            .nexo-promoted-wheel-stage:hover .nexo-promoted-wheel {
              animation-play-state: paused;
            }

            .nexo-promoted-wheel-card {
              position: absolute;
              top: 0;
              left: 0;
              width: clamp(260px, 26vw, 350px);
              transform-style: preserve-3d;
              backface-visibility: hidden;
              -webkit-backface-visibility: hidden;
            }

            .nexo-promoted-wheel-card > div {
              width: 100%;
            }

            @media (max-width: 767px) {
              .nexo-promoted-wheel-stage {
                --promoted-radius: 255px;
                height: 490px;
                perspective: 1000px;
              }

              .nexo-promoted-wheel {
                top: 46%;
                animation-duration: 28s;
              }

              .nexo-promoted-wheel-card {
                width: min(68vw, 270px);
              }

              .nexo-promoted-wheel-stage::before {
                width: 96%;
                height: 65%;
              }
            }

            @media (max-width: 380px) {
              .nexo-promoted-wheel-stage {
                --promoted-radius: 225px;
                height: 455px;
              }

              .nexo-promoted-wheel-card {
                width: 245px;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .nexo-promoted-wheel {
                animation: none !important;
                transform: translate(-50%, -50%) rotateY(0deg);
                position: relative;
                top: auto;
                left: auto;
                width: 100%;
                height: auto;
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
                gap: 1.5rem;
              }

              .nexo-promoted-wheel-card {
                position: relative;
                top: auto;
                left: auto;
                width: 100%;
                transform: none !important;
              }

              .nexo-promoted-wheel-stage {
                height: auto;
                overflow: visible;
                perspective: none;
              }

              .nexo-promoted-wheel-stage::before {
                display: none;
              }
            }
          `}</style>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Zap className="h-6 w-6 text-brand-orange" />
                  Promoted Products
                </h2>
                <p className="mt-2 text-sm text-white/85">
                  Products sellers are promoting on Nexoleolite.
                </p>
              </div>
              <Link
                to="/shop?boosted=true"
                className="text-brand-orange flex items-center gap-1 hover:gap-2 transition shrink-0"
              >
                View All <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div
              className="nexo-promoted-wheel-stage"
              aria-label="Promoted products. Drag or swipe horizontally to rotate."
              onPointerDown={handlePromotedPointerDown}
              onPointerMove={handlePromotedPointerMove}
              onPointerUp={handlePromotedPointerEnd}
              onPointerCancel={handlePromotedPointerEnd}
              onLostPointerCapture={handlePromotedPointerEnd}
            >
              <div className="nexo-promoted-wheel" ref={promotedWheelRef}>
                {promotedProducts.slice(0, 8).map((product, index, products) => {
                  const angle = (360 / products.length) * index;

                  return (
                    <div
                      key={product.id}
                      className="nexo-promoted-wheel-card"
                      style={{
                        /* Let each card face outward with the wheel.
                           Counter-rotating the card made its back face point
                           toward the viewer halfway through the rotation. */
                        transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(var(--promoted-radius))`,
                      }}
                    >
                      <div className="relative min-w-0">
                        <span className="absolute top-2 left-2 z-10 inline-flex items-center gap-1 rounded-full bg-brand-orange px-3 py-1 text-xs font-semibold text-white shadow">
                          <Zap className="h-3 w-3" />
                          Promoted
                        </span>
                        <ProductCard product={product} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DISCOUNT DEALS — CONTINUOUS SLIDING CAROUSEL */}
      {discountProducts.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-red-50 via-orange-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Zap className="h-6 w-6 text-red-500" />
                  Discount Deals
                </h2>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  Save more on products with active discounts. Limited-time offers from sellers.
                </p>
              </div>
              <Link
                to="/shop?discounted=true"
                className="inline-flex items-center gap-1 text-brand-orange hover:gap-2 transition shrink-0 font-medium"
              >
                View All Deals <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {/* SLIDING PRODUCT TRACK */}
            <div
              className="nexoleolite-discount-viewport rounded-2xl"
              aria-label="Discount deals carousel"
            >
              <div className="nexoleolite-discount-track">
                {/* FIRST SET */}
                <div className="nexoleolite-discount-group">
                  {discountProducts.slice(0, 8).map((product) => (
                    <div
                      key={`discount-first-${product.id}`}
                      className="nexoleolite-discount-card relative"
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>

                {/* DUPLICATE SET FOR SEAMLESS LOOP */}
                <div
                  className="nexoleolite-discount-group"
                  aria-hidden="true"
                >
                  {discountProducts.slice(0, 8).map((product) => (
                    <div
                      key={`discount-second-${product.id}`}
                      className="nexoleolite-discount-card relative"
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FEATURED PRODUCTS */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Featured Products
            </h2>
            <Link
              to="/shop"
              className="text-brand-orange flex items-center gap-1 hover:gap-2 transition"
            >
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS — STAGGERED BOUNCE ANIMATION */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              New Arrivals
            </h2>
            <Link
              to="/shop?sort=newest"
              className="text-brand-orange flex items-center gap-1 hover:gap-2 transition"
            >
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newArrivals.slice(0, 8).map((product, index) => (
              <div
                key={product.id}
                className="nexoleolite-new-arrival-card"
                style={{
                  animationDelay: `${(index % 4) * 0.25}s`,
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section
        className="relative isolate overflow-hidden py-16"
        style={{ backgroundColor: '#7c2d12' }}
      >
        {trendingBackgroundImage && (
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <img
              key={trendingBackgroundImage}
              src={trendingBackgroundImage}
              alt=""
              className="nexo-trending-background-slide h-full w-full object-cover"
            />
          </div>
        )}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(115deg,rgba(20,12,8,.84),rgba(35,20,10,.68)_52%,rgba(124,45,18,.66))]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-orange-300" />
              Trending Now
            </h2>
            <Link
              to="/shop?sort=popular"
              className="text-orange-200 flex items-center gap-1 hover:gap-2 transition"
            >
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {trendingProducts.slice(0, 8).map((product, index) => (
              <div
                key={product.id}
                className="nexo-trending-flip-card"
                style={{ animationDelay: `${(index % 4) * 0.65}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELLER CALL TO ACTION */}
      <section className="bg-gradient-to-br from-brand-orange/20 via-brand-light/30 to-white dark:from-brand-orange/30 dark:via-brand-dark/50 dark:to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Start Selling?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Join Nexoleolite, showcase your products, connect with buyers, and grow your business.
          </p>
          <button
            type="button"
            onClick={handleSellerClick}
            className="inline-flex items-center gap-2 bg-brand-orange text-white px-8 py-3 rounded-xl font-semibold hover:bg-orange-600 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Become a Seller <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* TRENDING PRODUCT 3D FLIP */}
      <style>{`
        @keyframes nexoTrendingBackgroundSlide {
          from { opacity: 0; transform: scale(1.07) translateX(4%); }
          to { opacity: 1; transform: scale(1) translateX(0); }
        }
        .nexo-trending-background-slide {
          animation: nexoTrendingBackgroundSlide 1.2s ease both;
        }
        @keyframes nexoTrendingProductFlip {
          0%, 12% { transform: perspective(1200px) rotateY(0deg); }
          22% { transform: perspective(1200px) rotateY(-12deg) translateY(-3px); }
          38% { transform: perspective(1200px) rotateY(180deg); }
          52% { transform: perspective(1200px) rotateY(360deg); }
          64%, 100% { transform: perspective(1200px) rotateY(360deg); }
        }
        .nexo-trending-flip-card {
          min-width: 0;
          transform-style: preserve-3d;
          backface-visibility: hidden;
          animation: nexoTrendingProductFlip 8.5s cubic-bezier(.45, .05, .25, 1) infinite;
          will-change: transform;
        }
        .nexo-trending-flip-card:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .nexo-trending-flip-card {
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      {/* MARKETPLACE SAFETY REMINDER */}
      <style>{`
        @keyframes nexoleoliteSafetyBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .nexoleolite-safety-bounce {
          animation: nexoleoliteSafetyBounce 2s ease-in-out infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .nexoleolite-safety-bounce {
            animation: none;
            will-change: auto;
          }
        }
      `}</style>
      <section className="py-10 sm:py-14 bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-orange-200 dark:border-orange-900/60 bg-white dark:bg-gray-800 shadow-lg nexoleolite-safety-bounce">
            <div className="absolute inset-y-0 left-0 w-1.5 bg-brand-orange" />
            <div className="flex flex-col md:flex-row md:items-center gap-5 p-6 sm:p-8">
              <div className="shrink-0 rounded-2xl bg-orange-100 dark:bg-orange-900/30 p-4 text-brand-orange">
                <Shield className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-600 dark:text-red-400 mb-2">
                  Stay alert • Shop safely
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  Your safety matters on Nexoleolite
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                  Buyers and sellers can chat directly to ask questions and discuss products. Be careful of fraud: never transfer money to unknown accounts, complete payments only through official Nexoleolite checkout, and never share your OTP or password.
                </p>
              </div>
              <Link
                to="/shop"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-3 font-semibold text-white hover:bg-orange-600 transition"
              >
                Shop Safely <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;
