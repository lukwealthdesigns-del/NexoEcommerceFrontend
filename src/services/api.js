

// import axios from 'axios';

// const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

// const api = axios.create({
//   baseURL: API_URL,
//   timeout: 60000,
//   // Bearer authentication is used instead of depending on
//   // cross-site cookies on mobile browsers.
//   withCredentials: false,
// });

// // --------------------------------------------------
// // REQUEST INTERCEPTOR
// // --------------------------------------------------

// api.interceptors.request.use(
//   (config) => {
//     // Let the browser generate the correct multipart boundary.
//     if (config.data instanceof FormData) {
//       delete config.headers['Content-Type'];
//       delete config.headers['content-type'];
//     }

//     // Attach the stored access token.
//     const token = localStorage.getItem('access_token');

//     if (token) {
//       config.headers = config.headers || {};
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     console.log('API Request:', {
//       method: config.method,
//       url: config.url,
//       hasToken: !!token,
//       isFormData: config.data instanceof FormData,
//     });

//     if (config.data instanceof FormData) {
//       console.log(
//         'FormData fields:',
//         Array.from(config.data.keys())
//       );
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // --------------------------------------------------
// // RESPONSE INTERCEPTOR
// // --------------------------------------------------

// const MAX_RENDER_RETRIES = 2;
// const RETRY_DELAY = 3000;

// const wait = (ms) =>
//   new Promise((resolve) => setTimeout(resolve, ms));

// api.interceptors.response.use(
//   (response) => {
//     console.log('API Response:', {
//       status: response.status,
//       url: response.config.url,
//     });

//     return response;
//   },

//   async (error) => {
//     const originalRequest = error.config;

//     console.error('API Error:', {
//       status: error.response?.status,
//       url: originalRequest?.url,
//       message: error.message,
//       data: error.response?.data,
//     });

//     if (!originalRequest) {
//       return Promise.reject(error);
//     }

//     // --------------------------------------------------
//     // RETRY RENDER COLD STARTS
//     // --------------------------------------------------

//     if (
//       ['get', 'head', 'options'].includes(
//         originalRequest.method?.toLowerCase()
//       )
//     ) {
//       originalRequest._retryCount =
//         originalRequest._retryCount || 0;

//       const isNetworkError = !error.response;

//       const isServerColdStart = [
//         502,
//         503,
//         504,
//       ].includes(error.response?.status);

//       if (
//         (isNetworkError || isServerColdStart) &&
//         originalRequest._retryCount < MAX_RENDER_RETRIES
//       ) {
//         originalRequest._retryCount += 1;

//         console.log(
//           `Retrying API request (${originalRequest._retryCount}/${MAX_RENDER_RETRIES})...`
//         );

//         await wait(RETRY_DELAY);

//         return api(originalRequest);
//       }
//     }

//     // --------------------------------------------------
//     // AUTHENTICATION REFRESH
//     // --------------------------------------------------

//     const isAuthEndpoint =
//       originalRequest.url?.includes('/auth/login') ||
//       originalRequest.url?.includes('/auth/refresh') ||
//       originalRequest.url?.includes('/auth/logout');

//     if (
//       error.response?.status === 401 &&
//       !originalRequest._retry &&
//       !isAuthEndpoint
//     ) {
//       originalRequest._retry = true;

//       try {
//         const refreshToken =
//           localStorage.getItem('refresh_token');

//         if (!refreshToken) {
//           throw new Error('Refresh token not found. Please sign in again.');
//         }

//         // Send the refresh token in the request body.
//         // This does not depend on cross-site cookies.
//         const response = await axios.post(
//           `${API_URL}/auth/refresh`,
//           {
//             refresh_token: refreshToken,
//           },
//           {
//             withCredentials: false,
//             timeout: 60000,
//           }
//         );

//         if (!response.data?.access_token) {
//           throw new Error('Access token refresh failed.');
//         }

//         const newAccessToken = response.data.access_token;

//         localStorage.setItem(
//           'access_token',
//           newAccessToken
//         );

//         // Keep the refresh token if the backend does not rotate it.
//         if (response.data.refresh_token) {
//           localStorage.setItem(
//             'refresh_token',
//             response.data.refresh_token
//           );
//         }

//         // Update the original request with the new access token.
//         originalRequest.headers =
//           originalRequest.headers || {};

//         originalRequest.headers.Authorization =
//           `Bearer ${newAccessToken}`;

//         console.log('Authentication refreshed successfully.');

//         return api(originalRequest);

//       } catch (refreshError) {
//         console.error(
//           'Authentication refresh failed:',
//           refreshError
//         );

//         localStorage.removeItem('access_token');
//         localStorage.removeItem('refresh_token');
//         localStorage.removeItem('user');

//         if (
//           !window.location.pathname.includes('/signin') &&
//           !window.location.pathname.includes('/signup')
//         ) {
//           window.location.href = '/signin';
//         }

//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// // --------------------------------------------------
// // ERROR MESSAGE HELPER
// // --------------------------------------------------

// export const getErrorMessage = (error) => {
//   if (error.response?.data?.detail) {
//     const detail = error.response.data.detail;

//     if (typeof detail === 'string') {
//       return detail;
//     }

//     if (Array.isArray(detail)) {
//       return detail
//         .map((item) => item.msg || JSON.stringify(item))
//         .join(', ');
//     }

//     if (typeof detail === 'object') {
//       return (
//         detail.message ||
//         JSON.stringify(detail)
//       );
//     }
//   }

//   if (error.response?.data?.message) {
//     return error.response.data.message;
//   }

//   if (error.message) {
//     return error.message;
//   }

//   return 'Something went wrong. Please try again.';
// };

// export default api;

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const NORMAL_TIMEOUT = 60000;
const UPLOAD_TIMEOUT = 300000; // 5 minutes

const api = axios.create({
  baseURL: API_URL,
  timeout: NORMAL_TIMEOUT,
  withCredentials: false,
});

// --------------------------------------------------
// REQUEST INTERCEPTOR
// --------------------------------------------------

api.interceptors.request.use(
  (config) => {
    // Give multipart uploads more time.
    // This applies to product videos and admin videos,
    // as well as other multipart uploads.
    if (config.data instanceof FormData) {
      config.timeout = UPLOAD_TIMEOUT;

      // Let the browser generate the multipart boundary.
      if (config.headers) {
        delete config.headers['Content-Type'];
        delete config.headers['content-type'];
      }
    }

    // Attach the stored access token.
    const token = localStorage.getItem('access_token');

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log('API Request:', {
      method: config.method,
      url: config.url,
      hasToken: !!token,
      isFormData: config.data instanceof FormData,
      timeout: config.timeout,
    });

    if (config.data instanceof FormData) {
      console.log(
        'FormData fields:',
        Array.from(config.data.keys())
      );
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// --------------------------------------------------
// RESPONSE INTERCEPTOR
// --------------------------------------------------

const MAX_RENDER_RETRIES = 2;
const RETRY_DELAY = 3000;

const wait = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

api.interceptors.response.use(
  (response) => {
    console.log('API Response:', {
      status: response.status,
      url: response.config.url,
    });

    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    console.error('API Error:', {
      status: error.response?.status,
      url: originalRequest?.url,
      message: error.message,
      data: error.response?.data,
    });

    if (!originalRequest) {
      return Promise.reject(error);
    }

    // --------------------------------------------------
    // RETRY GET REQUESTS AFTER SERVER COLD STARTS
    // Never automatically retry video upload POST requests.
    // --------------------------------------------------

    if (
      ['get', 'head', 'options'].includes(
        originalRequest.method?.toLowerCase()
      )
    ) {
      originalRequest._retryCount =
        originalRequest._retryCount || 0;

      const isNetworkError = !error.response;

      const isServerColdStart = [
        502,
        503,
        504,
      ].includes(error.response?.status);

      if (
        (isNetworkError || isServerColdStart) &&
        originalRequest._retryCount < MAX_RENDER_RETRIES
      ) {
        originalRequest._retryCount += 1;

        console.log(
          `Retrying API request (${originalRequest._retryCount}/${MAX_RENDER_RETRIES})...`
        );

        await wait(RETRY_DELAY);

        return api(originalRequest);
      }
    }

    // --------------------------------------------------
    // AUTHENTICATION REFRESH
    // --------------------------------------------------

    const isAuthEndpoint =
      originalRequest.url?.includes('/auth/login') ||
      originalRequest.url?.includes('/auth/refresh') ||
      originalRequest.url?.includes('/auth/logout');

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isAuthEndpoint
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken =
          localStorage.getItem('refresh_token');

        if (!refreshToken) {
          throw new Error(
            'Refresh token not found. Please sign in again.'
          );
        }

        const response = await axios.post(
          `${API_URL}/auth/refresh`,
          {
            refresh_token: refreshToken,
          },
          {
            withCredentials: false,
            timeout: NORMAL_TIMEOUT,
          }
        );

        if (!response.data?.access_token) {
          throw new Error('Access token refresh failed.');
        }

        const newAccessToken = response.data.access_token;

        localStorage.setItem(
          'access_token',
          newAccessToken
        );

        if (response.data.refresh_token) {
          localStorage.setItem(
            'refresh_token',
            response.data.refresh_token
          );
        }

        originalRequest.headers =
          originalRequest.headers || {};

        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        console.log('Authentication refreshed successfully.');

        return api(originalRequest);

      } catch (refreshError) {
        console.error(
          'Authentication refresh failed:',
          refreshError
        );

        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');

        if (
          !window.location.pathname.includes('/signin') &&
          !window.location.pathname.includes('/signup')
        ) {
          window.location.href = '/signin';
        }

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// --------------------------------------------------
// ERROR MESSAGE HELPER
// --------------------------------------------------

export const getErrorMessage = (error) => {
  if (error.response?.data?.detail) {
    const detail = error.response.data.detail;

    if (typeof detail === 'string') {
      return detail;
    }

    if (Array.isArray(detail)) {
      return detail
        .map((item) => item.msg || JSON.stringify(item))
        .join(', ');
    }

    if (typeof detail === 'object') {
      return (
        detail.message ||
        JSON.stringify(detail)
      );
    }
  }

  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (error.code === 'ECONNABORTED') {
    return 'The upload or request took too long. Please try again with a smaller video or a more stable connection.';
  }

  if (error.message) {
    return error.message;
  }

  return 'Something went wrong. Please try again.';
};

export default api;
