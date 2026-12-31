
import axios from 'axios';
import { tokens } from '../lib/tokens';

export const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:8080'
).replace(/\/$/, '');

const NORMAL_TIMEOUT = 30000;
const UPLOAD_TIMEOUT = 300000;

const api = axios.create({
  baseURL: API_URL,
  timeout: NORMAL_TIMEOUT,
  withCredentials: false,
});

/* =========================================================
   SESSION HELPERS
========================================================= */

const isBrowser = typeof window !== 'undefined';

const getCurrentPath = () => {
  return isBrowser ? window.location.pathname : '';
};

const isAuthRoute = () => {
  return /^\/(signin|signup|login)(\/|$)/.test(getCurrentPath());
};

const isAuthEndpoint = (url = '') => {
  try {
    const pathname = new URL(url, API_URL).pathname;
    return /^\/auth(?:\/|$)/.test(pathname);
  } catch {
    return /^\/auth(?:\/|$)/.test(url);
  }
};

const redirectToLogin = () => {
  if (!isBrowser || isAuthRoute()) return;

  window.location.replace('/signin');
};

const expireSession = () => {
  tokens.clear();
  redirectToLogin();
};

/* =========================================================
   GUEST CART SESSION
========================================================= */

let fallbackCartSession = null;

const generateSessionId = () => {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }

  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.getRandomValues === 'function'
  ) {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);

    return Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }

  return (
    Date.now().toString(36) +
    Math.random().toString(36).slice(2)
  );
};

const cartSession = () => {
  if (!isBrowser) return null;

  try {
    let id = localStorage.getItem('cart_session');

    if (!id) {
      id = generateSessionId();
      localStorage.setItem('cart_session', id);
    }

    return id;
  } catch {
    fallbackCartSession ||= generateSessionId();
    return fallbackCartSession;
  }
};

/* =========================================================
   TOKEN REFRESH MANAGEMENT
========================================================= */

/*
  Access tokens are held in memory.

  Refresh tokens are expected to be stored in secure,
  HTTP-only cookies by the backend.

  Multiple requests within this application share
  one refresh operation.

  navigator.locks coordinates refresh operations
  between tabs when supported by the browser.
*/

let refreshing = null;

export const refresh = () => {
  if (refreshing) return refreshing;

  const performRefresh = async () => {
    try {
      const { data } = await axios.post(
        `${API_URL}/auth/refresh`,
        null,
        {
          timeout: NORMAL_TIMEOUT,
          withCredentials: true,
          headers: {
            'X-Requested-With': 'nexo',
          },
        }
      );

      if (!data?.access_token) {
        throw new Error(
          'The refresh endpoint did not return an access token.'
        );
      }

      tokens.set(data.access_token);

      return data.access_token;

    } catch (error) {
      const status = error.response?.status;

      /*
        Only expire the session when the backend
        explicitly rejects the refresh token.

        Do NOT clear the session for:
        - Network failures
        - Timeouts
        - Server errors
        - Temporary connectivity problems
      */

      if (status === 401 || status === 403) {
        expireSession();
      }

      throw error;
    }
  };

  const runRefresh = async () => {
    /*
      Use the browser lock when available.

      This helps prevent simultaneous refresh-token
      rotation across multiple tabs.
    */

    if (
      typeof navigator !== 'undefined' &&
      navigator.locks &&
      typeof navigator.locks.request === 'function'
    ) {
      return navigator.locks.request(
        'nexo-auth-refresh',
        performRefresh
      );
    }

    return performRefresh();
  };

  refreshing = runRefresh().finally(() => {
    refreshing = null;
  });

  return refreshing;
};

/* =========================================================
   REQUEST INTERCEPTOR
========================================================= */

api.interceptors.request.use(
  async (config) => {
    config.headers = config.headers || {};

    const isAuthCall = isAuthEndpoint(config.url || '');

    /*
      Upload requests receive a longer timeout.
    */

    if (
      typeof FormData !== 'undefined' &&
      config.data instanceof FormData
    ) {
      config.timeout = UPLOAD_TIMEOUT;

      if (typeof config.headers.delete === 'function') {
        config.headers.delete('Content-Type');
      } else {
        delete config.headers['Content-Type'];
      }
    }

    /*
      Authentication endpoints must send cookies.

      Other API requests retain the existing
      withCredentials:false behavior.
    */

    if (isAuthCall) {
      config.withCredentials = true;

      config.headers['X-Requested-With'] = 'nexo';
    }

    /*
      Restore the session after a page reload.

      If the access token is missing but the user
      still has a session, refresh before continuing
      with the protected API request.

      Do not silently continue without authentication
      when session restoration fails.
    */

    if (
      !tokens.get() &&
      tokens.hasSession() &&
      !isAuthCall
    ) {
      await refresh();
    }

    /*
      Attach the latest access token.
    */

    const accessToken = tokens.get();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    /*
      Attach the guest cart session identifier.
    */

    if (config.url?.startsWith('/cart')) {
      const sessionId = cartSession();

      if (sessionId) {
        config.headers['X-Cart-Session'] = sessionId;
      }
    }

    return config;
  },

  (error) => Promise.reject(error)
);

