import Select from '../../components/ui/Select';
import { optimized } from '../../lib/media';
import { API_URL } from '../../services/api';
 

import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';

import { Link, useSearchParams } from 'react-router-dom';

import {
  Heart,
  MessageCircle,
  Filter,
  Search,
  Grid,
  List,
  ChevronDown,
  Loader2,
  ShoppingBag,
  Eye,
  User,
  Zap,
} from 'lucide-react';

import { productsService } from '../../services/products';
import { useAuthStore } from '../../store/authStore';
import AdsCarousel from '../../components/common/AdsCarousel';
import toast from 'react-hot-toast';
import {
  PAGE_SIZE,
  getImageUrl,
  extractProducts,
  getProductId,
  getProductPrice,
  getDiscountedPrice,
  hasActiveDiscount,
  getComparablePrice,
  getProductSearchText,
  CATEGORY_IMAGES,
  getCategoryImage,
  CATEGORY_TAXONOMY,
  normalizeCategory,
  mainCategoryMatches,
  conditions,
} from './ShopPage.parts';

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const user = useAuthStore((state) => state.user);

  const initialProductType =
    searchParams.get('discounted') === 'true'
      ? 'discounted'
      : searchParams.get('promoted') === 'true' ||
        searchParams.get('boosted') === 'true'
        ? 'boosted'
        : 'all';

  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);

  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] =
    useState(initialSearch);

  const [productType, setProductType] =
    useState(initialProductType);

  const [filters, setFilters] = useState({
    mainCategory: searchParams.get('main_category') || '',
    category: searchParams.get('category') || '',
    subcategory: searchParams.get('subcategory') || '',
    minPrice: '',
    maxPrice: '',
    condition: '',
    sort: 'newest',
  });

  const [likedProducts, setLikedProducts] = useState(new Set());
  const [imageErrors, setImageErrors] = useState({});
  const [totalCount, setTotalCount] = useState(null);

  const latestRequestId = useRef(0);
  const lastQueryKey = useRef(null);

  const [categoryLevel, setCategoryLevel] = useState(
    searchParams.get('subcategory') && searchParams.get('main_category') && searchParams.get('category') ? 'subcategories' :
      searchParams.get('main_category') ? (searchParams.get('category') ? 'subcategories' : 'categories') : 'main'
  );
  const [categorySearch, setCategorySearch] = useState('');
  const categoryCarouselRef = useRef(null);
  const categoryCarouselPaused = useRef(false);
  const categoryDrag = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });

  useEffect(() => {
    if (categoryLevel !== 'main' || categorySearch) return undefined;
    const element = categoryCarouselRef.current;
    if (!element) return undefined;
    let frameId;
    let previousTime = 0;
    const speed = 72; // pixels per second; visible but comfortable continuous movement
    const animate = (time) => {
      if (!previousTime) previousTime = time;
      const elapsed = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      if (!categoryCarouselPaused.current && !categoryDrag.current.active) {
        const halfway = element.scrollWidth / 2;
        if (halfway > 0) {
          element.scrollLeft += speed * elapsed;
          if (element.scrollLeft >= halfway) element.scrollLeft -= halfway;
        }
      }
      frameId = window.requestAnimationFrame(animate);
    };
    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [categoryLevel, categorySearch]);

  useEffect(() => {
    if (categoryLevel !== 'main' || categorySearch) return undefined;
    const element = categoryCarouselRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-entering');
          void entry.target.offsetWidth;
          entry.target.classList.add('is-entering');
        } else {
          entry.target.classList.remove('is-entering');
        }
      });
    }, { root: element, threshold: 0.2 });

    element.querySelectorAll('[data-category-card="true"]').forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [categoryLevel, categorySearch]);

  const mainCategoryNames = Object.keys(CATEGORY_TAXONOMY);
  const selectedMain = CATEGORY_TAXONOMY[filters.mainCategory];
  const selectedCategorySubcategories = selectedMain?.categories?.[filters.category] || [];
  const visibleMainCategories = mainCategoryNames.filter((name) =>
    `${name} ${CATEGORY_TAXONOMY[name].description}`.toLowerCase().includes(categorySearch.toLowerCase())
  );
  const visibleCategories = Object.keys(selectedMain?.categories || {}).filter((name) =>
    name.toLowerCase().includes(categorySearch.toLowerCase())
  );
  const visibleSubcategories = selectedCategorySubcategories.filter((name) =>
    name.toLowerCase().includes(categorySearch.toLowerCase())
  );

  const chooseMainCategory = (name) => {
    setFilters((previous) => ({ ...previous, mainCategory: name, category: '', subcategory: '' }));
    setCategorySearch('');
    setCategoryLevel('categories');
  };

  const chooseCategory = (name) => {
    setFilters((previous) => ({ ...previous, category: name, subcategory: '' }));
    setCategorySearch('');
    setCategoryLevel('subcategories');
  };

  const chooseSubcategory = (name) => {
    setFilters((previous) => ({ ...previous, subcategory: name }));
    setCategorySearch('');
  };

  const viewAllAtCurrentLevel = () => {
    if (categoryLevel === 'main') {
      setFilters((previous) => ({ ...previous, mainCategory: '', category: '', subcategory: '' }));
    } else if (categoryLevel === 'categories') {
      setFilters((previous) => ({ ...previous, category: '', subcategory: '' }));
    } else {
      setFilters((previous) => ({ ...previous, subcategory: '' }));
    }
  };

  

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'popular', label: 'Most Popular' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const formatPrice = (price) => {
    const amount = Number(price);

    if (!Number.isFinite(amount)) {
      return 'Price unavailable';
    }

    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const loadProducts = useCallback(async () => {
    const requestId = ++latestRequestId.current;
    const requestedPage = page;

    if (requestedPage === 1) {
      setLoading(true);
      setLoadingMore(false);
    } else {
      setLoadingMore(true);
    }

    try {
      let fetchedProducts = [];
      let total = null;

      if (productType === 'discounted') {
        const response = await productsService.getProducts({ sort: 'newest', limit: 100 });
        const extracted = extractProducts(response);
        let filteredProducts = extracted.products.filter(hasActiveDiscount);

        if (filters.mainCategory) {
          filteredProducts = filteredProducts.filter((product) =>
            mainCategoryMatches(product, filters.mainCategory)
          );
        }
        if (filters.category) {
          filteredProducts = filteredProducts.filter((product) =>
            normalizeCategory(product.category) === normalizeCategory(filters.category)
          );
        }
        if (filters.subcategory) {
          filteredProducts = filteredProducts.filter((product) =>
            normalizeCategory(product.subcategory) === normalizeCategory(filters.subcategory)
          );
        }

        if (debouncedSearch) {
          filteredProducts = filteredProducts.filter((product) =>
            getProductSearchText(product).includes(debouncedSearch.toLowerCase())
          );
        }

        if (filters.minPrice !== '') {
          filteredProducts = filteredProducts.filter(
            (product) => getComparablePrice(product, true) >= Number(filters.minPrice)
          );
        }

        if (filters.maxPrice !== '') {
          filteredProducts = filteredProducts.filter(
            (product) => getComparablePrice(product, true) <= Number(filters.maxPrice)
          );
        }

        if (filters.condition) {
          filteredProducts = filteredProducts.filter(
            (product) =>
              String(product.condition || '').toLowerCase() ===
              filters.condition.toLowerCase()
          );
        }

        if (filters.sort === 'price_asc') {
          filteredProducts.sort(
            (a, b) => getComparablePrice(a, true) - getComparablePrice(b, true)
          );
        } else if (filters.sort === 'price_desc') {
          filteredProducts.sort(
            (a, b) => getComparablePrice(b, true) - getComparablePrice(a, true)
          );
        } else if (filters.sort === 'popular') {
          filteredProducts.sort((a, b) => {
            const popularityA = Number(a.views || 0) + Number(a.likes_count || 0) * 10;
            const popularityB = Number(b.views || 0) + Number(b.likes_count || 0) * 10;
            return popularityB - popularityA;
          });
        } else {
          filteredProducts.sort((a, b) =>
            new Date(b.created_at || 0).getTime() -
            new Date(a.created_at || 0).getTime()
          );
        }

        total = filteredProducts.length;
        const start = (requestedPage - 1) * PAGE_SIZE;
        fetchedProducts = filteredProducts.slice(start, start + PAGE_SIZE);

        if (requestId !== latestRequestId.current) return;
        setHasMore(start + fetchedProducts.length < total);
      } else if (productType === 'boosted') {
        const response =
          await productsService.getBoostedProducts();

        const extracted = extractProducts(response);

        let filteredProducts = extracted.products;

        const uniqueProducts = [];
        const seenIds = new Set();

        for (const product of filteredProducts) {
          const id = getProductId(product);

          if (id !== undefined && id !== null) {
            const key = String(id);

            if (seenIds.has(key)) continue;

            seenIds.add(key);
          }

          uniqueProducts.push(product);
        }

        filteredProducts = uniqueProducts;

        if (filters.mainCategory) {
          filteredProducts = filteredProducts.filter((product) =>
            mainCategoryMatches(product, filters.mainCategory)
          );
        }
        if (filters.category) {
          filteredProducts = filteredProducts.filter((product) =>
            normalizeCategory(product.category) === normalizeCategory(filters.category)
          );
        }
        if (filters.subcategory) {
          filteredProducts = filteredProducts.filter((product) =>
            normalizeCategory(product.subcategory) === normalizeCategory(filters.subcategory)
          );
        }

        if (debouncedSearch) {
          filteredProducts = filteredProducts.filter((product) =>
            getProductSearchText(product).includes(
              debouncedSearch.toLowerCase()
            )
          );
        }

        if (filters.minPrice !== '') {
          filteredProducts = filteredProducts.filter(
            (product) =>
              getProductPrice(product) >=
              Number(filters.minPrice)
          );
        }

        if (filters.maxPrice !== '') {
          filteredProducts = filteredProducts.filter(
            (product) =>
              getProductPrice(product) <=
              Number(filters.maxPrice)
          );
        }

        if (filters.condition) {
          filteredProducts = filteredProducts.filter(
            (product) =>
              String(product.condition || '').toLowerCase() ===
              filters.condition.toLowerCase()
          );
        }

        if (filters.sort === 'price_asc') {
          filteredProducts.sort(
            (a, b) =>
              getProductPrice(a) - getProductPrice(b)
          );
        } else if (filters.sort === 'price_desc') {
          filteredProducts.sort(
            (a, b) =>
              getProductPrice(b) - getProductPrice(a)
          );
        } else if (filters.sort === 'popular') {
          filteredProducts.sort((a, b) => {
            const popularityA =
              Number(a.views || 0) +
              Number(a.likes_count || 0) * 10;

            const popularityB =
              Number(b.views || 0) +
              Number(b.likes_count || 0) * 10;

            return popularityB - popularityA;
          });
        } else {
          filteredProducts.sort((a, b) => {
            const dateA = new Date(
              a.boosted_at || a.created_at || 0
            ).getTime();

            const dateB = new Date(
              b.boosted_at || b.created_at || 0
            ).getTime();

            return dateB - dateA;
          });
        }

        total = filteredProducts.length;

        const start = (requestedPage - 1) * PAGE_SIZE;

        fetchedProducts = filteredProducts.slice(
          start,
          start + PAGE_SIZE
        );

        if (requestId !== latestRequestId.current) return;

        setHasMore(start + fetchedProducts.length < total);
      } else {
        /*
         * NORMAL SHOP:
         * Do not send limit: 20.
         * Backend returns all matching approved products when limit omitted.
         */
        const params = {
          sort: filters.sort,
          limit: PAGE_SIZE,
          skip: (requestedPage - 1) * PAGE_SIZE,
        };

        if (filters.mainCategory) {
          params.main_category = filters.mainCategory;
        }

        if (filters.category) {
          params.category = filters.category;
        }

        if (filters.subcategory) {
          params.subcategory = filters.subcategory;
        }

        if (filters.minPrice !== '') {
          params.min_price = filters.minPrice;
        }

        if (filters.maxPrice !== '') {
          params.max_price = filters.maxPrice;
        }

        if (filters.condition) {
          params.condition = filters.condition;
        }

        if (debouncedSearch) {
          params.search = debouncedSearch;
        }

        const response =
          await productsService.getProducts(params);

        const extracted = extractProducts(response);

        fetchedProducts = extracted.products;

        total =
          extracted.total !== null
            ? extracted.total
            : fetchedProducts.length;

        if (requestId !== latestRequestId.current) return;

        setHasMore(fetchedProducts.length === PAGE_SIZE);
      }

      if (requestId !== latestRequestId.current) return;

      setProducts((previous) => {
        const base =
          requestedPage === 1 ? [] : previous;

        const existingIds = new Set(
          base
            .map(getProductId)
            .filter((id) => id !== undefined && id !== null)
            .map(String)
        );

        const uniqueNewProducts = fetchedProducts.filter(
          (product) => {
            const id = getProductId(product);

            if (id === undefined || id === null) {
              return true;
            }

            const key = String(id);

            if (existingIds.has(key)) return false;

            existingIds.add(key);
            return true;
          }
        );

        return [...base, ...uniqueNewProducts];
      });

      setTotalCount(total);
    } catch (error) {
      if (requestId !== latestRequestId.current) return;

      console.error('Failed to load products:', error);

      toast.error(
        error?.response?.data?.detail ||
          'Failed to load products'
      );
    } finally {
      if (requestId === latestRequestId.current) {
        setLoading(false);
        setLoadingMore(false);
        setInitialLoading(false);
      }
    }
  }, [page, filters, debouncedSearch, productType]);

  useEffect(() => {
    const queryKey = JSON.stringify({
      search: debouncedSearch,
      filters,
      productType,
    });

    if (lastQueryKey.current !== queryKey) {
      lastQueryKey.current = queryKey;

      if (page !== 1) {
        setPage(1);
        return;
      }
    }

    loadProducts();
  }, [
    page,
    filters,
    debouncedSearch,
    productType,
    loadProducts,
  ]);

  const handleLike = async (productId) => {
    if (!user) {
      toast.error('Please log in to like products');
      return;
    }

    const alreadyLiked = likedProducts.has(productId);

    try {
      if (alreadyLiked) {
        await productsService.unlikeProduct(productId);

        setLikedProducts((previous) => {
          const updated = new Set(previous);
          updated.delete(productId);
          return updated;
        });

        setProducts((previous) =>
          previous.map((product) =>
            getProductId(product) === productId
              ? {
                  ...product,
                  likes_count: Math.max(
                    0,
                    Number(product.likes_count || 0) - 1
                  ),
                }
              : product
          )
        );
      } else {
        await productsService.likeProduct(productId);

        setLikedProducts((previous) =>
          new Set([...previous, productId])
        );

        setProducts((previous) =>
          previous.map((product) =>
            getProductId(product) === productId
              ? {
                  ...product,
                  likes_count:
                    Number(product.likes_count || 0) + 1,
                }
              : product
          )
        );
      }
    } catch (error) {
      console.error('Failed to like or unlike product:', error);

      toast.error(
        error?.response?.data?.detail || 'Action failed'
      );
    }
  };

  const handleImageError = (productId) => {
    setImageErrors((previous) => ({
      ...previous,
      [productId]: true,
    }));
  };

  const resetFilters = () => {
    setFilters({
      mainCategory: '',
      category: '',
      subcategory: '',
      minPrice: '',
      maxPrice: '',
      condition: '',
      sort: 'newest',
    });

    setSearchQuery('');
    setDebouncedSearch('');
    setCategorySearch('');
    setCategoryLevel('main');
    setProductType((previous) =>
      previous === 'discounted' ? 'discounted' : 'all'
    );
  };

  const updateFilter = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  useEffect(() => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      const categoryParams = {
        main_category: filters.mainCategory,
        category: filters.category,
        subcategory: filters.subcategory,
      };

      Object.entries(categoryParams).forEach(([key, value]) => {
        if (value) next.set(key, value);
        else next.delete(key);
      });

      return next;
    }, { replace: true });
  }, [filters.mainCategory, filters.category, filters.subcategory, setSearchParams]);

  const applyFilters = () => {
    if (
      filters.minPrice !== '' &&
      Number(filters.minPrice) < 0
    ) {
      toast.error('Minimum price cannot be negative');
      return;
    }

    if (
      filters.maxPrice !== '' &&
      Number(filters.maxPrice) < 0
    ) {
      toast.error('Maximum price cannot be negative');
      return;
    }

    if (
      filters.minPrice !== '' &&
      filters.maxPrice !== '' &&
      Number(filters.minPrice) > Number(filters.maxPrice)
    ) {
      toast.error('Minimum price cannot exceed maximum price');
      return;
    }

    setShowFilters(false);
  };

  const handleScroll = useCallback(() => {
    if (
      (productType !== 'boosted' && productType !== 'discounted') ||
      loading ||
      loadingMore ||
      !hasMore
    ) {
      return;
    }

    const scrollTop =
      window.scrollY || document.documentElement.scrollTop;

    const scrollHeight =
      document.documentElement.scrollHeight;

    const clientHeight = window.innerHeight;

    if (scrollTop + clientHeight >= scrollHeight - 500) {
      setPage((previous) => previous + 1);
    }
  }, [productType, loading, loadingMore, hasMore]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  if (initialLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white dark:bg-black transition-colors">
        <Loader2 className="h-12 w-12 animate-spin text-brand-orange" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-black dark:text-white transition-colors duration-300">
      <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-black/95 backdrop-blur-sm transition-colors">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
            <div className="flex w-full items-center space-x-3 lg:w-auto">
              <h1 className="whitespace-nowrap bg-gradient-to-r from-brand-orange to-orange-500 bg-clip-text text-2xl font-bold text-transparent">
                {productType === 'discounted' ? 'Discount Deals' : 'Shop'}
              </h1>

              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`rounded-lg p-2 transition ${
                  viewMode === 'grid'
                    ? 'bg-brand-orange text-white'
                    : 'text-gray-500 dark:text-gray-400 hover:text-brand-orange'
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                className={`rounded-lg p-2 transition ${
                  viewMode === 'list'
                    ? 'bg-brand-orange text-white'
                    : 'text-gray-500 dark:text-gray-400 hover:text-brand-orange'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>

            <div className="w-full flex-1 lg:max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500 dark:text-gray-500" />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      setDebouncedSearch(searchQuery.trim());
                    }
                  }}
                  placeholder="Search products..."
                  aria-label="Search products"
                  className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 py-2 pl-10 pr-10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-colors"
                />

                {searchQuery.trim() !== debouncedSearch && (
                  <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-gray-500 dark:text-gray-500" />
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setShowFilters((previous) => !previous)
              }
              aria-expanded={showFilters}
              className="flex w-full items-center justify-center space-x-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 px-4 py-2 text-gray-700 dark:text-gray-200 transition hover:bg-gray-200 dark:hover:bg-gray-800 lg:w-auto"
            >
              <Filter className="h-5 w-5 text-brand-orange" />
              <span>Filters</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showFilters ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-4 transition-colors">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Product Type
                  </label>

                  <Select aria-label="Product Type"
                    value={productType}
                    onChange={(event) =>
                      setProductType(event.target.value)
                    }
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors"
                  >
                    <option value="all">All Products</option>
                    <option value="discounted">Discount Deals Only</option>
                    <option value="boosted">
                      Boosted Products Only
                    </option>
                  </Select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">Main Category</label>
                  <Select aria-label="Main Category" value={filters.mainCategory} onChange={(event) => setFilters((p) => ({ ...p, mainCategory: event.target.value, category: '', subcategory: '' }))} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors">
                    <option value="">All main categories</option>
                    {mainCategoryNames.map((name) => <option key={name} value={name}>{name}</option>)}
                  </Select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">Category</label>
                  <Select aria-label="Category" value={filters.category} disabled={!filters.mainCategory} onChange={(event) => setFilters((p) => ({ ...p, category: event.target.value, subcategory: '' }))} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
                    <option value="">All categories</option>
                    {Object.keys(selectedMain?.categories || {}).map((name) => <option key={name} value={name}>{name}</option>)}
                  </Select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">Subcategory</label>
                  <Select aria-label="Subcategory" value={filters.subcategory} disabled={!filters.category} onChange={(event) => updateFilter('subcategory', event.target.value)} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
                    <option value="">All subcategories</option>
                    {selectedCategorySubcategories.map((name) => <option key={name} value={name}>{name}</option>)}
                  </Select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Condition
                  </label>

                  <Select aria-label="Condition"
                    value={filters.condition}
                    onChange={(event) =>
                      updateFilter('condition', event.target.value)
                    }
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors"
                  >
                    {conditions.map((condition) => (
                      <option
                        key={condition.value}
                        value={condition.value}
                      >
                        {condition.label}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Minimum Price (₦)
                  </label>

                  <input aria-label="Minimum Price (₦)"
                    type="number"
                    min="0"
                    value={filters.minPrice}
                    onChange={(event) =>
                      updateFilter('minPrice', event.target.value)
                    }
                    placeholder="0"
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:border-brand-orange focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Maximum Price (₦)
                  </label>

                  <input aria-label="Maximum Price (₦)"
                    type="number"
                    min="0"
                    value={filters.maxPrice}
                    onChange={(event) =>
                      updateFilter('maxPrice', event.target.value)
                    }
                    placeholder="Any"
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:border-brand-orange focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Sort By
                  </label>

                  <Select aria-label="Sort By"
                    value={filters.sort}
                    onChange={(event) =>
                      updateFilter('sort', event.target.value)
                    }
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors"
                  >
                    {sortOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="mt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 text-gray-500 dark:text-gray-400 transition hover:text-gray-900 dark:hover:text-white"
                >
                  Reset All
                </button>

                <button
                  type="button"
                  onClick={applyFilters}
                  className="rounded-lg bg-brand-orange px-6 py-2 text-white transition hover:bg-orange-600"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <AdsCarousel />
      </div>

      {/* Three-level category explorer with animated slide navigation. */}
      <section className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-orange-50 via-white to-blue-50 p-4 shadow-sm dark:border-gray-800 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 sm:p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">Explore the marketplace</p>
              <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">Shop by category</h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Explore main categories, choose a category, then narrow down to exactly what you need.</p>
            </div>
            <button type="button" onClick={viewAllAtCurrentLevel} className="self-start rounded-full border border-brand-orange/40 px-4 py-2 text-sm font-semibold text-brand-orange transition hover:bg-brand-orange hover:text-white sm:self-auto">View all products</button>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
            <button type="button" onClick={() => { setCategoryLevel('main'); setCategorySearch(''); }} className={`rounded-full px-3 py-1.5 font-medium transition ${categoryLevel === 'main' ? 'bg-brand-orange text-white' : 'bg-white text-gray-600 hover:text-brand-orange dark:bg-gray-800 dark:text-gray-300'}`}>All categories</button>
            {filters.mainCategory && <>
              <span className="text-gray-500 dark:text-gray-400">/</span>
              <button type="button" onClick={() => { setCategoryLevel('categories'); setCategorySearch(''); setFilters((p) => ({ ...p, category: '', subcategory: '' })); }} className={`rounded-full px-3 py-1.5 font-medium transition ${categoryLevel === 'categories' ? 'bg-brand-orange text-white' : 'bg-white text-gray-600 hover:text-brand-orange dark:bg-gray-800 dark:text-gray-300'}`}>{filters.mainCategory}</button>
            </>}
            {filters.category && <>
              <span className="text-gray-500 dark:text-gray-400">/</span>
              <button type="button" onClick={() => { setCategoryLevel('subcategories'); setCategorySearch(''); setFilters((p) => ({ ...p, subcategory: '' })); }} className={`rounded-full px-3 py-1.5 font-medium transition ${categoryLevel === 'subcategories' ? 'bg-brand-orange text-white' : 'bg-white text-gray-600 hover:text-brand-orange dark:bg-gray-800 dark:text-gray-300'}`}>{filters.category}</button>
            </>}
            {filters.subcategory && <><span className="text-gray-500 dark:text-gray-400">/</span><span className="rounded-full bg-orange-100 px-3 py-1.5 font-semibold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">{filters.subcategory}</span></>}
          </div>

          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
              <input value={categorySearch} onChange={(event) => setCategorySearch(event.target.value)} placeholder="Find a category..." aria-label="Find a category" className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-900 outline-none transition focus:border-brand-orange dark:border-gray-700 dark:bg-gray-800 dark:text-white" />
            </div>
            <div className="flex items-center gap-2">
              {categoryLevel !== 'main' && <button type="button" onClick={() => { setCategorySearch(''); if (categoryLevel === 'subcategories') { setCategoryLevel('categories'); setFilters((p) => ({ ...p, category: '', subcategory: '' })); } else { setCategoryLevel('main'); setFilters((p) => ({ ...p, mainCategory: '', category: '', subcategory: '' })); } }} className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-brand-orange hover:text-brand-orange dark:border-gray-700 dark:text-gray-300">← Back</button>}
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{categoryLevel === 'main' ? `${mainCategoryNames.length} main categories` : categoryLevel === 'categories' ? `${visibleCategories.length} categories` : `${visibleSubcategories.length} subcategories`}</span>
            </div>
          </div>

          <div key={`${categoryLevel}-${filters.mainCategory}-${filters.category}`} className="animate-category-slide">
            {categoryLevel === 'main' && <div
              ref={categoryCarouselRef}
              className="category-horizontal-scroll flex touch-pan-x select-none gap-3 overflow-x-auto px-1 pb-4 sm:gap-4"
              onMouseEnter={() => { categoryCarouselPaused.current = true; }}
              onMouseLeave={() => { categoryCarouselPaused.current = false; categoryDrag.current.active = false; }}
              onTouchStart={() => { categoryCarouselPaused.current = true; }}
              onTouchEnd={() => { categoryCarouselPaused.current = false; }}
              onPointerDown={(event) => { if (event.pointerType === 'mouse') { categoryDrag.current = { active: true, startX: event.clientX, startScrollLeft: event.currentTarget.scrollLeft, moved: false }; } }}
              onPointerMove={(event) => { const drag = categoryDrag.current; if (!drag.active || event.pointerType !== 'mouse') return; const distance = event.clientX - drag.startX; if (Math.abs(distance) > 4) drag.moved = true; event.currentTarget.scrollLeft = drag.startScrollLeft - distance; }}
              onPointerUp={() => { categoryDrag.current.active = false; window.setTimeout(() => { categoryDrag.current.moved = false; }, 0); }}
              onPointerCancel={() => { categoryDrag.current.active = false; }}
              onClickCapture={(event) => { if (categoryDrag.current.moved) { event.preventDefault(); event.stopPropagation(); categoryDrag.current.moved = false; } }}
            >
              {[...visibleMainCategories, ...visibleMainCategories].map((name, index) => <button
                key={`${name}-${index}`}
                data-category-card="true"
                type="button"
                onClick={() => chooseMainCategory(name)}
                style={{ animationDelay: `${(index % Math.max(visibleMainCategories.length, 1)) * 100}ms` }}
                className="group category-bounce-card relative h-36 w-[min(42vw,220px)] min-w-[150px] shrink-0 snap-start overflow-hidden rounded-xl border border-gray-200 bg-gray-200 text-left shadow-md transition duration-300 hover:-translate-y-2 hover:border-brand-orange hover:shadow-xl dark:border-gray-700 sm:h-52 sm:w-52 sm:rounded-2xl"
              >
                <img
                  src={optimized(getCategoryImage(name))}
                  alt={`${name} category`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = CATEGORY_IMAGES['Other']; }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <span className="absolute left-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg border border-white/30 bg-black/35 text-lg shadow-lg backdrop-blur-sm sm:left-3 sm:top-3 sm:h-10 sm:w-10 sm:rounded-xl sm:text-2xl">{CATEGORY_TAXONOMY[name].icon}</span>
                <span className="absolute inset-x-2 bottom-2 text-left sm:inset-x-3 sm:bottom-3">
                  <span className="block text-xs font-bold leading-tight text-white drop-shadow sm:text-base sm:leading-snug">{name}</span>
                  <span className="mt-1 line-clamp-2 text-[10px] leading-snug text-white/85 sm:text-[11px]">{CATEGORY_TAXONOMY[name].description}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-white sm:text-xs">Explore <ChevronDown className="h-3 w-3 -rotate-90" /></span>
                </span>
              </button>)}
            </div>}

            {categoryLevel === 'categories' && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {visibleCategories.map((name) => <button key={name} type="button" onClick={() => chooseCategory(name)} className="group flex min-h-[76px] items-center justify-between rounded-xl border border-gray-200 bg-white p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-brand-orange hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-brand-orange"><span className="text-sm font-semibold text-gray-800 transition group-hover:text-brand-orange dark:text-gray-100">{name}</span><ChevronDown className="h-4 w-4 -rotate-90 text-gray-500 dark:text-gray-400 transition group-hover:translate-x-1 group-hover:text-brand-orange" /></button>)}
            </div>}

            {categoryLevel === 'subcategories' && <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {visibleSubcategories.map((name) => <button key={name} type="button" onClick={() => chooseSubcategory(name)} className={`rounded-xl border px-3 py-3 text-left text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:border-brand-orange hover:shadow-sm ${filters.subcategory === name ? 'border-brand-orange bg-orange-50 text-brand-orange dark:bg-orange-500/10' : 'border-gray-200 bg-white text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200'}`}>{name}</button>)}
            </div>}

            {((categoryLevel === 'main' && visibleMainCategories.length === 0) || (categoryLevel === 'categories' && visibleCategories.length === 0) || (categoryLevel === 'subcategories' && visibleSubcategories.length === 0)) && <p className="rounded-xl bg-white/70 py-8 text-center text-sm text-gray-500 dark:bg-gray-900/70 dark:text-gray-400">No matching categories found. Try another search.</p>}
          </div>

          {(filters.mainCategory || filters.category || filters.subcategory) && <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4 dark:border-gray-800">
            <p className="text-sm text-gray-600 dark:text-gray-400">Filtering by <span className="font-semibold text-gray-900 dark:text-white">{[filters.mainCategory, filters.category, filters.subcategory].filter(Boolean).join('  ›  ')}</span></p>
            <button type="button" onClick={() => { setFilters((p) => ({ ...p, mainCategory: '', category: '', subcategory: '' })); setCategoryLevel('main'); setCategorySearch(''); }} className="text-sm font-semibold text-brand-orange hover:underline">Clear category</button>
          </div>}
        </div>
        <style>{`
          @keyframes categorySlide {
            from { opacity: 0; transform: translateX(24px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes categoryBounce {
            0% { opacity: 0; transform: translateY(22px) scale(.94); }
            65% { opacity: 1; transform: translateY(-7px) scale(1.02); }
            82% { transform: translateY(3px) scale(.995); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-category-slide { animation: categorySlide .32s ease both; }
          .category-horizontal-scroll { scrollbar-width: thin; scrollbar-color: #f97316 transparent; cursor: grab; -webkit-overflow-scrolling: touch; }
          .category-horizontal-scroll:active { cursor: grabbing; }
          .category-horizontal-scroll::-webkit-scrollbar { height: 6px; }
          .category-horizontal-scroll::-webkit-scrollbar-thumb { background: #f97316; border-radius: 999px; }
          .category-bounce-card { opacity: 1; }
          .category-bounce-card.is-entering { animation: categoryBounce .75s cubic-bezier(.2,.8,.25,1) both; }
          .category-bounce-card:nth-child(2n).is-entering { animation-delay: .08s; }
          .category-bounce-card:nth-child(3n).is-entering { animation-delay: .16s; }
          .category-bounce-card:nth-child(4n).is-entering { animation-delay: .24s; }
          @media (prefers-reduced-motion: reduce) {
            .animate-category-slide, .category-bounce-card { animation: none; }
          }
        `}</style>
      </section>

      <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {productType === 'discounted' && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-50 dark:bg-red-500/10 p-4 transition-colors">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/15 text-red-500 font-bold">
              %
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Discount Deals
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Shop products with promotions that are active right now.
              </p>
            </div>
          </div>
        )}

        {productType === 'boosted' && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-orange-500/30 bg-orange-50 dark:bg-orange-500/10 p-4 transition-colors">
            <Zap className="h-6 w-6 shrink-0 text-brand-orange" />

            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Boosted Products
              </h2>

              <p className="text-sm text-gray-600 dark:text-gray-300">
                Browse currently available boosted listings.
              </p>
            </div>
          </div>
        )}

        {loading && products.length > 0 && (
          <div className="absolute inset-0 z-10 flex items-start justify-center bg-white/60 dark:bg-black/40 backdrop-blur-[2px] pt-16">
            <Loader2 className="h-8 w-8 animate-spin text-brand-orange" />
          </div>
        )}

        {loading && products.length === 0 ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-brand-orange" />
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center">
            <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-gray-500 dark:text-gray-600" />

            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              {productType === 'discounted'
                ? 'No active discount deals found'
                : productType === 'boosted'
                  ? 'No boosted products found'
                  : 'No products found'}
            </h3>

            <p className="text-gray-500 dark:text-gray-400">
              {productType === 'discounted'
                ? 'There are no currently active discounts matching your filters.'
                : productType === 'boosted'
                  ? 'No boosted products match your current filters.'
                  : 'Try another search term or adjust your filters.'}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-brand-orange px-5 py-2 text-white hover:bg-orange-600 transition"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Showing {products.length} of{' '}
              {totalCount ?? products.length} products
            </p>

            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
                  : 'space-y-4'
              }
            >
              {products.map((product) => {
                const productId = getProductId(product);

                const imagePath = Array.isArray(product.images)
                  ? product.images[0]
                  : product.image_url || product.image || null;

                const displayImage = imageErrors[productId]
                  ? null
                  : getImageUrl(imagePath);

                const sellerName =
                  product.seller_name || 'Seller';

                const sellerId = product.seller_id;

                return (
                  <article
                    key={productId}
                    className="group min-w-0"
                  >
                    {viewMode === 'grid' ? (
                      <div className="relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm transition-colors">
                        <Link
                          to={`/product/${productId}`}
                          className="block h-full w-full"
                        >
                          {displayImage ? (
                            <img
                              src={optimized(displayImage)}
                              alt={product.title || 'Product'}
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                              loading="lazy"
                              onError={() =>
                                handleImageError(productId)
                              }
                            />
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center text-gray-500 dark:text-gray-400">
                              <ShoppingBag className="mb-2 h-10 w-10" />
                              <span className="text-xs">
                                No image available
                              </span>
                            </div>
                          )}
                        </Link>

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                          <div className="absolute bottom-0 left-0 right-0 p-3">
                            <Link
                              to={`/product/${productId}`}
                              className="pointer-events-auto"
                            >
                              <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-white">
                                {product.title}
                              </h3>

                              {productType === 'discounted' && hasActiveDiscount(product) ? (
                                <div className="flex flex-wrap items-baseline gap-2">
                                  <p className="text-sm font-bold text-brand-orange">
                                    {formatPrice(getDiscountedPrice(product))}
                                  </p>
                                  <p className="text-xs text-gray-300 line-through">
                                    {formatPrice(product.regular_price ?? product.price)}
                                  </p>
                                  <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                    {product.discount_percent}% OFF
                                  </span>
                                </div>
                              ) : (
                                <p className="text-sm font-bold text-brand-orange">
                                  {formatPrice(product.price)}
                                </p>
                              )}
                            </Link>

                            <div className="pointer-events-auto mt-2 flex items-center space-x-3">
                              <button
                                type="button"
                                onClick={() =>
                                  handleLike(productId)
                                }
                                aria-label="Like product"
                                className="flex items-center space-x-1 text-white transition hover:text-red-500"
                              >
                                <Heart
                                  className={`h-4 w-4 ${
                                    likedProducts.has(productId)
                                      ? 'fill-red-500 text-red-500'
                                      : ''
                                  }`}
                                />

                                <span className="text-xs">
                                  {product.likes_count || 0}
                                </span>
                              </button>

                              <Link aria-label="Messages"
                                to={`/product/${productId}#comments`}
                                className="flex items-center space-x-1 text-white transition hover:text-brand-orange"
                              >
                                <MessageCircle className="h-4 w-4" />

                                <span className="text-xs">
                                  {product.comments_count || 0}
                                </span>
                              </Link>
                            </div>
                          </div>
                        </div>

                        {productType === 'boosted' && (
                          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-brand-orange px-2 py-1 text-xs font-semibold text-white shadow-sm">
                            <Zap className="h-3 w-3" />
                            Boosted
                          </span>
                        )}

                        {sellerId && (
                          <Link
                            to={`/profile/${sellerId}`}
                            className="absolute right-2 top-2 flex max-w-[85%] items-center space-x-1 truncate rounded-full bg-black/60 px-2 py-1 backdrop-blur-sm"
                          >
                            <User className="h-3 w-3 shrink-0 text-white" />

                            <span className="truncate text-xs text-white">
                              {sellerName}
                            </span>
                          </Link>
                        )}

                        {product.condition &&
                          product.condition !== 'new' && (
                            <div className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-1">
                              <span className="text-xs capitalize text-white">
                                {product.condition.replace('_', ' ')}
                              </span>
                            </div>
                          )}
                      </div>
                    ) : (
                      <div className="flex gap-4 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm transition hover:bg-gray-50 dark:hover:bg-gray-800">
                        <Link
                          to={`/product/${productId}`}
                          className="h-24 w-24 shrink-0 sm:h-32 sm:w-32"
                        >
                          {displayImage ? (
                            <img
                              src={optimized(displayImage)}
                              alt={product.title || 'Product'}
                              className="h-full w-full rounded-lg object-cover"
                              loading="lazy"
                              onError={() =>
                                handleImageError(productId)
                              }
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500">
                              <ShoppingBag className="h-8 w-8" />
                            </div>
                          )}
                        </Link>

                        <div className="min-w-0 flex-1">
                          <Link to={`/product/${productId}`}>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {product.title}
                            </h3>

                            {productType === 'discounted' && hasActiveDiscount(product) ? (
                              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                                <p className="font-bold text-brand-orange">
                                  {formatPrice(getDiscountedPrice(product))}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 line-through">
                                  {formatPrice(product.regular_price ?? product.price)}
                                </p>
                                <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  {product.discount_percent}% OFF
                                </span>
                              </div>
                            ) : (
                              <p className="mt-1 font-bold text-brand-orange">
                                {formatPrice(product.price)}
                              </p>
                            )}
                          </Link>

                          {productType === 'boosted' && (
                            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-orange-100 dark:bg-orange-500/15 px-2 py-1 text-xs text-brand-orange">
                              <Zap className="h-3 w-3" />
                              Boosted
                            </span>
                          )}

                          <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                            {product.description || ''}
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-4 text-gray-500 dark:text-gray-400">
                            <button aria-label="Wishlist"
                              type="button"
                              onClick={() =>
                                handleLike(productId)
                              }
                              className="flex items-center gap-1 hover:text-red-500"
                            >
                              <Heart
                                className={`h-3 w-3 ${
                                  likedProducts.has(productId)
                                    ? 'fill-red-500 text-red-500'
                                    : ''
                                }`}
                              />

                              <span className="text-xs">
                                {product.likes_count || 0}
                              </span>
                            </button>

                            <Link aria-label="Messages"
                              to={`/product/${productId}#comments`}
                              className="flex items-center gap-1 hover:text-brand-orange"
                            >
                              <MessageCircle className="h-3 w-3" />

                              <span className="text-xs">
                                {product.comments_count || 0}
                              </span>
                            </Link>

                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />

                              <span className="text-xs">
                                {product.views || 0}
                              </span>
                            </span>
                          </div>

                          <div className="mt-2 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                            <User className="h-3 w-3" />
                            <span>By {sellerName}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </>
        )}

        {loadingMore && (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-brand-orange" />
          </div>
        )}

        {!hasMore && products.length > 0 && !loading && (
          <div className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
            You've reached the end
          </div>
        )}
      </main>
    </div>
  );
};

export default ShopPage;
