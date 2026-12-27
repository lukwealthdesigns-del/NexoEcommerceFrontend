/* Data, helpers and small components used by ProductDetailPage. */
import { API_URL } from '../../services/api';

export const getMediaUrl = (path) => {
  if (!path) return null;

  if (path.startsWith('http')) return path;
  if (path.startsWith('data:')) return path;

  return `${API_URL}${path}`;
};

export const isProductBoostActive = (product) => {
  if (product?.is_boosted !== true || !product?.boosted_until) {
    return false;
  }

  const expiryTime = new Date(product.boosted_until).getTime();

  return Number.isFinite(expiryTime) && expiryTime > Date.now();
};

export const formatDateTimeLocal = (value) => {
  if (!value) return '';

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) return '';

  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset)
    .toISOString()
    .slice(0, 16);
};
