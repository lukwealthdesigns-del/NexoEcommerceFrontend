import axios from 'axios';
import { tokens } from '../lib/tokens';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
const NORMAL_TIMEOUT = 30000;
const UPLOAD_TIMEOUT = 600000;

const api = axios.create({ baseURL: API_URL, timeout: NORMAL_TIMEOUT, withCredentials: false });

/* Guests are identified by a random id sent as a header, so there is no cookie to forge cross-site. */
const cartSession = () => {
  let id = localStorage.getItem('cart_session');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('cart_session', id);
  }
  return id;
};

/* Refresh tokens rotate, so parallel requests (and other tabs) must not refresh twice at once. */
let refreshing = null;
export const refresh = () => {
  const run = () => axios
    .post(`${API_URL}/auth/refresh`, null, {
      timeout: NORMAL_TIMEOUT, withCredentials: true, headers: { 'X-Requested-With': 'nexo' },
    })
    .then(({ data }) => tokens.set(data.access_token))
    .catch((error) => {
      if ([401, 403].includes(error.response?.status)) tokens.clear();
      throw error;
    });
  refreshing ||= (navigator.locks ? navigator.locks.request('nexo-refresh', run) : run())
    .finally(() => { refreshing = null; });
  return refreshing;
};

api.interceptors.request.use(async (config) => {
  if (config.data instanceof FormData) {
    config.timeout = UPLOAD_TIMEOUT;
    delete config.headers['Content-Type'];
  }
  const isAuthCall = (config.url || '').startsWith('/auth/');
  /* After a page reload the access token is gone from memory: get a new one first. */
  if (!tokens.get() && tokens.hasSession() && !isAuthCall) await refresh().catch(() => {});
  if (tokens.get()) config.headers.Authorization = `Bearer ${tokens.get()}`;
  if (isAuthCall) {
    config.withCredentials = true;
    config.headers['X-Requested-With'] = 'nexo';
  }
  if (config.url?.startsWith('/cart')) config.headers['X-Cart-Session'] = cartSession();
  return config;
});

/* Identical GETs that are already in flight share one request. */
const inFlight = new Map();
const send = api.get.bind(api);
api.get = (url, config = {}) => {
  if (config.signal || config.responseType) return send(url, config);
  const key = `${url}|${JSON.stringify(config.params || {})}|${tokens.get() || ''}`;
  if (!inFlight.has(key)) inFlight.set(key, send(url, config).finally(() => inFlight.delete(key)));
  return inFlight.get(key);
};

api.interceptors.response.use(undefined, async (error) => {
  const request = error.config;
  if (!request) return Promise.reject(error);

  const method = request.method?.toLowerCase();
  const transient = !error.response || [502, 503, 504].includes(error.response.status);
  if (method === 'get' && transient && !axios.isCancel(error) && (request._retries || 0) < 2) {
    request._retries = (request._retries || 0) + 1;
    await new Promise((resolve) => setTimeout(resolve, 1000 * request._retries));
    return api.request(request);
  }

  const isAuthCall = /\/auth\/(login|refresh|logout|google)/.test(request.url || '');
  if (error.response?.status === 401 && !request._retried && !isAuthCall && tokens.hasSession()) {
    request._retried = true;
    try {
      await refresh();
      return api.request(request);
    } catch {
      tokens.clear();
      if (!/\/(signin|signup)/.test(window.location.pathname)) window.location.href = '/signin';
    }
  }
  return Promise.reject(error);
});

export const getErrorMessage = (error) => {
  const detail = error.response?.data?.detail;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) return detail.map((item) => item.msg).join(', ');
  if (error.code === 'ECONNABORTED') return 'The request took too long. Check your connection and try again.';
  return error.response?.data?.message || error.message || 'Something went wrong. Please try again.';
};

export default api;
