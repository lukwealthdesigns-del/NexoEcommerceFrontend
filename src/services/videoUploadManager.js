import api, { getErrorMessage } from './api';

// A module-level manager keeps uploads alive across React route changes.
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
  if (jobs.has(key)) listener(jobs.get(key));
  return () => {
    listeners.get(key)?.delete(listener);
    if (!listeners.get(key)?.size) listeners.delete(key);
  };
};

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

export const startProductVideoUpload = (productId, file) => {
  const key = String(productId);
  const existing = jobs.get(key);
  if (existing?.status === 'uploading' || existing?.status === 'processing') return existing.promise;
  const form = new FormData();
  form.append('video', file);
  publish(key, { status: 'uploading', progress: 0, loaded: 0, total: file.size, error: null, fileName: file.name });

  const promise = api.post(`/products/${key}/video`, form, {
    timeout: 10 * 60 * 1000,
    onUploadProgress: (event) => {
      const total = event.total || file.size || 0;
      const loaded = Math.min(event.loaded || 0, total || event.loaded || 0);
      publish(key, { status: 'uploading', progress: total ? Math.min(99, Math.round(loaded * 100 / total)) : null, loaded, total });
    },
  }).then(async ({ data }) => {
    publish(key, { status: 'processing', progress: 100, data, error: null });
    // Cloudinary storage and product attachment happen in the durable backend worker.
    for (let attempt = 0; attempt < 180; attempt += 1) {
      await wait(2000);
      const response = await api.get(`/products/${key}/video/status`, { timeout: 30000 });
      if (response.data?.status === 'success') {
        publish(key, { status: 'success', progress: 100, data: response.data, error: null });
        return response.data;
      }
      if (response.data?.status === 'failed') throw new Error(response.data.error || 'Video processing failed');
    }
    throw new Error('Video is still processing. Check your listing again shortly.');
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
  if (!['uploading', 'processing'].includes(jobs.get(key)?.status)) {
    jobs.delete(key);
    listeners.get(key)?.forEach((listener) => listener(null));
  }
};
