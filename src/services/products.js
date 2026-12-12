
// import api from './api';

// export const productsService = {
//   // ─────────────────────────────────────────────────────────────
//   // PRODUCT CRUD
//   // ─────────────────────────────────────────────────────────────

//   async getProducts(params = {}) {
//     // Do not automatically limit the Shop to 20 products.
//     // If a limit is explicitly provided, respect it.
//     const hasExplicitLimit =
//       params.limit !== undefined &&
//       params.limit !== null &&
//       params.limit !== '';

//     const limit = hasExplicitLimit
//       ? Math.max(1, Math.min(1000, Number(params.limit) || 100))
//       : undefined;

//     // Compute skip safely.
//     let skip = 0;

//     if (
//       params.skip !== undefined &&
//       params.skip !== null &&
//       Number.isFinite(Number(params.skip))
//     ) {
//       skip = Math.max(0, Number(params.skip));
//     } else if (
//       Number.isFinite(Number(params.page)) &&
//       Number(params.page) > 0 &&
//       limit !== undefined
//     ) {
//       skip = (Number(params.page) - 1) * limit;
//     }

//     // Coerce numeric filter values safely.
//     const toNumber = (value) => {
//       if (
//         value === '' ||
//         value === null ||
//         value === undefined
//       ) {
//         return undefined;
//       }

//       const number = Number(value);

//       return Number.isFinite(number) && number >= 0
//         ? number
//         : undefined;
//     };

//     const minPrice = toNumber(
//       params.minPrice ?? params.min_price
//     );

//     const maxPrice = toNumber(
//       params.maxPrice ?? params.max_price
//     );

//     const searchValue = params.search ?? params.q;
//     const search = typeof searchValue === 'string'
//       ? searchValue.trim()
//       : '';

//     const backendParams = {
//       skip,
//       ...(limit !== undefined ? { limit } : {}),

//       ...(params.main_category
//         ? { main_category: params.main_category }
//         : {}),

//       ...(params.category
//         ? { category: params.category }
//         : {}),

//       ...(params.subcategory
//         ? { subcategory: params.subcategory }
//         : {}),

//       ...(search ? { search } : {}),

//       ...(minPrice !== undefined
//         ? { min_price: minPrice }
//         : {}),

//       ...(maxPrice !== undefined
//         ? { max_price: maxPrice }
//         : {}),

//       ...(params.condition
//         ? { condition: params.condition }
//         : {}),

//       sort: params.sort || 'newest',
//     };

//     const response = await api.get('/products/', {
//       params: backendParams,
//     });

//     return response.data;
//   },

//   async getProduct(id) {
//     const response = await api.get('/products/' + id);
//     return response.data;
//   },

//   async createProduct(productData) {
//     let formData;
//     let headers = {};

//     if (productData instanceof FormData) {
//       formData = productData;
//       headers = { 'Content-Type': 'multipart/form-data' };
//     } else {
//       formData = new FormData();

//       Object.keys(productData).forEach((key) => {
//         if (key === 'images') {
//           if (Array.isArray(productData.images)) {
//             productData.images.forEach((image) => {
//               formData.append('images', image);
//             });
//           }
//         } else if (key === 'video' && productData.video) {
//           formData.append('video', productData.video);
//         } else if (
//           productData[key] !== undefined &&
//           productData[key] !== null
//         ) {
//           formData.append(key, productData[key]);
//         }
//       });

//       headers = { 'Content-Type': 'multipart/form-data' };
//     }

//     const response = await api.post('/products/', formData, {
//       headers,
//     });

//     return response.data;
//   },

//   async updateProduct(id, productData) {
//     const response = await api.put(
//       '/products/' + id,
//       productData
//     );

//     return response.data;
//   },

//   async deleteProduct(id) {
//     const response = await api.delete('/products/' + id);
//     return response.data;
//   },

//   // ─────────────────────────────────────────────────────────────
//   // USER'S PRODUCTS
//   // ─────────────────────────────────────────────────────────────

//   async getMyProducts() {
//     const response = await api.get(
//       '/products/users/me/products'
//     );

//     return response.data;
//   },

//   async getSellerProducts() {
//     const response = await api.get('/products/seller');
//     return response.data;
//   },

