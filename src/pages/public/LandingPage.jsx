import { optimized } from '../../lib/media';
import {
  categoryImages,
  PRODUCT_CATEGORIES,
  fallbackHeroBackgroundImages,
} from './LandingPage.parts';
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  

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

import AwardSection from '../../components/awards/AwardSection';

const LandingPage = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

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

  const [premiumSellers, setPremiumSellers] = useState([]);
  const [premiumSellersLoading, setPremiumSellersLoading] = useState(true);
  const [premiumSellerProducts, setPremiumSellerProducts] = useState({});
  const premiumCarouselRef = useRef(null);
  const premiumActiveIndexRef = useRef(0);
  const touchStartXRef = useRef(null);
  const [premiumActiveIndex, setPremiumActiveIndex] = useState(0);
  const [premiumCarouselPaused, setPremiumCarouselPaused] = useState(false);

  const [sellerSearchQuery, setSellerSearchQuery] = useState('');
  const [sellerSearchResults, setSellerSearchResults] = useState([]);
  const [sellerSearchLoading, setSellerSearchLoading] = useState(false);
  const [sellerSearchError, setSellerSearchError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMainCategory, setSelectedMainCategory] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [categoryLevel, setCategoryLevel] = useState('main');
  const [activeMainCategory, setActiveMainCategory] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  /* Typed straight into the input: animating through state re-rendered the whole page many times a second. */
  const searchInput = useRef(null);
  const setSearchPlaceholder = (text) => { if (searchInput.current) searchInput.current.placeholder = text; };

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

  useEffect(() => {
    if (premiumSellers.length <= 1 || premiumCarouselPaused) return undefined;

    const interval = setInterval(() => {
      const nextIndex =
        (premiumActiveIndexRef.current + 1) % premiumSellers.length;

      goToPremiumSeller(nextIndex);
    }, 4500);

    return () => clearInterval(interval);
  }, [premiumSellers.length, premiumCarouselPaused]);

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

      trendingPool.forEach((product) => {
        if (mixedTrending.length < 8 && !mixedTrending.some((item) => item.id === product.id)) {
          mixedTrending.push(product);
        }
      });

      setFeaturedProducts(featured);
      setPromotedProducts(promoted);
      setDiscountProducts(activeDiscounts);
      setTrendingProducts(mixedTrending);
      setNewArrivals(newest);
      setLoading(false);
    };

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, []);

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

  const handleSellerClick = () => {
    if (isAuthenticated || user) {
      navigate('/dashboard/listings');
    } else {
      navigate('/signup');
    }
  };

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
      'NexoLeolite User'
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
      <div className="max-w-7xl mx-auto p-4 space-y-4" role="status" aria-label="Loading">
        <div className="h-56 animate-pulse rounded-2xl bg-gray-200 dark:bg-gray-800" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }, (_, i) => <div key={i} className="h-48 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800" />)}
        </div>
      </div>
    );
  }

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

    const delta = event.clientX - drag.startX;
    const millisecondsPerDegree = drag.duration / 360;
    drag.animation.currentTime = drag.startTime - (delta * 0.55 * millisecondsPerDegree);
  };

  const handlePromotedPointerEnd = () => {
    const drag = promotedDragRef.current;
    if (!drag.active) return;
    drag.active = false;
    if (drag.animation) drag.animation.play();
    drag.animation = null;
  };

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
            const slideOffset = (index - heroImageIndex + heroBackgroundImages.length) % heroBackgroundImages.length;
            const translateX = slideOffset === 0 ? '0%' : slideOffset === heroBackgroundImages.length - 1 ? '-100%' : '100%';

            return (
              <img
                key={image}
                src={optimized(image)}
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
              Discover products, connect with sellers, and shop on NexoLeolite.
            </p>

            {/* PRODUCT SEARCH */}
            <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-2 flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center px-4">
                <Search className="h-5 w-5 text-gray-500 dark:text-gray-400 shrink-0" />
                <input
                  type="text"
                  ref={searchInput}
                  aria-label="Search products"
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
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=600&fit=crop&auto=format"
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
          fetchpriority="high"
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
            {activeMainCategory && <><ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400" /><button type="button" onClick={() => { setCategoryLevel('category'); setActiveCategory(null); }} className={`font-semibold ${categoryLevel === 'category' ? 'text-brand-orange' : 'text-gray-500 hover:text-brand-orange'}`}>{activeMainCategory.name}</button></>}
            {activeCategory && <><ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400" /><span className="font-semibold text-brand-orange">{activeCategory.name}</span></>}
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
                    src={optimized(category.images[categoryImageIndices[index] % category.images.length])}
                    alt={category.alt}
                    className="nexo-category-image-swim h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    style={{ animationDelay: `${(index % 6) * 0.32}s` }}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      const image = event.currentTarget;
                      const failed = Number(image.dataset.failedCount || 0);
                      const nextIndex = failed + 1;

                      if (nextIndex < category.images.length) {
                        image.dataset.failedCount = String(nextIndex);
                        image.src = category.images[nextIndex];
                        return;
                      }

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
        <section className="py-12 sm:py-16 bg-white dark:bg-gray-900" aria-label="NexoLeolite video showcase">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-7 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange mb-2">Watch and discover</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">NexoLeolite <span className="text-brand-orange">Video Showcase</span></h2>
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
                    aria-label={video.title || 'NexoLeolite showcase video'}
                  />
                  {video.title && <div className="px-4 py-3 text-sm font-semibold text-white">{video.title}</div>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <AwardSection />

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
              <img loading="lazy" decoding="async"
                key={promotedBackgroundImage}
                src={optimized(promotedBackgroundImage)}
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
                  Products sellers are promoting on NexoLeolite.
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
            <img loading="lazy" decoding="async"
              key={trendingBackgroundImage}
              src={optimized(trendingBackgroundImage)}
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
            Join NexoLeolite, showcase your products, connect with buyers, and grow your business.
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
                  Your safety matters on NexoLeolite
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                  Buyers and sellers can chat directly to ask questions and discuss products. Be careful of fraud: never transfer money to unknown accounts, complete payments only through official NexoLeolite checkout, and never share your OTP or password.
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
