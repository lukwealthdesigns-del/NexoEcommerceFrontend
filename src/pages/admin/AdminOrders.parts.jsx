/* Data, helpers and small components used by AdminOrders. */
import { optimized } from '../../lib/media';
import { useState } from 'react';
import { Truck, CheckCircle, Clock, XCircle, RotateCcw, Package, MapPin, Copy, AlertTriangle, Box } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import toast from 'react-hot-toast';

export const STATUSES = [
  'pending',
  'processing',
  'shipped',
  'out_for_delivery',
  'delivered',
  'delivery_failed',
  'refund_requested',
  'cancelled',
  'refunded',
];

export const STATUS_META = {
  pending: {
    label: 'Pending',
    icon: Clock,
    className:
      'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20',
  },
  processing: {
    label: 'Processing',
    icon: Package,
    className:
      'bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/20',
  },
  shipped: {
    label: 'Shipped',
    icon: Truck,
    className:
      'bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-400/10 dark:text-indigo-300 dark:ring-indigo-400/20',
  },
  out_for_delivery: {
    label: 'Out for delivery',
    icon: Truck,
    className:
      'bg-purple-50 text-purple-700 ring-purple-200 dark:bg-purple-400/10 dark:text-purple-300 dark:ring-purple-400/20',
  },
  delivered: {
    label: 'Delivered',
    icon: CheckCircle,
    className:
      'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20',
  },
  delivery_failed: {
    label: 'Delivery failed',
    icon: AlertTriangle,
    className:
      'bg-red-50 text-red-700 ring-red-200 dark:bg-red-400/10 dark:text-red-300 dark:ring-red-400/20',
  },
  refund_requested: {
    label: 'Refund requested',
    icon: RotateCcw,
    className:
      'bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-400/10 dark:text-orange-300 dark:ring-orange-400/20',
  },
  cancelled: {
    label: 'Cancelled',
    icon: XCircle,
    className:
      'bg-red-50 text-red-700 ring-red-200 dark:bg-red-400/10 dark:text-red-300 dark:ring-red-400/20',
  },
  refunded: {
    label: 'Refunded',
    icon: RotateCcw,
    className:
      'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-400/10 dark:text-slate-300 dark:ring-slate-400/20',
  },
};

export const getStatusMeta = (status) =>
  STATUS_META[status] || {
    label: status || 'Unknown',
    icon: Clock,
    className:
      'bg-gray-100 text-gray-700 ring-gray-200 dark:bg-gray-400/10 dark:text-gray-300 dark:ring-gray-400/20',
  };

export const formatStatus = (status) =>
  getStatusMeta(status).label;

export const formatDateTime = (value) => {
  if (!value) return '—';

  try {
    return new Date(value).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return value;
  }
};

export const formatAddress = (address) => {
  if (!address) return 'No address provided';

  if (typeof address === 'string') {
    try {
      const parsed = JSON.parse(address);
      if (parsed && typeof parsed === 'object') {
        return Object.values(parsed)
          .filter(
            (value) =>
              value !== null &&
              value !== undefined &&
              String(value).trim() !== ''
          )
          .map(String)
          .join(', ');
      }
    } catch {
      return address;
    }

    return address;
  }

  try {
    return Object.entries(address)
      .filter(
        ([, value]) =>
          value !== null &&
          value !== undefined &&
          String(value).trim() !== ''
      )
      .map(([, value]) => String(value))
      .join(', ');
  } catch {
    return String(address);
  }
};

export const parseImages = (images) => {
  if (Array.isArray(images)) return images.filter(Boolean);

  if (typeof images === 'string') {
    try {
      const parsed = JSON.parse(images);
      if (Array.isArray(parsed)) return parsed.filter(Boolean);
      if (typeof parsed === 'string') return [parsed];
    } catch {
      return images.trim() ? [images] : [];
    }
  }

  return [];
};

export const getProductImages = (order) => {
  const productImages = parseImages(order?.product?.images);
  const singleImage =
    order?.product?.image ||
    order?.product_image ||
    order?.product?.image_url;

  if (productImages.length) return productImages;
  return singleImage ? [singleImage] : [];
};

export const getProductImage = (order) =>
  getProductImages(order)[0] || null;