//   // Manually mark a product as Out of Stock or Available.
//   // This does not change stock_qty or product approval status.
//   async updateProductAvailability(productId, isOutOfStock) {
//     const response = await api.patch(
//       '/products/' + productId + '/availability',
//       {
//         is_out_of_stock: Boolean(isOutOfStock),
//       }
//     );

//     return response.data;
//   },

//   // ─────────────────────────────────────────────────────────────
//   // FEATURED, TRENDING & PROMOTED PRODUCTS
//   // ─────────────────────────────────────────────────────────────

//   async getFeaturedProducts(params = {}) {
//     const response = await api.get('/products/featured', {
//       params: {
//         ...(params.main_category
//           ? { main_category: params.main_category }
//           : {}),
//         ...(params.category
//           ? { category: params.category }
//           : {}),
//         ...(params.subcategory
//           ? { subcategory: params.subcategory }
//           : {}),
//         ...(params.limit !== undefined
//           ? { limit: params.limit }
//           : {}),
//       },
//     });

//     return response.data;
//   },

//   async getTrendingProducts(params = {}) {
//     const response = await api.get('/products/trending', {
//       params: {
//         ...(params.main_category
//           ? { main_category: params.main_category }
//           : {}),
//         ...(params.category
//           ? { category: params.category }
//           : {}),
//         ...(params.subcategory
//           ? { subcategory: params.subcategory }
//           : {}),
//         ...(params.limit !== undefined
//           ? { limit: params.limit }
//           : {}),
//       },
//     });

//     return response.data;
//   },

//   async getPromotedProducts(limit = 8) {
//     try {
//       const safeLimit = Math.max(
//         1,
//         Math.min(40, Number(limit) || 8)
//       );

//       const response = await api.get(
//         '/premium/api/boosted-ads',
//         {
//           params: { limit: safeLimit },
//         }
//       );

//       const data = response.data;

//       if (Array.isArray(data)) {
//         return data.slice(0, safeLimit);
//       }

//       if (Array.isArray(data?.products)) {
//         return data.products.slice(0, safeLimit);
//       }

//       if (Array.isArray(data?.data)) {
//         return data.data.slice(0, safeLimit);
//       }

//       return [];
//     } catch (error) {
//       console.error(
//         'Failed to load promoted products:',
//         error.response?.data || error.message
//       );

//       return [];
//     }
//   },

//   // ─────────────────────────────────────────────────────────────
//   // SEARCH
//   // ─────────────────────────────────────────────────────────────

//   async searchProducts(query, filters = {}) {
//     const response = await api.get('/products/', {
//       params: {
//         ...filters,
//         ...(filters.main_category
//           ? { main_category: filters.main_category }
//           : {}),
//         ...(filters.category
//           ? { category: filters.category }
//           : {}),
//         ...(filters.subcategory
//           ? { subcategory: filters.subcategory }
//           : {}),
//         search: query,
//       },
//     });

//     return response.data;
//   },

//   async getSimilarProducts(id) {
//     const response = await api.get(
//       '/products/' + id + '/similar'
//     );

//     return response.data;
//   },

//   // ─────────────────────────────────────────────────────────────
//   // IMAGE & VIDEO UPLOADS
//   // ─────────────────────────────────────────────────────────────

//   async uploadImage(file) {
//     const formData = new FormData();
//     formData.append('file', file);

//     const response = await api.post(
//       '/products/upload-image',
//       formData,
//       {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       }
//     );

//     return response.data;
//   },

//   async uploadVideo(file) {
//     const formData = new FormData();
//     formData.append('file', file);

//     const response = await api.post(
//       '/products/upload-video',
//       formData,
//       {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       }
//     );

//     return response.data;
//   },

//   // ─────────────────────────────────────────────────────────────
//   // REVIEWS
//   // ─────────────────────────────────────────────────────────────

//   async addReview(productId, rating, content) {
//     const response = await api.post(
//       '/products/' + productId + '/reviews',
//       {
//         rating,
//         content,
//       }
//     );

//     return response.data;
//   },

//   async getReviews(productId) {
//     const response = await api.get(
//       '/products/' + productId + '/reviews'
//     );

//     return response.data;
//   },

//   // ─────────────────────────────────────────────────────────────
//   // LIKES
//   // ─────────────────────────────────────────────────────────────