/* =========================================================
   GET REQUEST DEDUPLICATION
========================================================= */

const inFlight = new Map();

const originalGet = api.get.bind(api);

api.get = (url, config = {}) => {
  if (config.signal || config.responseType) {
    return originalGet(url, config);
  }

  const key = [
    url,
    JSON.stringify(config.params || {}),
    tokens.get() || '',
  ].join('|');

  if (!inFlight.has(key)) {
    const request = originalGet(url, config).finally(() => {
      inFlight.delete(key);
    });

    inFlight.set(key, request);
  }

  return inFlight.get(key);
};

/* =========================================================
   RESPONSE INTERCEPTOR
========================================================= */

const isTechnicalErrorText = (value) => typeof value === 'string' && /localhost|127\.0\.0\.1|\bbackend\b|\bserver (?:is )?running\b|\bport\s*\d+|https?:\/\/|traceback|sqlalchemy|psycopg|connection refused|econnrefused|internal server error|server error|database|request failed with status code|axioserror/i.test(value);

const sanitizeErrorForDisplay = (error) => {
  const status = error?.response?.status;
  const fallback = !error?.response
    ? 'We’re having trouble connecting right now. Please check your internet connection and try again.'
    : status >= 500
      ? 'Something went wrong while processing your request. Please try again shortly.'
      : status === 401
        ? 'Your sign-in details could not be verified. Please check them and try again.'
        : status === 403
          ? 'You don’t have permission to complete this action. Please contact support if you need help.'
          : 'We couldn’t complete that request. Please review your details and try again.';
  if (!error?.response || isTechnicalErrorText(error.message)) error.message = fallback;
  const data = error?.response?.data;
  if (data && typeof data === 'object') {
    if (isTechnicalErrorText(data.detail)) data.detail = fallback;
    else if (Array.isArray(data.detail) && data.detail.some((item) => isTechnicalErrorText(item?.msg))) data.detail = fallback;
    if (isTechnicalErrorText(data.message)) data.message = fallback;
  }
  return error;
};

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    sanitizeErrorForDisplay(error);
    const request = error.config;

    if (!request) {
      return Promise.reject(error);
    }

    const method = request.method?.toLowerCase();

    const status = error.response?.status;

    /*
      Retry temporary GET failures.

      Maximum: 2 retries.

      Do not retry cancelled requests.
    */

    const transient =
      !error.response ||
      [502, 503, 504].includes(status);

    if (
      method === 'get' &&
      transient &&
      !axios.isCancel(error) &&
      (request._retries || 0) < 2
    ) {
      request._retries = (request._retries || 0) + 1;

      await new Promise((resolve) => {
        setTimeout(
          resolve,
          1000 * request._retries
        );
      });

      return api.request(request);
    }

    /*
      Do not attempt refresh for authentication
      endpoints themselves.

      Login, signup, refresh, logout and Google OAuth
      have their own authentication flows.
    */

    const isAuthCall = isAuthEndpoint(request.url || '');

    /*
      Handle expired access tokens.

      Attempt one refresh and retry the original
      request using the new access token.
    */

    if (
      status === 401 &&
      !request._retried &&
      !isAuthCall &&
      tokens.hasSession()
    ) {
      request._retried = true;

      try {
        await refresh();

        /*
          Attach the newly refreshed access token.
        */

        const accessToken = tokens.get();

        if (accessToken) {
          request.headers = request.headers || {};

          request.headers.Authorization =
            `Bearer ${accessToken}`;
        }

        return api.request(request);

      } catch (refreshError) {
        /*
          A 401/403 from the refresh endpoint has
          already expired the session in refresh().

          Network errors and server errors must not
          automatically log the user out.
        */

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

/* =========================================================
   CENTRALIZED ERROR MESSAGES
========================================================= */

export const getErrorMessage = (error) => {
  const detail = error?.response?.data?.detail;
  const candidate = typeof detail === 'string'
    ? detail
    : Array.isArray(detail)
      ? detail.map((item) => item?.msg).filter(Boolean).join(', ')
      : error?.response?.data?.message;

  const technical = /localhost|127\.0\.0\.1|\bbackend\b|\bserver (?:is )?running\b|\bport\s*\d+|https?:\/\/|traceback|sqlalchemy|psycopg|connection refused|econnrefused|internal server error|server error|database|request failed with status code|axioserror/i;
  if (error?.code === 'ECONNABORTED') {
    return 'This is taking longer than expected. Please check your connection and try again.';
  }
  if (!error?.response) {
    return 'We’re having trouble connecting right now. Please check your internet connection and try again.';
  }
  if (typeof candidate === 'string' && candidate.trim() && !technical.test(candidate)) {
    return candidate.trim();
  }
  if (error.response.status === 401) return 'Your sign-in details could not be verified. Please check them and try again.';
  if (error.response.status === 403) return 'You don’t have permission to complete this action. Please contact support if you need help.';
  if (error.response.status === 404) return 'We couldn’t find what you’re looking for. Please refresh and try again.';
  if (error.response.status >= 500) return 'Something went wrong while processing your request. Please try again shortly.';
  return 'We couldn’t complete that request. Please review your details and try again.';
};

/* =========================================================
   EXPORT
========================================================= */

export default api;
