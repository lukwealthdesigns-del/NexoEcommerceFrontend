// Ask Cloudinary for WebP/AVIF at a sensible size. Other URLs are returned unchanged.
export const optimized = (url, width = 640) =>
  typeof url === 'string' && url.includes('res.cloudinary.com') && url.includes('/image/upload/') && !url.includes('f_auto')
    ? url.replace('/image/upload/', `/image/upload/f_auto,q_auto,c_limit,w_${width}/`)
    : url;