//   async likeProduct(productId) {
//     const response = await api.post(
//       '/products/' + productId + '/like'
//     );

//     return response.data;
//   },

//   async unlikeProduct(productId) {
//     const response = await api.delete(
//       '/products/' + productId + '/like'
//     );

//     return response.data;
//   },

//   async getProductLikes(productId) {
//     const response = await api.get(
//       '/products/' + productId + '/likes'
//     );

//     return response.data;
//   },

//   async getLikedProducts() {
//     try {
//       const response = await api.get('/users/me/likes');
//       return response.data;
//     } catch (error) {
//       console.error('Failed to get liked products:', error);
//       return [];
//     }
//   },

//   // ─────────────────────────────────────────────────────────────
//   // SHARES
//   // ─────────────────────────────────────────────────────────────

//   async shareProduct(productId) {
//     const response = await api.post(
//       '/products/' + productId + '/share'
//     );

//     return response.data;
//   },

//   async getProductShares(productId) {
//     const response = await api.get(
//       '/products/' + productId + '/shares'
//     );

//     return response.data;
//   },

//   // ─────────────────────────────────────────────────────────────
//   // COMMENTS
//   // ─────────────────────────────────────────────────────────────

//   async getComments(productId, params = {}) {
//     const response = await api.get(
//       '/products/' + productId + '/comments',
//       { params }
//     );

//     return Array.isArray(response.data)
//       ? response.data
//       : response.data?.comments || [];
//   },

//   async addComment(productId, content, parentId = null) {
//     const response = await api.post(
//       '/products/' + productId + '/comments',
//       {
//         content,
//         parent_id: parentId || null,
//       }
//     );

//     return response.data;
//   },

//   async updateComment(commentId, content) {
//     const response = await api.put(
//       '/products/comments/' + commentId,
//       null,
//       {
//         params: { content },
//       }
//     );

//     return response.data;
//   },

//   async deleteComment(commentId) {
//     const response = await api.delete(
//       '/products/comments/' + commentId
//     );

//     return response.data;
//   },

//   async likeComment(commentId) {
//     const response = await api.post(
//       '/products/comments/' + commentId + '/like'
//     );

//     return response.data;
//   },

//   async unlikeComment(commentId) {
//     const response = await api.delete(
//       '/products/comments/' + commentId + '/like'
//     );

//     return response.data;
//   },

//   // ─────────────────────────────────────────────────────────────
//   // WISHLIST / SAVED PRODUCTS
//   // ─────────────────────────────────────────────────────────────

//   async getSavedProducts() {
//     try {
//       const response = await api.get('/wishlist');
//       return response.data;
//     } catch (error) {
//       console.error('Failed to get saved products:', error);
//       return [];
//     }
//   },

//   async saveProduct(productId) {
//     const response = await api.post('/wishlist', {
//       product_id: productId,
//     });

//     return response.data;
//   },

//   async unsaveProduct(productId) {
//     const response = await api.delete(
//       '/wishlist/' + productId
//     );

//     return response.data;
//   },

//   async isProductSaved(productId) {
//     try {
//       const response = await api.get(
//         '/wishlist/check/' + productId
//       );

//       return response.data.is_saved;
//     } catch (error) {
//       return false;
//     }
//   },

//   // ─────────────────────────────────────────────────────────────
//   // ADMIN ENDPOINTS
//   // ─────────────────────────────────────────────────────────────

//   async getPendingProducts() {
//     const response = await api.get(
//       '/products/admin/pending'
//     );

//     return response.data;
//   },

//   async approveProduct(productId) {
//     const response = await api.put(
//       '/products/admin/' + productId + '/approve'
//     );

//     return response.data;
//   },

//   async rejectProduct(productId, reason) {
//     const response = await api.put(
//       '/products/admin/' + productId + '/reject',
//       null,
//       {
//         params: { reason },
//       }
//     );

//     return response.data;
//   },

//   // ─────────────────────────────────────────────────────────────
//   // BOOSTED PRODUCTS
//   // ─────────────────────────────────────────────────────────────

//   async getBoostedProducts() {
//     try {
//       const response = await api.get(
//         '/premium/api/boosted-ads'
//       );

//       return response.data;
//     } catch (error) {
//       console.error(
//         'Failed to get boosted products:',
//         error.response?.data || error.message
//       );

