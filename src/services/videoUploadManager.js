import api, { getErrorMessage } from './api';

// Uploads live outside React components, so route changes do not cancel them.
// A component can unmount/remount and subscribe to the same in-flight job.
const jobs = new Map();
const listeners = new Map();

const publish = (productId, next) => {
  const current = { ...(jobs.get(productId) || {}), ...next, productId };
  jobs.set(productId, current);
  listeners.get(productId)?.forEach((listener) => listener(current));
};

export const getVideoUploadState = (productId) => jobs.get(String(productId)) || null;

export const subscribeVideoUpload = (productId, listener) => {
  const key = String(productId);
  if (!listeners.has(key)) listeners.set(key, new Set());
  listeners.get(key).add(listener);
  const current = jobs.get(key);
  if (current) listener(current);
  return () => {
    listeners.get(key)?.delete(listener);
    if (listeners.get(key)?.size === 0) listeners.delete(key);
  };
};

export const startProductVideoUpload = (productId, file) => {
  const key = String(productId);
  const existing = jobs.get(key);
  if (existing?.status === 'uploading') return existing.promise;

  const form = new FormData();
  form.append('video', file);
  publish(key, { status: 'uploading', progress: 0, loaded: 0, total: file.size, error: null, fileName: file.name });

  const promise = api.put(`/products/${key}`, form, {
    timeout: 10 * 60 * 1000,
    onUploadProgress: (event) => {
      const total = event.total || file.size || 0;
      const loaded = Math.min(event.loaded || 0, total || event.loaded || 0);
      const progress = total > 0 ? Math.min(99, Math.round((loaded / total) * 100)) : null;
      publish(key, { status: 'uploading', progress, loaded, total });
    },
  }).then(({ data }) => {
    publish(key, { status: 'success', progress: 100, data, error: null });
    return data;
  }).catch((error) => {
    const message = getErrorMessage(error);
    publish(key, { status: 'error', progress: null, error: message });
    throw error;
  });

  publish(key, { status: 'uploading', progress: 0, promise, fileName: file.name });
  return promise;
};

export const clearVideoUploadState = (productId) => {
  const key = String(productId);
  if (jobs.get(key)?.status !== 'uploading') {
    jobs.delete(key);
    listeners.get(key)?.forEach((listener) => listener(null));
  }
};
