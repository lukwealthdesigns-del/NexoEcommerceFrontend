/* Data, helpers and small components used by AdminProducts. */


export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  if (imagePath.startsWith('http')) return imagePath;
  if (imagePath.startsWith('data:')) return imagePath;
  return `${window.location.origin}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
};

export const getSellerName = (product) =>

  product.seller_name || product.seller?.username || product.seller?.name || 'Unknown Seller';

export const PROFILE_SENSITIVE_KEY = /(password|passwd|secret|token|credential|api.?key|access.?key|refresh|otp|session|private.?key|hash)/i;

export const PROFILE_CORE_KEYS = new Set([
  'id', 'user_id', 'full_name', 'first_name', 'last_name', 'name', 'username',
  'email', 'phone', 'phone_number', 'join_date', 'created_at', 'createdat',
  'total_posts', 'rejected_posts', 'flagged_posts', 'rejected', 'flagged', 'other_posts',
  'is_verified', 'verified', 'is_active', 'active', 'status', 'role', 'user_type',
  'address', 'city', 'state', 'country', 'business_name', 'website', 'bio',
  'avatar_url', 'profile_image', 'profile_picture', 'image_url', 'photo_url',
  'updated_at', 'updatedat', 'email_verified', 'phone_verified',
  'is_suspended', 'is_premium', 'premium_plan'
]);

export const getAdditionalSellerFields = (seller) => Object.entries(seller || {})
  .filter(([key, value]) => {
    const normalizedKey = key.toLowerCase();
    return !PROFILE_SENSITIVE_KEY.test(key)
      && !PROFILE_CORE_KEYS.has(normalizedKey)
      && value !== null
      && value !== undefined
      && String(value).trim() !== ''
      && ['string', 'number', 'boolean'].includes(typeof value);
  })
  .map(([key, value]) => ({
    label: key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').replace(/^./, (char) => char.toUpperCase()),
    value: typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value)
  }));

export const getDisplayName = (seller) => {
  if (!seller) return 'Unknown Seller';
  const firstAndLast = [seller.first_name, seller.last_name].filter(Boolean).join(' ').trim();
  return seller.full_name || seller.name || firstAndLast || seller.username || seller.email || 'Unknown Seller';
};