//       return {
//         products: [],
//         total: 0,
//       };
//     }
//   },

//   async boostProduct(productId) {
//     const response = await api.post(
//       '/premium/boost/' + productId
//     );

//     return response.data;
//   },

//   async unboostProduct(productId) {
//     const response = await api.delete(
//       '/premium/unboost/' + productId
//     );

//     return response.data;
//   },

//   async getMyBoostedProducts() {
//     const response = await api.get(
//       '/premium/my-boosted-products'
//     );

//     return response.data;
//   },
// };

import api from './api';

export const productsService = {
  // ─────────────────────────────────────────────────────────────
  // PRODUCT CRUD
  // ─────────────────────────────────────────────────────────────

  async getProducts(params = {}) {
    // Do not automatically limit the Shop to 20 products.
    // If a limit is explicitly provided, respect it.
    const hasExplicitLimit =
      params.limit !== undefined &&
      params.limit !== null &&
      params.limit !== '';

    const limit = hasExplicitLimit
      ? Math.max(1, Math.min(1000, Number(params.limit) || 100))
      : undefined;

    // Compute skip safely.
    let skip = 0;

    if (
      params.skip !== undefined &&
      params.skip !== null &&
      Number.isFinite(Number(params.skip))
    ) {
      skip = Math.max(0, Number(params.skip));
    } else if (
      Number.isFinite(Number(params.page)) &&
      Number(params.page) > 0 &&
      limit !== undefined
    ) {
      skip = (Number(params.page) - 1) * limit;
    }

    // Coerce numeric filter values safely.
    const toNumber = (value) => {
      if (
        value === '' ||
        value === null ||
        value === undefined
      ) {
        return undefined;
      }

      const number = Number(value);

      return Number.isFinite(number) && number >= 0
        ? number
        : undefined;
    };

    const minPrice = toNumber(
      params.minPrice ?? params.min_price
    );

    const maxPrice = toNumber(
      params.maxPrice ?? params.max_price
    );

    const searchValue = params.search ?? params.q;
    const search = typeof searchValue === 'string'
      ? searchValue.trim()
      : '';

    const backendParams = {
      skip,
      ...(limit !== undefined ? { limit } : {}),

      ...(params.main_category
        ? { main_category: params.main_category }
        : {}),

      ...(params.category
        ? { category: params.category }
        : {}),

      ...(params.subcategory
        ? { subcategory: params.subcategory }
        : {}),

      ...(search ? { search } : {}),

      ...(minPrice !== undefined
        ? { min_price: minPrice }
        : {}),

      ...(maxPrice !== undefined
        ? { max_price: maxPrice }
        : {}),

      ...(params.condition
        ? { condition: params.condition }
        : {}),

      sort: params.sort || 'newest',
    };

    const response = await api.get('/products/', {
      params: backendParams,
    });

    return response.data;
  },

  async getProduct(id) {
    const response = await api.get('/products/' + id);
    return response.data;
  },

  async createProduct(productData) {
    let formData;

    if (productData instanceof FormData) {
      formData = productData;
    } else {
      formData = new FormData();

      Object.keys(productData).forEach((key) => {
        if (key === 'images') {
          if (Array.isArray(productData.images)) {
            productData.images.forEach((image) => {
              if (image) {
                formData.append('images', image);
              }
            });
          }
        } else if (key === 'video' && productData.video) {
          formData.append('video', productData.video);
        } else if (
          productData[key] !== undefined &&
          productData[key] !== null
        ) {
          formData.append(key, productData[key]);
        }
      });
    }

    // Do not manually set Content-Type.
    // Axios/browser must add the multipart boundary automatically.
    const response = await api.post(
      '/products/',
      formData
    );

    return response.data;
  },

  async updateProduct(id, productData) {
    let updateData = productData;

    // Support both:
    // 1. FormData for updates containing images/videos.
    // 2. JSON objects for ordinary product information updates.
    if (productData instanceof FormData) {
      updateData = productData;
    }

    const response = await api.put(
      '/products/' + id,
      updateData
    );

    return response.data;
  },

  async deleteProduct(id) {
    const response = await api.delete('/products/' + id);
    return response.data;
  },

  // ─────────────────────────────────────────────────────────────
  // USER'S PRODUCTS
  // ─────────────────────────────────────────────────────────────

  async getMyProducts() {
    const response = await api.get(
      '/products/users/me/products'
    );

    return response.data;
  },

  async getSellerProducts() {
    const response = await api.get('/products/seller');
    return response.data;
  },

  // Manually mark a product as Out of Stock or Available.
  // This does not change stock_qty or product approval status.
  async updateProductAvailability(productId, isOutOfStock) {
    const response = await api.patch(
      '/products/' + productId + '/availability',
      {
        is_out_of_stock: Boolean(isOutOfStock),
      }
    );

    return response.data;
  },

  // ─────────────────────────────────────────────────────────────
  // FEATURED, TRENDING & PROMOTED PRODUCTS
  // ─────────────────────────────────────────────────────────────

  async getFeaturedProducts(params = {}) {
    const response = await api.get('/products/featured', {
      params: {
        ...(params.main_category
          ? { main_category: params.main_category }
          : {}),
        ...(params.category
          ? { category: params.category }
          : {}),
        ...(params.subcategory
          ? { subcategory: params.subcategory }
          : {}),
        ...(params.limit !== undefined
          ? { limit: params.limit }
          : {}),
      },
    });

    return response.data;
  },

  async getTrendingProducts(params = {}) {
    const response = await api.get('/products/trending', {
      params: {
        ...(params.main_category
          ? { main_category: params.main_category }
          : {}),
        ...(params.category
          ? { category: params.category }
          : {}),
        ...(params.subcategory
          ? { subcategory: params.subcategory }
          : {}),
        ...(params.limit !== undefined
          ? { limit: params.limit }
          : {}),
      },
    });

    return response.data;
  },

  async getPromotedProducts(limit = 8) {
    try {
      const safeLimit = Math.max(
        1,
        Math.min(40, Number(limit) || 8)
      );

      const response = await api.get(
        '/premium/api/boosted-ads',
        {
          params: { limit: safeLimit },
        }
      );

      const data = response.data;

      if (Array.isArray(data)) {
        return data.slice(0, safeLimit);
      }

      if (Array.isArray(data?.products)) {
        return data.products.slice(0, safeLimit);
      }

      if (Array.isArray(data?.data)) {
        return data.data.slice(0, safeLimit);
      }

      return [];
    } catch (error) {
      console.error(
        'Failed to load promoted products:',
        error.response?.data || error.message
      );

      return [];
    }
  },

  // ─────────────────────────────────────────────────────────────
  // SEARCH
  // ─────────────────────────────────────────────────────────────

  async searchProducts(query, filters = {}) {
    const response = await api.get('/products/', {
      params: {
        ...filters,
        ...(filters.main_category
          ? { main_category: filters.main_category }
          : {}),
        ...(filters.category
          ? { category: filters.category }
          : {}),
        ...(filters.subcategory
          ? { subcategory: filters.subcategory }
          : {}),
        search: query,
      },
    });

    return response.data;
  },

  async getSimilarProducts(id) {
    const response = await api.get(
      '/products/' + id + '/similar'
    );

    return response.data;
  },

  // ─────────────────────────────────────────────────────────────
  // IMAGE & VIDEO UPLOADS
  // ─────────────────────────────────────────────────────────────

  async uploadImage(file) {
    const formData = new FormData();
    formData.append('file', file);

    // Allow Axios/browser to set the multipart boundary.
    const response = await api.post(
      '/products/upload-image',
      formData
    );

    return response.data;
  },

  async uploadVideo(file) {
    const formData = new FormData();
    formData.append('file', file);

    // Allow Axios/browser to set the multipart boundary.
    const response = await api.post(
      '/products/upload-video',
      formData
    );

    return response.data;
  },

  // ─────────────────────────────────────────────────────────────
  // REVIEWS
  // ─────────────────────────────────────────────────────────────

  async addReview(productId, rating, content) {
    const response = await api.post(
      '/products/' + productId + '/reviews',
      {
        rating,
        content,
      }
    );

    return response.data;
  },

  async getReviews(productId) {
    const response = await api.get(
      '/products/' + productId + '/reviews'
    );

    return response.data;
  },

  // ─────────────────────────────────────────────────────────────
  // LIKES
  // ─────────────────────────────────────────────────────────────

  async likeProduct(productId) {
    const response = await api.post(
      '/products/' + productId + '/like'
    );

    return response.data;
  },

  async unlikeProduct(productId) {
    const response = await api.delete(
      '/products/' + productId + '/like'
    );

    return response.data;
  },

  async getProductLikes(productId) {
    const response = await api.get(
      '/products/' + productId + '/likes'
    );

    return response.data;
  },

  async getLikedProducts() {
    try {
      const response = await api.get('/users/me/likes');
      return response.data;
    } catch (error) {
      console.error('Failed to get liked products:', error);
      return [];
    }
  },

  // ─────────────────────────────────────────────────────────────
  // SHARES
  // ─────────────────────────────────────────────────────────────

  async shareProduct(productId) {
    const response = await api.post(
      '/products/' + productId + '/share'
    );

    return response.data;
  },

  async getProductShares(productId) {
    const response = await api.get(
      '/products/' + productId + '/shares'
    );

    return response.data;
  },

  // ─────────────────────────────────────────────────────────────
  // COMMENTS
  // ─────────────────────────────────────────────────────────────

  async getComments(productId, params = {}) {
    const response = await api.get(
      '/products/' + productId + '/comments',
      { params }
    );

    return Array.isArray(response.data)
      ? response.data
      : response.data?.comments || [];
  },

  async addComment(productId, content, parentId = null) {
    const response = await api.post(
      '/products/' + productId + '/comments',
      {
        content,
        parent_id: parentId || null,
      }
    );

    return response.data;
  },

  async updateComment(commentId, content) {
    const response = await api.put(
      '/products/comments/' + commentId,
      null,
      {
        params: { content },
      }
    );

    return response.data;
  },

  async deleteComment(commentId) {
    const response = await api.delete(
      '/products/comments/' + commentId
    );

    return response.data;
  },

  async likeComment(commentId) {
    const response = await api.post(
      '/products/comments/' + commentId + '/like'
    );

    return response.data;
  },

  async unlikeComment(commentId) {
    const response = await api.delete(
      '/products/comments/' + commentId + '/like'
    );

    return response.data;
  },

  // ─────────────────────────────────────────────────────────────
  // WISHLIST / SAVED PRODUCTS
  // ─────────────────────────────────────────────────────────────

  async getSavedProducts() {
    try {
      const response = await api.get('/wishlist');
      return response.data;
    } catch (error) {
      console.error('Failed to get saved products:', error);
      return [];
    }
  },

  async saveProduct(productId) {
    const response = await api.post('/wishlist', {
      product_id: productId,
    });

    return response.data;
  },

  async unsaveProduct(productId) {
    const response = await api.delete(
      '/wishlist/' + productId
    );

    return response.data;
  },

  async isProductSaved(productId) {
    try {
      const response = await api.get(
        '/wishlist/check/' + productId
      );

      return response.data.is_saved;
    } catch (error) {
      return false;
    }
  },

  // ─────────────────────────────────────────────────────────────
  // ADMIN ENDPOINTS
  // ─────────────────────────────────────────────────────────────

  async getPendingProducts() {
    const response = await api.get(
      '/products/admin/pending'
    );

    return response.data;
  },

  async approveProduct(productId) {
    const response = await api.put(
      '/products/admin/' + productId + '/approve'
    );

    return response.data;
  },

  async rejectProduct(productId, reason) {
    const response = await api.put(
      '/products/admin/' + productId + '/reject',
      null,
      {
        params: { reason },
      }
    );

    return response.data;
  },

  // ─────────────────────────────────────────────────────────────
  // BOOSTED PRODUCTS
  // ─────────────────────────────────────────────────────────────

  async getBoostedProducts() {
    try {
      const response = await api.get(
        '/premium/api/boosted-ads'
      );

      return response.data;
    } catch (error) {
      console.error(
        'Failed to get boosted products:',
        error.response?.data || error.message
      );

      return {
        products: [],
        total: 0,
      };
    }
  },

  async boostProduct(productId) {
    const response = await api.post(
      '/premium/boost/' + productId
    );

    return response.data;
  },

  async unboostProduct(productId) {
    const response = await api.delete(
      '/premium/unboost/' + productId
    );

    return response.data;
  },

  async getMyBoostedProducts() {
    const response = await api.get(
      '/premium/my-boosted-products'
    );

    return response.data;
  },
};