export const normalizeOrder = (order) => {
  if (!order) return order;

  return {
    ...order,
    history:
      order.history ||
      order.status_history ||
      order.order_status_history ||
      [],
  };
};

export const StatusBadge = ({ status }) => {
  const meta = getStatusMeta(status);
  const Icon = meta.icon;

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full px-2.5 py-1
        text-xs font-semibold ring-1 ring-inset whitespace-nowrap
        ${meta.className}
      `}
    >
      <Icon className="h-3.5 w-3.5" />
      {meta.label}
    </span>
  );
};

export const PaymentBadge = ({ status }) => {
  const normalized = String(status || '').toLowerCase();
  const paid = [
    'paid',
    'success',
    'successful',
    'completed',
    'verified',
  ].includes(normalized);

  return (
    <span
      className={`
        inline-flex items-center rounded-full px-2.5 py-1
        text-xs font-semibold
        ${
          paid
            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300'
            : 'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300'
        }
      `}
    >
      {status || 'pending'}
    </span>
  );
};

export const CopyButton = ({ value, label = 'Copy' }) => {
  if (!value) return null;

  const copy = async (event) => {
    event.stopPropagation();

    try {
      await navigator.clipboard.writeText(String(value));
      toast.success(`${label} copied`);
    } catch {
      toast.error('Unable to copy');
    }
  };

  return (
    <button aria-label="Copy"
      type="button"
      onClick={copy}
      title={`Copy ${label}`}
      className="
        inline-flex items-center justify-center rounded-lg p-1.5
        text-gray-500 dark:text-gray-400 transition hover:bg-gray-100 hover:text-gray-700
        dark:hover:bg-gray-700 dark:hover:text-gray-200
      "
    >
      <Copy className="h-3.5 w-3.5" />
    </button>
  );
};

export const SummaryCard = ({ title, value, icon: Icon, description }) => (
  <div className="
    rounded-2xl border border-gray-200 bg-white p-4 shadow-sm
    dark:border-gray-800 dark:bg-gray-800
  ">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {title}
        </p>
        <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
          {value}
        </p>
        {description && (
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {description}
          </p>
        )}
      </div>

      <div className="
        flex h-10 w-10 shrink-0 items-center justify-center rounded-xl
        bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200
      ">
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </div>
);

export const InfoRow = ({ icon: Icon, label, value, copy }) => (
  <div className="flex gap-3">
    <div className="mt-0.5 text-gray-500 dark:text-gray-400">
      <Icon className="h-4 w-4" />
    </div>

    <div className="min-w-0 flex-1">
      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
        {label}
      </p>

      <div className="mt-0.5 flex min-w-0 items-center gap-1">
        <p className="min-w-0 break-words text-sm font-medium text-gray-900 dark:text-gray-100">
          {value || '—'}
        </p>
        {copy && <CopyButton value={value} label={label} />}
      </div>
    </div>
  </div>
);

export const OrderProduct = ({ order, compact = false }) => {
  const image = getProductImage(order);
  const product = order?.product;

  return (
    <div className={`
      flex min-w-0 gap-3
      ${compact ? '' : 'rounded-xl border border-gray-200 p-3 dark:border-gray-700'}
    `}>
      <div className="
        h-16 w-16 shrink-0 overflow-hidden rounded-xl border
        border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-700
      ">
        {image ? (
          <img
            src={optimized(image)}
            alt={product?.name || product?.title || 'Product'}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-500 dark:text-gray-400">
            <Box className="h-6 w-6" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
          {product?.name || product?.title || 'Product unavailable'}
        </p>

        {product?.sku && (
          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            SKU: {product.sku}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
          <span>Qty: {order.quantity || 0}</span>
          <span>{formatCurrency(order.unit_price || 0)} each</span>
        </div>
      </div>
    </div>
  );
};

export const Timeline = ({ history = [] }) => {
  if (!history.length) {
    return (
      <div className="
        rounded-xl border border-dashed border-gray-300 p-5 text-sm
        text-gray-500 dark:border-gray-700 dark:text-gray-400
      ">
        No status history is available for this order.
      </div>
    );
  }

  return (
    <div className="relative ml-2">
      {history.map((item, index) => {
        const last = index === history.length - 1;

        return (
          <div
            key={item.id || `${item.created_at}-${index}`}
            className="relative flex gap-4 pb-6 last:pb-0"
          >
            {!last && (
              <div className="
                absolute left-[7px] top-5 h-full w-px
                bg-gray-200 dark:bg-gray-700
              " />
            )}

            <div className="
              relative mt-1 h-4 w-4 shrink-0 rounded-full border-2
              border-white bg-brand-orange shadow dark:border-gray-800
            " />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={item.new_status || item.status} />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formatDateTime(item.created_at)}
                </span>
              </div>

              {item.old_status && (
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  From <strong>{formatStatus(item.old_status)}</strong>
                </p>
              )}

              {(item.note || item.notes) && (
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                  {item.note || item.notes}
                </p>
              )}

              {item.tracking_number && (
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Tracking: {item.tracking_number}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const SectionHeading = ({ icon: Icon, title }) => (
  <div className="mb-3 flex items-center gap-2">
    <div className="
      flex h-8 w-8 items-center justify-center rounded-lg
      bg-orange-50 text-brand-orange dark:bg-orange-400/10
    ">
      <Icon className="h-4 w-4" />
    </div>
    <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
  </div>
);

export const InfoCard = ({ icon: Icon, title, children }) => (
  <div className="rounded-2xl border border-gray-200 p-4 dark:border-gray-800">
    {title && (
      <div className="mb-4 flex items-center gap-2">
        {Icon && <Icon className="h-4 w-4 text-gray-500 dark:text-gray-400" />}
        <h4 className="text-sm font-bold text-gray-900 dark:text-white">
          {title}
        </h4>
      </div>
    )}
    <div className="space-y-4">{children}</div>
  </div>
);

export const MiniValue = ({ label, value }) => (
  <div>
    <p className="text-[11px] font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
      {label}
    </p>
    <p className="mt-0.5 text-sm font-semibold text-gray-900 dark:text-white">
      {value ?? '—'}
    </p>
  </div>
);

export const PriceRow = ({ label, value, strong = false }) => (
  <div className={`
    flex items-center justify-between gap-4 py-1.5
    ${
      strong
        ? 'text-base font-bold text-gray-950 dark:text-white'
        : 'text-sm text-gray-600 dark:text-gray-300'
    }
  `}>
    <span>{label}</span>
    <span>{value}</span>
  </div>
);

export const AddressCard = ({ title, address }) => (
  <div className="rounded-2xl border border-gray-200 p-4 dark:border-gray-800">
    <div className="flex items-center gap-2">
      <MapPin className="h-4 w-4 text-gray-500 dark:text-gray-400" />
      <h4 className="text-sm font-bold text-gray-900 dark:text-white">
        {title}
      </h4>
    </div>
    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600 dark:text-gray-300">
      {formatAddress(address)}
    </p>
  </div>
);

export const ProductGallery = ({ images, productName }) => {
  const [active, setActive] = useState(0);

  const validImages = Array.isArray(images)
    ? images.filter(Boolean)
    : [];

  if (!validImages.length) {
    return (
      <div className="
        flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl
        bg-gray-100 text-gray-400 dark:bg-gray-800
      ">
        <Box className="h-8 w-8" />
      </div>
    );
  }

  const current =
    validImages[Math.min(active, validImages.length - 1)];

  return (
    <div className="w-24 shrink-0">
      <div className="
        h-24 w-24 overflow-hidden rounded-2xl border border-gray-200
        bg-gray-100 dark:border-gray-700 dark:bg-gray-800
      ">
        <img loading="lazy" decoding="async"
          src={optimized(current)}
          alt={productName}
          className="h-full w-full object-cover"
        />
      </div>

      {validImages.length > 1 && (
        <div className="mt-2 flex gap-1.5 overflow-x-auto">
          {validImages.slice(0, 5).map((image, index) => (
            <button
              type="button"
              key={`${image}-${index}`}
              onClick={() => setActive(index)}
              className={`
                h-8 w-8 shrink-0 overflow-hidden rounded-md border
                ${
                  active === index
                    ? 'border-brand-orange'
                    : 'border-gray-200 dark:border-gray-700'
                }
              `}
            >
              <img loading="lazy" decoding="async" src={optimized(image)} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
