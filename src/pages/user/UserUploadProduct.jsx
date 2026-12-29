import VariantBuilder from '../../components/site/VariantBuilder';
import Select from '../../components/ui/Select';
import PageSkeleton from '../../components/ui/PageSkeleton';
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productsService } from '../../services/products';
import {
  Upload,
  X,
  Video,
  Image,
  Loader2,
  Plus,
  Tag,
  Calendar,
  Percent,
} from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import {
  MIN_DESCRIPTION_WORDS,
  countWords,
  PRODUCT_CATEGORIES,
  conditions,
} from './UserUploadProduct.parts';

const UserUploadProduct = () => {
  const navigate = useNavigate();
  const { id: productId } = useParams();
  const isEditMode = Boolean(productId);
  const [loadingProduct, setLoadingProduct] = useState(Boolean(productId));
  const [existingImages, setExistingImages] = useState([]);
  const [removeExistingVideo, setRemoveExistingVideo] = useState(false);

  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  const [price, setPrice] = useState('');

  const [mainCategory, setMainCategory] = useState('');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [categoryError, setCategoryError] = useState('');

  const [condition, setCondition] = useState('new');
  const [stockQty, setStockQty] = useState(1);
  const [variants, setVariants] = useState([]);
  const hadVariants = useRef(false);
  const variantStock = variants.reduce((sum, v) => sum + (Number(v.stock_qty) || 0), 0);

  useEffect(() => {
    if (!productId) return;
    api.get(`/products/${productId}/variants`).then(({ data }) => {
      hadVariants.current = data.length > 0;
      setVariants(data.map((v) => ({ ...v, price: v.price ?? '' })));
    }).catch(() => {});
  }, [productId]);
  const [brand, setBrand] = useState('');
  const [images, setImages] = useState([]);
  const [video, setVideo] = useState(null);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [videoPreview, setVideoPreview] = useState(null);
  const [uploadType, setUploadType] = useState('photo');

  const [promotionEnabled, setPromotionEnabled] = useState(false);
  const [promotionName, setPromotionName] = useState('');
  const [discountPercent, setDiscountPercent] = useState('');
  const [promotionStartAt, setPromotionStartAt] = useState('');
  const [promotionEndAt, setPromotionEndAt] = useState('');

  const videoInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const mainCategoryInputRef = useRef(null);
  const categoryInputRef = useRef(null);
  const subcategoryInputRef = useRef(null);
  const descriptionInputRef = useRef(null);

  useEffect(() => {
    if (!productId) return undefined;

    let cancelled = false;

    const toDateTimeLocal = (value) => {
      if (!value) return '';
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '';
      const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
      return local.toISOString().slice(0, 16);
    };

    const loadProduct = async () => {
      setLoadingProduct(true);
      try {
        const response = await productsService.getProduct(productId);
        const product = response?.product || response?.data || response;
        if (!product || !product.id) throw new Error('Product details could not be loaded.');
        if (cancelled) return;

        setTitle(product.title || '');
        setDescription(product.description || '');
        setPrice(String(product.price ?? ''));
        setMainCategory(product.main_category || '');
        setCategory(product.category || '');
        setSubcategory(product.subcategory || '');
        setCondition(product.condition || 'new');
        setStockQty(product.stock_qty ?? 1);
        setBrand(product.brand || '');

        const savedImages = Array.isArray(product.images)
          ? product.images.filter((url) => typeof url === 'string' && url.trim())
          : [];
        setExistingImages(savedImages);

        const savedVideos = Array.isArray(product.videos) ? product.videos : [];
        const savedVideo = savedVideos.find((item) => typeof item === 'string' && item.trim());
        if (savedVideo) {
          setVideoPreview(savedVideo);
          setUploadType('video');
        } else {
          setVideoPreview(null);
          setUploadType('photo');
        }

        const promotionActive = Boolean(product.promotion_is_active);
        setPromotionEnabled(promotionActive);
        setPromotionName(product.promotion_name || '');
        setDiscountPercent(product.discount_percent != null ? String(product.discount_percent) : '');
        setPromotionStartAt(toDateTimeLocal(product.promotion_start_at));
        setPromotionEndAt(toDateTimeLocal(product.promotion_end_at));
      } catch (error) {
        console.error('Load product error:', error);
        toast.error(error?.response?.data?.detail || error.message || 'Unable to load this product.');
        navigate('/dashboard/listings');
      } finally {
        if (!cancelled) setLoadingProduct(false);
      }
    };

    loadProduct();
    return () => { cancelled = true; };
  }, [productId, navigate]);

  useEffect(() => () => {
    imagePreviews.forEach((preview) => URL.revokeObjectURL(preview));
    if (videoPreview && videoPreview.startsWith('blob:')) URL.revokeObjectURL(videoPreview);
  }, []);

  const availableCategories = mainCategory
    ? Object.keys(PRODUCT_CATEGORIES[mainCategory] || {})
    : [];

  const availableSubcategories =
    mainCategory && category
      ? PRODUCT_CATEGORIES[mainCategory]?.[category] || []
      : [];

  const wordCount = countWords(description);
  const descriptionLongEnough = wordCount >= MIN_DESCRIPTION_WORDS;

  const numericPrice = Number(price);
  const numericDiscount = Number(discountPercent);

  const validDiscount =
    Number.isInteger(numericDiscount) &&
    numericDiscount >= 1 &&
    numericDiscount <= 99;

  const estimatedDiscountedPrice =
    Number.isFinite(numericPrice) &&
    numericPrice > 0 &&
    validDiscount
      ? Math.round(numericPrice * (100 - numericDiscount) / 100)
      : null;

  const handleMainCategoryChange = (value) => {
    setMainCategory(value);
    setCategory('');
    setSubcategory('');
    setCategoryError('');
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    setSubcategory('');
    setCategoryError('');
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);

    if (existingImages.length + images.length + files.length > 5) {
      toast.error('Maximum 5 images allowed');
      e.target.value = '';
      return;
    }

    const validFiles = files.filter((file) =>
      file.type.startsWith('image/')
    );

    if (validFiles.length !== files.length) {
      toast.error('Please select valid image files');
    }

    setImages((previous) => [...previous, ...validFiles]);

    const newPreviews = validFiles.map((file) =>
      URL.createObjectURL(file)
    );

    setImagePreviews((previous) => [
      ...previous,
      ...newPreviews,
    ]);

    e.target.value = '';
  };

  const handleVideoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 100 * 1024 * 1024) {
      toast.error('Video must be less than 100MB');
      e.target.value = '';
      return;
    }

    if (!file.type.startsWith('video/')) {
      toast.error('Please select a valid video file');
      e.target.value = '';
      return;
    }

    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
    }

    setVideo(file);
    setRemoveExistingVideo(false);
    setVideoPreview(URL.createObjectURL(file));
    e.target.value = '';
  };

  const removeImage = (index, isExisting = false) => {
    if (isExisting) {
      setExistingImages((previous) => previous.filter((_, i) => i !== index));
      return;
    }

    const previewToRemove = imagePreviews[index];

    if (previewToRemove) {
      URL.revokeObjectURL(previewToRemove);
    }

    setImages((previous) =>
      previous.filter((_, i) => i !== index)
    );

    setImagePreviews((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const removeVideo = () => {
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
    }

    setVideo(null);
    setVideoPreview(null);
    if (isEditMode) setRemoveExistingVideo(true);

    if (videoInputRef.current) {
      videoInputRef.current.value = '';
    }
  };

  const handleDescriptionChange = (e) => {
    const value = e.target.value;
    setDescription(value);

    if (
      descriptionError &&
      countWords(value) >= MIN_DESCRIPTION_WORDS
    ) {
      setDescriptionError('');
    }
  };

  const validatePromotion = () => {
    if (!promotionEnabled) return true;

    if (!validDiscount) {
      toast.error('Discount must be a whole number between 1 and 99');
      return false;
    }

    if (
      promotionStartAt &&
      promotionEndAt &&
      new Date(promotionStartAt).getTime() >=
        new Date(promotionEndAt).getTime()
    ) {
      toast.error('Promotion end date must be after its start date');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!title.trim()) {
      toast.error('Please enter a product title');
      return;
    }

    if (!descriptionLongEnough) {
      const message =
        `Description must be at least ${MIN_DESCRIPTION_WORDS} words. ` +
        `You have written ${wordCount}.`;

      setDescriptionError(message);
      toast.error(message);
      descriptionInputRef.current?.focus();
      return;
    }

    if (
      !price ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      toast.error('Please enter a valid price');
      return;
    }

    if (!mainCategory) {
      const message = 'Please select a main category.';
      setCategoryError(message);
      toast.error(message);
      mainCategoryInputRef.current?.focus();
      return;
    }

    if (!category) {
      const message = 'Please select a category.';
      setCategoryError(message);
      toast.error(message);
      categoryInputRef.current?.focus();
      return;
    }

    if (!subcategory) {
      const message = 'Please select a subcategory.';
      setCategoryError(message);
      toast.error(message);
      subcategoryInputRef.current?.focus();
      return;
    }

    if (
      !Number.isInteger(Number(stockQty)) ||
      Number(stockQty) < 1
    ) {
      toast.error('Please enter a stock quantity of at least 1');
      return;
    }

    if (existingImages.length + images.length === 0 && !video && !(isEditMode && videoPreview && !removeExistingVideo)) {
      toast.error('Please add at least one photo or a video');
      return;
    }

    if (!validatePromotion()) return;

    setLoading(true);

    const formData = new FormData();

    formData.append('title', title.trim());
    formData.append('description', description.trim());
    formData.append('price', String(numericPrice));

    formData.append('main_category', mainCategory);
    formData.append('category', category);
    formData.append('subcategory', subcategory);

    formData.append('condition', condition);
    formData.append('stock_qty', String(variants.length ? variantStock : Number(stockQty)));

    formData.append('brand', brand.trim());

    if (isEditMode) {
      formData.append('existing_images', JSON.stringify(existingImages));
    }

    images.forEach((image) => {
      formData.append('images', image);
    });

    /* With photos present, the video is sent afterwards and processed in the background. */
    const videoLater = video && (images.length > 0 || existingImages.length > 0);
    if (video && !videoLater) {
      formData.append('video', video);
    }

    if (isEditMode) {
      formData.append('remove_video', removeExistingVideo ? 'true' : 'false');
    }

    formData.append(
      'promotion_is_active',
      promotionEnabled ? 'true' : 'false'
    );

    formData.append('promotion_name', promotionName.trim());
    if (promotionEnabled) {
      formData.append('discount_percent', String(numericDiscount));
    }

    if (promotionEnabled && promotionStartAt) {
      formData.append(
        'promotion_start_at',
        new Date(promotionStartAt).toISOString()
      );
    }
    if (promotionEnabled && promotionEndAt) {
      formData.append(
        'promotion_end_at',
        new Date(promotionEndAt).toISOString()
      );
    }

    const toastId = toast.loading(isEditMode ? 'Saving product changes...' : 'Uploading product...');

    try {
      const response = isEditMode
        ? await productsService.updateProduct(productId, formData)
        : await productsService.createProduct(formData, {
            timeout: 180000,
            onUploadProgress: (event) => {
              if (!event.total) return;
              const percent = Math.min(
                100,
                Math.round((event.loaded * 100) / event.total)
              );
              setUploadProgress(percent);
            },
          });

      if (variants.length || hadVariants.current) {
        const savedId = isEditMode ? productId : response?.product_id;
        await api.put(`/products/${savedId}/variants`, {
          variants: variants.map((v) => ({ id: v.id || null, sku: v.sku, name: v.name, stock_qty: Number(v.stock_qty) || 0, price: v.price === '' ? null : Number(v.price) })),
        }).catch((error) => toast.error(`Product saved, but sizes and colours failed: ${getErrorMessage(error)}. Add them from My Listings.`));
      }

      if (videoLater) {
        const savedId = isEditMode ? productId : response?.product_id;
        const media = new FormData();
        media.append('video', video);
        await api.post(`/products/${savedId}/video`, media)
          .catch((error) => toast.error(`Product saved, but the video failed: ${getErrorMessage(error)}`));
      }

      toast.success(
        response?.message || (isEditMode ? 'Product updated successfully' : 'Your product was uploaded successfully and submitted for approval.'),
        { id: toastId, duration: 5000 }
      );

      if (!isEditMode) {
        imagePreviews.forEach((preview) => URL.revokeObjectURL(preview));
        if (videoPreview?.startsWith('blob:')) {
          URL.revokeObjectURL(videoPreview);
        }

        setTitle('');
        setDescription('');
        setDescriptionError('');
        setPrice('');
        setMainCategory('');
        setCategory('');
        setSubcategory('');
        setCategoryError('');
        setCondition('new');
        setStockQty(1);
        setVariants([]);
        setBrand('');
        setImages([]);
        setVideo(null);
        setImagePreviews([]);
        setVideoPreview(null);
        setUploadType('photo');
        setExistingImages([]);
        setRemoveExistingVideo(false);
        setPromotionEnabled(false);
        setPromotionName('');
        setDiscountPercent('');
        setPromotionStartAt('');
        setPromotionEndAt('');

        if (imageInputRef.current) imageInputRef.current.value = '';
        if (videoInputRef.current) videoInputRef.current.value = '';
      }

      setTimeout(() => {
        navigate('/dashboard/listings', { replace: true });
      }, 1200);
    } catch (error) {
      console.error('Upload error:', error);

      const detail = error?.response?.data?.detail;

      const timedOut = error?.code === 'ECONNABORTED' || /timeout/i.test(error?.message || '');
      const message = timedOut
        ? 'The server is taking longer than expected. Check My Listings before trying again, because the product may already have been saved.'
        : Array.isArray(detail)
          ? detail.map((item) => item.msg).filter(Boolean).join(', ')
          : typeof detail === 'string'
            ? detail
            : (isEditMode ? 'Update failed. Please check your information and try again.' : 'Upload failed. Please check your information and try again.');

      toast.error(message, { id: toastId, duration: 8000 });
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  if (loadingProduct) {
    return <PageSkeleton />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {isEditMode ? 'Edit Product' : 'Create New Product'}
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {isEditMode ? 'Update your product details, photos and video' : 'Share your product with the community'}
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          noValidate
        >
          {/* Upload Type Selection */}
          <div className="flex gap-3 p-1 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <button
              type="button"
              onClick={() => setUploadType('photo')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition ${
                uploadType === 'photo'
                  ? 'bg-brand-orange text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 dark:text-white'
              }`}
            >
              <Image className="h-5 w-5" />
              <span>Photos</span>
            </button>

            <button
              type="button"
              onClick={() => setUploadType('video')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition ${
                uploadType === 'video'
                  ? 'bg-brand-orange text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 dark:text-white'
              }`}
            >
              <Video className="h-5 w-5" />
              <span>Video</span>
            </button>
          </div>

          {/* Title */}
          <div>
            <label
              htmlFor="product-title"
              className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
            >
              Product title <span className="text-rose-400">*</span>
            </label>

            <input
              id="product-title"
              type="text"
              placeholder="Product title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
              maxLength={100}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="product-description"
              className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
            >
              Description <span className="text-rose-400">*</span>
            </label>

            <textarea
              id="product-description"
              ref={descriptionInputRef}
              placeholder="Describe your product in at least 20 words..."
              value={description}
              onChange={handleDescriptionChange}
              rows={4}
              aria-invalid={Boolean(descriptionError)}
              aria-describedby="product-description-help"
              className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange ${
                descriptionError
                  ? 'border-rose-500'
                  : 'border-gray-300 dark:border-gray-700'
              }`}
            />

            <div
              id="product-description-help"
              className="mt-2 flex items-start justify-between gap-3"
            >
              {descriptionError ? (
                <p role="alert" className="text-sm text-rose-400">
                  {descriptionError}
                </p>
              ) : (
                <p className="text-xs text-gray-500">
                  Include details like size, color, features, and condition.
                </p>
              )}

              <span
                className={`text-xs shrink-0 ${
                  descriptionLongEnough
                    ? 'text-emerald-400'
                    : 'text-gray-500'
                }`}
              >
                {wordCount}/{MIN_DESCRIPTION_WORDS} words
              </span>
            </div>
          </div>

          {/* Price */}
          <div>
            <label
              htmlFor="product-price"
              className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
            >
              Price (₦) <span className="text-rose-400">*</span>
            </label>

            <input
              id="product-price"
              type="number"
              min="0.01"
              step="any"
              placeholder="Price (₦)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
              required
            />
          </div>

          {/* Three-Level Category Selection */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl space-y-4">
            <div>
              <h2 className="text-gray-900 dark:text-white font-semibold">
                Product Category
                <span className="text-rose-400"> *</span>
              </h2>

              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Choose the correct category to help customers find your product.
              </p>
            </div>

            {/* Main Category */}
            <div>
              <label
                htmlFor="main-category"
                className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
              >
                1. Main Category
              </label>

              <Select
                id="main-category"
                ref={mainCategoryInputRef}
                value={mainCategory}
                onChange={(e) => handleMainCategoryChange(e.target.value)}
                aria-invalid={Boolean(categoryError && !mainCategory)}
                className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange ${
                  categoryError && !mainCategory
                    ? 'border-rose-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                required
              >
                <option value="">Select main category</option>

                {Object.keys(PRODUCT_CATEGORIES).map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="product-category"
                className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
              >
                2. Category
              </label>

              <Select
                id="product-category"
                ref={categoryInputRef}
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                disabled={!mainCategory}
                aria-invalid={Boolean(categoryError && mainCategory && !category)}
                className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange disabled:opacity-50 disabled:cursor-not-allowed ${
                  categoryError && mainCategory && !category
                    ? 'border-rose-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                required
              >
                <option value="">
                  {mainCategory
                    ? 'Select category'
                    : 'Select a main category first'}
                </option>

                {availableCategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </div>

            {/* Subcategory */}
            <div>
              <label
                htmlFor="product-subcategory"
                className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
              >
                3. Subcategory
              </label>

              <Select
                id="product-subcategory"
                ref={subcategoryInputRef}
                value={subcategory}
                onChange={(e) => {
                  setSubcategory(e.target.value);
                  setCategoryError('');
                }}
                disabled={!category}
                aria-invalid={Boolean(categoryError && category && !subcategory)}
                className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange disabled:opacity-50 disabled:cursor-not-allowed ${
                  categoryError && category && !subcategory
                    ? 'border-rose-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                required
              >
                <option value="">
                  {category
                    ? 'Select subcategory'
                    : 'Select a category first'}
                </option>

                {availableSubcategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </div>

            {categoryError && (
              <p role="alert" className="text-sm text-rose-400">
                {categoryError}
              </p>
            )}

            {/* Selected category preview */}
            {mainCategory && category && subcategory && (
              <div className="p-3 rounded-xl bg-brand-orange/10 border border-brand-orange/30">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Selected product classification
                </p>

                <p className="text-sm text-gray-900 dark:text-white font-medium">
                  {mainCategory}
                  <span className="text-brand-orange mx-2">›</span>
                  {category}
                  <span className="text-brand-orange mx-2">›</span>
                  {subcategory}
                </p>
              </div>
            )}
          </div>

          {/* Condition and Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                Condition
              </label>

              <div className="grid grid-cols-2 gap-2">
                {conditions.map((cond) => (
                  <button
                    key={cond.value}
                    type="button"
                    onClick={() => setCondition(cond.value)}
                    aria-pressed={condition === cond.value}
                    className={`py-2 rounded-lg text-sm transition ${
                      condition === cond.value
                        ? 'bg-brand-orange text-white'
                        : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 dark:text-white'
                    }`}
                  >
                    {cond.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="product-stock"
                className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
              >
                Stock quantity <span className="text-rose-400">*</span>
              </label>

              <input
                id="product-stock"
                type="number"
                min="1"
                step="1"
                placeholder="Stock Quantity"
                value={variants.length ? variantStock : stockQty}
                readOnly={variants.length > 0}
                onChange={(e) => setStockQty(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
                required
              />
            </div>
          </div>

          <VariantBuilder value={variants} onChange={setVariants} />

          {/* Brand */}
          <div>
            <label
              htmlFor="product-brand"
              className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
            >
              Brand (Optional)
            </label>

            <input
              id="product-brand"
              type="text"
              placeholder="Brand (Optional)"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
            />
          </div>

          {/* Promotion */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-3">
                <div className="p-2 rounded-xl bg-brand-orange/15">
                  <Tag className="h-5 w-5 text-brand-orange" />
                </div>

                <div>
                  <h2 className="text-gray-900 dark:text-white font-semibold">
                    Product Promotion
                  </h2>

                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Offer customers a discount on this product.
                  </p>
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-900 dark:text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={promotionEnabled}
                  onChange={(e) => setPromotionEnabled(e.target.checked)}
                  className="h-4 w-4 accent-orange-500"
                />
                Enable
              </label>
            </div>

            {promotionEnabled && (
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="promotion-name"
                    className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
                  >
                    Promotion name (Optional)
                  </label>

                  <input
                    id="promotion-name"
                    type="text"
                    maxLength={100}
                    placeholder="e.g. Black Friday Sale"
                    value={promotionName}
                    onChange={(e) => setPromotionName(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
                  />
                </div>

                <div>
                  <label
                    htmlFor="promotion-discount"
                    className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
                  >
                    Discount percentage (%)
                    <span className="text-rose-400"> *</span>
                  </label>

                  <div className="relative">
                    <input
                      id="promotion-discount"
                      type="number"
                      min="1"
                      max="99"
                      step="1"
                      placeholder="e.g. 20"
                      value={discountPercent}
                      onChange={(e) => setDiscountPercent(e.target.value)}
                      className="w-full px-4 py-3 pr-12 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
                      required
                    />

                    <Percent className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  </div>

                  <p className="text-xs text-gray-500 mt-1">
                    Enter a whole number between 1 and 99.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="promotion-start"
                      className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Start date (Optional)
                      </span>
                    </label>

                    <input
                      id="promotion-start"
                      type="datetime-local"
                      value={promotionStartAt}
                      onChange={(e) => setPromotionStartAt(e.target.value)}
                      className="w-full px-3 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="promotion-end"
                      className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        End date (Optional)
                      </span>
                    </label>

                    <input
                      id="promotion-end"
                      type="datetime-local"
                      value={promotionEndAt}
                      min={promotionStartAt || undefined}
                      onChange={(e) => setPromotionEndAt(e.target.value)}
                      className="w-full px-3 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange"
                    />
                  </div>
                </div>

                {estimatedDiscountedPrice !== null && (
                  <div className="p-3 rounded-xl bg-brand-orange/10 border border-brand-orange/30">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Estimated promotional price
                    </p>

                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-xl font-bold text-brand-orange">
                        ₦{estimatedDiscountedPrice.toLocaleString()}
                      </span>

                      <span className="text-sm text-gray-600 dark:text-gray-400 line-through">
                        ₦{numericPrice.toLocaleString()}
                      </span>

                      <span className="text-xs font-semibold text-emerald-400">
                        Save {numericDiscount}%
                      </span>
                    </div>
                  </div>
                )}

                <p className="text-xs text-gray-500">
                  Your original product price will remain unchanged.
                  The discount will apply automatically during its
                  scheduled promotion period.
                </p>
              </div>
            )}
          </div>

          {/* Photo Upload */}
          {uploadType === 'photo' && (
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                Photos (Max 5)
              </label>

              <div className="grid grid-cols-3 gap-3">
                {existingImages.map((preview, index) => (
                  <div key={`existing-${preview}`} className="relative aspect-square">
                    <img loading="lazy" decoding="async" src={preview} alt={`Existing product image ${index + 1}`} className="w-full h-full object-cover rounded-xl" />
                    <button type="button" onClick={() => removeImage(index, true)} aria-label={`Remove existing image ${index + 1}`} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 hover:bg-red-600">
                      <X className="h-3 w-3 text-white" />
                    </button>
                  </div>
                ))}

                {imagePreviews.map((preview, index) => (
                  <div
                    key={preview}
                    className="relative aspect-square"
                  >
                    <img loading="lazy" decoding="async"
                      src={preview}
                      alt={`Product preview ${index + 1}`}
                      className="w-full h-full object-cover rounded-xl"
                    />

                    <button
                      type="button"
                      onClick={() => removeImage(index, false)}
                      aria-label={`Remove image ${index + 1}`}
                      className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="h-3 w-3 text-white" />
                    </button>
                  </div>
                ))}

                {existingImages.length + imagePreviews.length < 5 && (
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="aspect-square border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl flex flex-col items-center justify-center hover:border-brand-orange transition"
                  >
                    <Plus className="h-8 w-8 text-gray-500" />

                    <span className="text-xs text-gray-500 mt-1">
                      Add Photo
                    </span>
                  </button>
                )}

                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              <p className="text-xs text-gray-500 mt-2">
                JPEG, PNG, WebP, GIF (Max 5MB each). {existingImages.length + imagePreviews.length}/5 selected
              </p>
            </div>
          )}

          {/* Video Upload */}
          {uploadType === 'video' && (
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                Product Video
              </label>

              {!videoPreview ? (
                <button
                  type="button"
                  onClick={() => videoInputRef.current?.click()}
                  className="w-full aspect-video border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl flex flex-col items-center justify-center hover:border-brand-orange transition"
                >
                  <Video className="h-12 w-12 text-gray-500" />

                  <span className="text-gray-500 mt-2">
                    Upload Video
                  </span>

                  <p className="text-xs text-gray-600 mt-1">
                    MP4, MOV, AVI, WEBM up to 100MB
                  </p>
                </button>
              ) : (
                <div className="relative">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full rounded-xl"
                  />

                  <button
                    type="button"
                    onClick={removeVideo}
                    aria-label="Remove video"
                    className="absolute top-2 right-2 bg-red-500 rounded-full p-1 hover:bg-red-600"
                  >
                    <X className="h-4 w-4 text-white" />
                  </button>
                </div>
              )}

              <input
                ref={videoInputRef}
                type="file"
                accept="video/mp4,video/quicktime,video/webm"
                onChange={handleVideoChange}
                className="hidden"
              />
            </div>
          )}

          {loading && !isEditMode && (
            <div className="space-y-2" aria-live="polite">
              <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                <span>{uploadProgress >= 100 ? 'Files sent. Finishing product submission...' : 'Uploading product files...'}</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full rounded-full bg-brand-orange transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500">Please keep this page open until the product is saved.</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-orange text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Upload className="h-5 w-5" />
            )}

            {loading ? (isEditMode ? 'Saving Changes...' : uploadProgress >= 100 ? 'Finishing Upload...' : `Uploading ${uploadProgress}%...`) : (isEditMode ? 'Save Changes' : 'Post Product')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserUploadProduct;
