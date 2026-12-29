import Select from '../../components/ui/Select';
import { confirmDialog } from '../../lib/dialog';
import { optimized } from '../../lib/media';
import React, { useEffect, useMemo, useState } from 'react';

import {
  Search,
  RefreshCw,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  RotateCcw,
  Package,
  CreditCard,
  User,
  Store,
  MapPin,
  ExternalLink,
  Copy,
  ChevronRight,
  ChevronDown,
  Calendar,
  Hash,
  Phone,
  Mail,
  AlertTriangle,
  CircleDollarSign,
  Box,
  X,
} from 'lucide-react';

import { adminService } from '../../services/admin';
import {
  formatCurrency,
  formatDate,
} from '../../utils/formatters';

import toast from 'react-hot-toast';
import {
  STATUSES,
  formatStatus,
  formatDateTime,
  getProductImages,
  getProductImage,
  normalizeOrder,
  StatusBadge,
  PaymentBadge,
  SummaryCard,
  InfoRow,
  OrderProduct,
  Timeline,
  SectionHeading,
  InfoCard,
  MiniValue,
  PriceRow,
  AddressCard,
  ProductGallery,
} from './AdminOrders.parts';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);
  const [savingId, setSavingId] = useState(null);
  const [tracking, setTracking] = useState({});
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState(null);

  const limit = 20;

  const loadOrders = async () => {
    setLoading(true);

    try {
      const data = await adminService.getAllOrders({
        page,
        limit,
        status: status === 'all' ? undefined : status,
        search: search.trim() || undefined,
      });

      const fetchedOrders = Array.isArray(data.orders)
        ? data.orders
        : [];

      setOrders(fetchedOrders.map(normalizeOrder));
      setTotalOrders(Number(data.total || 0));

      setTotalPages(
        Number(
          data.total_pages ||
          Math.max(1, Math.ceil(Number(data.total || 0) / limit))
        )
      );
    } catch (error) {
      console.error('Failed to load orders:', error);
      toast.error(
        error?.response?.data?.detail ||
        error?.message ||
        'Failed to load orders'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadOrders();
    }, search.trim() ? 350 : 0);

    return () => clearTimeout(timer);
  }, [page, status, search]);

  const refreshSelectedOrder = async (orderId) => {
    if (!orderId) return;

    try {
      const fresh = normalizeOrder(
        await adminService.getOrder(orderId)
      );

      setSelectedOrder(fresh);

      setOrders((current) =>
        current.map((item) =>
          item.id === orderId
            ? { ...item, ...fresh }
            : item
        )
      );

      return fresh;
    } catch (error) {
      console.error('Failed to refresh order details:', error);
      return null;
    }
  };

  const openOrder = async (order) => {
    if (!order?.id) {
      toast.error('This order does not have a valid ID');
      return;
    }

    setSelectedOrder(normalizeOrder(order));
    setDetailLoading(true);

    try {
      const fresh = normalizeOrder(
        await adminService.getOrder(order.id)
      );

      setSelectedOrder(fresh);
    } catch (error) {
      console.error('Failed to load order details:', error);
      toast.error(
        error?.response?.data?.detail ||
        'Could not refresh order details'
      );
    } finally {
      setDetailLoading(false);
    }
  };

  const updateStatus = async (order, nextStatus, extra = {}) => {
    if (!order?.id) {
      toast.error('Order ID is missing');
      return;
    }

    setSavingId(order.id);

    const currentTracking = tracking[order.id] || {};

    try {
      await adminService.updateOrderStatus(
        order.id,
        nextStatus,
        {
          tracking_number:
            currentTracking.tracking_number ??
            order.tracking_number ??
            extra.tracking_number ??
            '',

          tracking_url:
            currentTracking.tracking_url ??
            order.tracking_url ??
            extra.tracking_url ??
            '',

          estimated_delivery:
            currentTracking.estimated_delivery ??
            order.estimated_delivery ??
            extra.estimated_delivery ??
            '',

          notes: extra.notes || extra.note || '',
        }
      );

      toast.success(
        `Order ${order.order_number || order.id} updated`
      );

      await loadOrders();
      await refreshSelectedOrder(order.id);
    } catch (error) {
      console.error('Failed to update order:', error);

      toast.error(
        error?.response?.data?.detail ||
        error?.message ||
        'Failed to update order'
      );
    } finally {
      setSavingId(null);
    }
  };

  const refund = async (order) => {
    if (!order?.id) {
      toast.error('Order ID is missing');
      return;
    }

    if (String(order.payment_status || '').toLowerCase() !== 'paid') {
      toast.error('Only paid orders can be refunded');
      return;
    }

    const confirmed = await confirmDialog(
      `Process a real Paystack refund for ${
        order.order_number || order.id
      }?`
    );

    if (!confirmed) return;

    setSavingId(order.id);

    try {
      await adminService.processRefund(order.id);

      toast.success('Refund processed successfully');

      await loadOrders();
      await refreshSelectedOrder(order.id);
    } catch (error) {
      console.error('Refund failed:', error);

      toast.error(
        error?.response?.data?.detail ||
        error?.message ||
        'Refund failed'
      );
    } finally {
      setSavingId(null);
    }
  };

  const visibleOrders = useMemo(
    () => orders,
    [orders]
  );

  const pageStats = useMemo(() => {
    const paid = orders.filter((order) =>
      ['paid', 'success', 'successful', 'completed', 'verified'].includes(
        String(order.payment_status || '').toLowerCase()
      )
    ).length;

    const delivered = orders.filter(
      (order) => order.status === 'delivered'
    ).length;

    const pending = orders.filter(
      (order) => order.status === 'pending'
    ).length;

    return { paid, delivered, pending };
  }, [orders]);

  const updateTrackingField = (orderId, field, value) => {
    setTracking((current) => ({
      ...current,
      [orderId]: {
        ...(current[orderId] || {}),
        [field]: value,
      },
    }));
  };

  return (
    <div className="
      min-h-screen bg-gray-50 px-3 py-4 sm:px-5 sm:py-6 lg:px-8
      dark:bg-gray-950
    ">
      <div className="mx-auto max-w-[1600px]">

        {/* HEADER */}

        <div className="
          mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between
        ">
          <div>
            <div className="
              mb-2 flex items-center gap-2 text-xs font-semibold
              uppercase tracking-wider text-brand-orange
            ">
              <Package className="h-4 w-4" />
              Marketplace operations
            </div>

            <h1 className="
              text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl
              dark:text-white
            ">
              Order Management
            </h1>

            <p className="
              mt-1 max-w-2xl text-sm leading-6 text-gray-500
              dark:text-gray-400
            ">
              Manage orders, products, payments, fulfillment, delivery,
              tracking and refunds from one place.
            </p>
          </div>

          <button
            type="button"
            onClick={loadOrders}
            disabled={loading}
            className="
              inline-flex w-full items-center justify-center gap-2 rounded-xl
              border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold
              text-gray-700 shadow-sm transition hover:bg-gray-50
              disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto
              dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200
              dark:hover:bg-gray-750
            "
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
            />
            Refresh
          </button>
        </div>

        {/* SUMMARY */}

        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <SummaryCard
            title="Total orders"
            value={totalOrders}
            icon={Package}
            description="Across all pages"
          />
          <SummaryCard
            title="Paid"
            value={pageStats.paid}
            icon={CreditCard}
            description="On current page"
          />
          <SummaryCard
            title="Pending"
            value={pageStats.pending}
            icon={Clock}
            description="On current page"
          />
          <SummaryCard
            title="Delivered"
            value={pageStats.delivered}
            icon={CheckCircle}
            description="On current page"
          />
        </div>

        {/* FILTERS */}

        <div className="
          mb-5 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm
          sm:p-4 dark:border-gray-800 dark:bg-gray-800
        ">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search className="
                absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2
                text-gray-500 dark:text-gray-400
              " />

              <input aria-label="Search order, customer, product, seller or ID..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search order, customer, product, seller or ID..."
                className="
                  h-11 w-full rounded-xl border border-gray-200 bg-gray-50
                  pl-10 pr-4 text-sm outline-none transition
                  placeholder:text-gray-400 focus:border-brand-orange
                  focus:ring-2 focus:ring-brand-orange/10
                  dark:border-gray-700 dark:bg-gray-900 dark:text-white
                "
              />
            </div>

            <Select aria-label="Choose an option"
              value={status}
              onChange={(event) => {
                setPage(1);
                setStatus(event.target.value);
              }}
              className="
                h-11 w-full rounded-xl border border-gray-200 bg-gray-50
                px-3 text-sm font-medium text-gray-700 outline-none
                focus:border-brand-orange dark:border-gray-700
                dark:bg-gray-900 dark:text-gray-200 sm:w-52
              "
            >
              <option value="all">All statuses</option>
              {STATUSES.map((value) => (
                <option key={value} value={value}>
                  {formatStatus(value)}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {/* DESKTOP TABLE */}

        <div className="
          hidden overflow-hidden rounded-2xl border border-gray-200
          bg-white shadow-sm lg:block dark:border-gray-800 dark:bg-gray-800
        ">
          {loading ? (
            <div className="flex min-h-[420px] items-center justify-center">
              <div className="
                h-10 w-10 animate-spin rounded-full border-2
                border-gray-200 border-b-brand-orange
              " />
            </div>
          ) : visibleOrders.length === 0 ? (
            <div className="
              flex min-h-[420px] flex-col items-center justify-center
              px-6 text-center
            ">
              <Package className="mb-3 h-10 w-10 text-gray-300" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                No orders found
              </h3>
              <p className="mt-1 max-w-md text-sm text-gray-500 dark:text-gray-400">
                Try changing your search or status filter.
              </p>
            </div>
          ) : (
            <div tabIndex={0} className="overflow-x-auto">
              <table className="w-full min-w-[1200px] text-sm">
                <thead>
                  <tr className="
                    border-b border-gray-200 bg-gray-50
                    dark:border-gray-700 dark:bg-gray-900/50
                  ">
                    {[
                      'Order',
                      'Product',
                      'Customer',
                      'Amount',
                      'Payment',
                      'Status',
                      'Action',
                    ].map((heading) => (
                      <th
                        key={heading}
                        className={`
                          px-5 py-4 text-xs font-semibold uppercase
                          tracking-wide text-gray-500
                          ${heading === 'Action' ? 'text-right' : 'text-left'}
                        `}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {visibleOrders.map((order) => (
                    <tr
                      key={order.id}
                      onClick={() => openOrder(order)}
                      className="
                        cursor-pointer border-b border-gray-100
                        transition hover:bg-gray-50 dark:border-gray-700
                        dark:hover:bg-gray-750
                      "
                    >
                      <td className="px-5 py-4 align-top">
                        <div className="flex items-start gap-2">
                          <div className="mt-0.5 rounded-lg bg-gray-100 p-2 dark:bg-gray-700">
                            <Hash className="h-4 w-4 text-gray-500" />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {order.order_number || order.id}
                            </div>
                            <div className="mt-1 text-xs text-gray-500">
                              {formatDate(order.created_at)}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="max-w-[320px] px-5 py-4 align-top">
                        <OrderProduct order={order} compact />
                      </td>

                      <td className="px-5 py-4 align-top">
                        <div className="font-medium text-gray-900 dark:text-white">
                          {order.customer_name || 'Unknown'}
                        </div>
                        {order.customer_email && (
                          <div className="mt-1 max-w-[190px] truncate text-xs text-gray-500">
                            {order.customer_email}
                          </div>
                        )}
                      </td>

                      <td className="px-5 py-4 align-top">
                        <div className="font-bold text-gray-900 dark:text-white">
                          {formatCurrency(order.total_price || 0)}
                        </div>
                        <div className="mt-1 text-xs text-gray-500">
                          Qty: {order.quantity || 0}
                        </div>
                      </td>

                      <td className="px-5 py-4 align-top">
                        <PaymentBadge status={order.payment_status} />
                        <div className="mt-2 text-xs capitalize text-gray-500">
                          {order.payment_method || '—'}
                        </div>
                      </td>

                      <td className="px-5 py-4 align-top">
                        <StatusBadge status={order.status} />
                        {order.tracking_number && (
                          <div className="mt-2 max-w-[150px] truncate text-xs text-gray-500">
                            {order.tracking_number}
                          </div>
                        )}
                      </td>

                      <td className="px-5 py-4 text-right align-top">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            openOrder(order);
                          }}
                          className="
                            inline-flex items-center gap-1 rounded-lg px-3 py-2
                            text-xs font-semibold text-brand-orange
                            hover:bg-orange-50 dark:hover:bg-orange-400/10
                          "
                        >
                          Details
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* MOBILE / TABLET CARDS */}

        <div className="space-y-3 lg:hidden">
          {loading ? (
            <div className="
              flex min-h-[360px] items-center justify-center rounded-2xl
              border border-gray-200 bg-white dark:border-gray-800
              dark:bg-gray-800
            ">
              <div className="
                h-9 w-9 animate-spin rounded-full border-2
                border-gray-200 border-b-brand-orange
              " />
            </div>
          ) : visibleOrders.length === 0 ? (
            <div className="
              rounded-2xl border border-gray-200 bg-white px-5 py-16
              text-center dark:border-gray-800 dark:bg-gray-800
            ">
              <Package className="mx-auto mb-3 h-10 w-10 text-gray-300" />
              <p className="font-semibold text-gray-900 dark:text-white">
                No orders found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try another search or status.
              </p>
            </div>
          ) : (
            visibleOrders.map((order) => {
              const expanded = expandedMobile === order.id;

              return (
                <div
                  key={order.id}
                  className="
                    overflow-hidden rounded-2xl border border-gray-200
                    bg-white shadow-sm dark:border-gray-800 dark:bg-gray-800
                  "
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedMobile(expanded ? null : order.id)
                    }
                    className="flex w-full items-start gap-3 p-4 text-left"
                  >
                    <div className="
                      h-14 w-14 shrink-0 overflow-hidden rounded-xl
                      bg-gray-100 dark:bg-gray-700
                    ">
                      {getProductImage(order) ? (
                        <img loading="lazy" decoding="async"
                          src={optimized(getProductImage(order))}
                          alt={order.product?.name || 'Product'}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-gray-500 dark:text-gray-400">
                          <Box className="h-5 w-5" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-bold text-gray-900 dark:text-white">
                            {order.order_number || order.id}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-gray-500">
                            {order.product?.name ||
                              order.product?.title ||
                              'Product unavailable'}
                          </p>
                        </div>

                        {expanded ? (
                          <ChevronDown className="h-5 w-5 shrink-0 text-gray-500 dark:text-gray-400" />
                        ) : (
                          <ChevronRight className="h-5 w-5 shrink-0 text-gray-500 dark:text-gray-400" />
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <StatusBadge status={order.status} />
                        <PaymentBadge status={order.payment_status} />
                      </div>
                    </div>
                  </button>

                  {expanded && (
                    <div className="
                      border-t border-gray-100 px-4 pb-4 pt-4
                      dark:border-gray-700
                    ">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-gray-500">Customer</p>
                          <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                            {order.customer_name || 'Unknown'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">Total</p>
                          <p className="mt-1 text-sm font-bold text-gray-900 dark:text-white">
                            {formatCurrency(order.total_price || 0)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4">
                        <OrderProduct order={order} />
                      </div>

                      <button
                        type="button"
                        onClick={() => openOrder(order)}
                        className="
                          mt-4 flex w-full items-center justify-center gap-2
                          rounded-xl bg-gray-900 px-4 py-3 text-sm
                          font-semibold text-white transition hover:bg-gray-800
                          dark:bg-white dark:text-gray-900
                        "
                      >
                        View full order
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* PAGINATION */}

        {!loading && totalPages > 1 && (
          <div className="
            mt-5 flex flex-col gap-3 rounded-2xl border border-gray-200
            bg-white p-4 sm:flex-row sm:items-center sm:justify-between
            dark:border-gray-800 dark:bg-gray-800
          ">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Page{' '}
              <strong className="text-gray-900 dark:text-white">
                {page}
              </strong>{' '}
              of{' '}
              <strong className="text-gray-900 dark:text-white">
                {totalPages}
              </strong>
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={page === 1}
                onClick={() =>
                  setPage((value) => Math.max(1, value - 1))
                }
                className="
                  rounded-xl border border-gray-200 px-4 py-2 text-sm
                  font-semibold text-gray-700 disabled:cursor-not-allowed
                  disabled:opacity-40 dark:border-gray-700 dark:text-gray-200
                "
              >
                Previous
              </button>

              <button
                type="button"
                disabled={page === totalPages}
                onClick={() =>
                  setPage((value) => Math.min(totalPages, value + 1))
                }
                className="
                  rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold
                  text-white disabled:cursor-not-allowed disabled:opacity-40
                  dark:bg-white dark:text-gray-900
                "
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ORDER DETAIL DRAWER */}

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            type="button"
            aria-label="Close order details"
            onClick={() => setSelectedOrder(null)}
            className="
              absolute inset-0 cursor-default bg-black/40
              backdrop-blur-[2px]
            "
          />

          <aside className="
            relative flex h-full w-full max-w-2xl flex-col bg-white
            shadow-2xl dark:bg-gray-900
          ">
            {/* DRAWER HEADER */}

            <div className="
              flex items-start justify-between gap-4 border-b
              border-gray-200 px-5 py-4 sm:px-6 dark:border-gray-800
            ">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-lg font-bold text-gray-950 dark:text-white">
                    {selectedOrder.order_number || selectedOrder.id}
                  </h2>
                  <StatusBadge status={selectedOrder.status} />
                </div>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Created {formatDateTime(selectedOrder.created_at)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="
                  shrink-0 rounded-xl p-2 text-gray-400 hover:bg-gray-100
                  hover:text-gray-700 dark:hover:bg-gray-800
                "
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* DRAWER BODY */}

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {detailLoading && (
                <div className="
                  mb-4 rounded-xl bg-blue-50 px-4 py-3 text-sm
                  text-blue-700 dark:bg-blue-400/10 dark:text-blue-300
                ">
                  Refreshing order details...
                </div>
              )}

              {/* PRODUCT */}

              <section>
                <SectionHeading icon={Package} title="Product" />

                <div className="
                  rounded-2xl border border-gray-200 p-4
                  dark:border-gray-800
                ">
                  <div className="flex gap-4">
                    <ProductGallery
                      images={getProductImages(selectedOrder)}
                      productName={
                        selectedOrder.product?.name ||
                        selectedOrder.product?.title ||
                        'Product'
                      }
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {selectedOrder.product?.name ||
                          selectedOrder.product?.title ||
                          'Product unavailable'}
                      </h3>

                      {selectedOrder.product?.sku && (
                        <p className="mt-1 text-xs text-gray-500">
                          SKU: {selectedOrder.product.sku}
                        </p>
                      )}

                      {selectedOrder.product?.brand && (
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                          Brand: {selectedOrder.product.brand}
                        </p>
                      )}

                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <MiniValue
                          label="Quantity"
                          value={selectedOrder.quantity}
                        />
                        <MiniValue
                          label="Unit price"
                          value={formatCurrency(
                            selectedOrder.unit_price || 0
                          )}
                        />
                      </div>
                    </div>
                  </div>

                  {selectedOrder.product?.description && (
                    <div className="
                      mt-4 border-t border-gray-100 pt-4
                      dark:border-gray-800
                    ">
                      <p className="
                        text-xs font-semibold uppercase tracking-wide
                        text-gray-500
                      ">
                        Product description
                      </p>
                      <p className="
                        mt-2 whitespace-pre-wrap text-sm leading-6
                        text-gray-600 dark:text-gray-300
                      ">
                        {selectedOrder.product.description}
                      </p>
                    </div>
                  )}
                </div>
              </section>

              {/* CUSTOMER + SELLER */}

              <section className="mt-6">
                <SectionHeading icon={User} title="People" />

                <div className="grid gap-3 sm:grid-cols-2">
                  <InfoCard icon={User} title="Customer">
                    <InfoRow
                      icon={User}
                      label="Name"
                      value={
                        selectedOrder.customer_name ||
                        selectedOrder.buyer?.full_name ||
                        selectedOrder.buyer?.name
                      }
                    />
                    <InfoRow
                      icon={Mail}
                      label="Email"
                      value={
                        selectedOrder.customer_email ||
                        selectedOrder.buyer?.email
                      }
                      copy
                    />
                    <InfoRow
                      icon={Phone}
                      label="Phone"
                      value={
                        selectedOrder.customer_phone ||
                        selectedOrder.buyer?.phone
                      }
                      copy
                    />
                  </InfoCard>

                  <InfoCard icon={Store} title="Seller">
                    <InfoRow
                      icon={Store}
                      label="Name"
                      value={
                        selectedOrder.seller_name ||
                        selectedOrder.seller?.full_name ||
                        selectedOrder.seller?.name
                      }
                    />
                    <InfoRow
                      icon={Mail}
                      label="Email"
                      value={selectedOrder.seller?.email}
                      copy
                    />
                    <InfoRow
                      icon={Phone}
                      label="Phone"
                      value={selectedOrder.seller?.phone}
                      copy
                    />
                  </InfoCard>
                </div>
              </section>

              {/* PRICING */}

              <section className="mt-6">
                <SectionHeading
                  icon={CircleDollarSign}
                  title="Order summary"
                />

                <div className="
                  rounded-2xl border border-gray-200 p-4
                  dark:border-gray-800
                ">
                  <PriceRow
                    label="Subtotal"
                    value={formatCurrency(selectedOrder.subtotal || 0)}
                  />
                  <PriceRow
                    label="Delivery"
                    value={formatCurrency(selectedOrder.delivery_fee || 0)}
                  />
                  <PriceRow
                    label="Tax"
                    value={formatCurrency(selectedOrder.tax || 0)}
                  />
                  <PriceRow
                    label="Discount"
                    value={`-${formatCurrency(selectedOrder.discount || 0)}`}
                  />

                  <div className="
                    my-3 border-t border-gray-200 dark:border-gray-700
                  " />

                  <PriceRow
                    label="Total"
                    value={formatCurrency(selectedOrder.total_price || 0)}
                    strong
                  />
                </div>
              </section>

              {/* PAYMENT */}

              <section className="mt-6">
                <SectionHeading icon={CreditCard} title="Payment" />

                <InfoCard>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InfoRow
                      icon={CreditCard}
                      label="Payment status"
                      value={selectedOrder.payment_status}
                    />
                    <InfoRow
                      icon={CreditCard}
                      label="Method"
                      value={selectedOrder.payment_method}
                    />
                    <InfoRow
                      icon={Hash}
                      label="Reference"
                      value={selectedOrder.payment_reference}
                      copy
                    />
                  </div>
                </InfoCard>
              </section>

              {/* SHIPPING */}

              <section className="mt-6">
                <SectionHeading icon={MapPin} title="Addresses" />

                <div className="grid gap-3 sm:grid-cols-2">
                  <AddressCard
                    title="Shipping address"
                    address={selectedOrder.shipping_address}
                  />
                  <AddressCard
                    title="Billing address"
                    address={selectedOrder.billing_address}
                  />
                </div>
              </section>

              {/* TRACKING */}

              <section className="mt-6">
                <SectionHeading
                  icon={Truck}
                  title="Fulfillment & tracking"
                />

                <div className="
                  rounded-2xl border border-gray-200 p-4
                  dark:border-gray-800
                ">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InfoRow
                      icon={Truck}
                      label="Tracking number"
                      value={selectedOrder.tracking_number}
                      copy
                    />
                    <InfoRow
                      icon={Calendar}
                      label="Estimated delivery"
                      value={formatDateTime(
                        selectedOrder.estimated_delivery
                      )}
                    />
                    <InfoRow
                      icon={CheckCircle}
                      label="Delivered"
                      value={formatDateTime(selectedOrder.delivered_at)}
                    />
                    <InfoRow
                      icon={XCircle}
                      label="Cancelled"
                      value={formatDateTime(selectedOrder.cancelled_at)}
                    />
                  </div>

                  {selectedOrder.tracking_url && (
                    <a
                      href={selectedOrder.tracking_url}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        mt-4 inline-flex items-center gap-2 rounded-xl
                        bg-gray-100 px-4 py-2.5 text-sm font-semibold
                        text-gray-800 hover:bg-gray-200 dark:bg-gray-800
                        dark:text-gray-100 dark:hover:bg-gray-700
                      "
                    >
                      Open tracking page
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </section>

              {/* UPDATE */}

              <section className="mt-6">
                <SectionHeading
                  icon={RefreshCw}
                  title="Update order"
                />

                <div className="
                  rounded-2xl border border-gray-200 p-4
                  dark:border-gray-800
                ">
                  <div>
                    <label className="
                      mb-1.5 block text-xs font-semibold text-gray-500
                    ">
                      Order status
                    </label>

                    <Select aria-label="Order status"
                      disabled={savingId === selectedOrder.id}
                      value={selectedOrder.status || 'pending'}
                      onChange={(event) =>
                        updateStatus(selectedOrder, event.target.value)
                      }
                      className="
                        h-11 w-full rounded-xl border border-gray-200
                        bg-gray-50 px-3 text-sm font-medium outline-none
                        focus:border-brand-orange dark:border-gray-700
                        dark:bg-gray-800 dark:text-white
                      "
                    >
                      {STATUSES.map((value) => (
                        <option key={value} value={value}>
                          {formatStatus(value)}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div className="mt-4 grid gap-3">
                    <div>
                      <label className="
                        mb-1.5 block text-xs font-semibold text-gray-500
                      ">
                        Tracking number
                      </label>

                      <input aria-label="Tracking number"
                        value={
                          tracking[selectedOrder.id]?.tracking_number ??
                          selectedOrder.tracking_number ??
                          ''
                        }
                        onChange={(event) =>
                          updateTrackingField(
                            selectedOrder.id,
                            'tracking_number',
                            event.target.value
                          )
                        }
                        placeholder="Enter tracking number"
                        className="
                          h-11 w-full rounded-xl border border-gray-200
                          bg-gray-50 px-3 text-sm outline-none
                          focus:border-brand-orange dark:border-gray-700
                          dark:bg-gray-800 dark:text-white
                        "
                      />
                    </div>

                    <div>
                      <label className="
                        mb-1.5 block text-xs font-semibold text-gray-500
                      ">
                        Tracking URL
                      </label>

                      <input aria-label="Tracking URL"
                        type="url"
                        value={
                          tracking[selectedOrder.id]?.tracking_url ??
                          selectedOrder.tracking_url ??
                          ''
                        }
                        onChange={(event) =>
                          updateTrackingField(
                            selectedOrder.id,
                            'tracking_url',
                            event.target.value
                          )
                        }
                        placeholder="https://..."
                        className="
                          h-11 w-full rounded-xl border border-gray-200
                          bg-gray-50 px-3 text-sm outline-none
                          focus:border-brand-orange dark:border-gray-700
                          dark:bg-gray-800 dark:text-white
                        "
                      />
                    </div>

                    <div>
                      <label className="
                        mb-1.5 block text-xs font-semibold text-gray-500
                      ">
                        Estimated delivery
                      </label>

                      <input aria-label="Estimated delivery"
                        type="datetime-local"
                        value={
                          tracking[selectedOrder.id]?.estimated_delivery ??
                          (selectedOrder.estimated_delivery
                            ? String(selectedOrder.estimated_delivery).slice(0, 16)
                            : '')
                        }
                        onChange={(event) =>
                          updateTrackingField(
                            selectedOrder.id,
                            'estimated_delivery',
                            event.target.value
                          )
                        }
                        className="
                          h-11 w-full rounded-xl border border-gray-200
                          bg-gray-50 px-3 text-sm outline-none
                          focus:border-brand-orange dark:border-gray-700
                          dark:bg-gray-800 dark:text-white
                        "
                      />
                    </div>

                    <button
                      type="button"
                      disabled={savingId === selectedOrder.id}
                      onClick={() =>
                        updateStatus(
                          selectedOrder,
                          selectedOrder.status
                        )
                      }
                      className="
                        mt-1 inline-flex h-11 items-center justify-center
                        gap-2 rounded-xl bg-brand-orange px-4 text-sm
                        font-bold text-white transition hover:opacity-90
                        disabled:cursor-not-allowed disabled:opacity-50
                      "
                    >
                      {savingId === selectedOrder.id ? (
                        <RefreshCw className="h-4 w-4 animate-spin" />
                      ) : (
                        <CheckCircle className="h-4 w-4" />
                      )}
                      Save tracking
                    </button>
                  </div>
                </div>
              </section>

              {/* HISTORY */}

              <section className="mt-6">
                <SectionHeading icon={Clock} title="Order timeline" />
                <Timeline history={selectedOrder.history || []} />
              </section>

              {/* CANCELLATION */}

              {selectedOrder.cancellation_reason && (
                <section className="mt-6">
                  <div className="
                    rounded-2xl border border-red-200 bg-red-50 p-4
                    dark:border-red-400/20 dark:bg-red-400/10
                  ">
                    <div className="flex gap-3">
                      <AlertTriangle className="
                        h-5 w-5 shrink-0 text-red-600 dark:text-red-400
                      " />
                      <div>
                        <p className="
                          font-semibold text-red-800 dark:text-red-300
                        ">
                          Cancellation reason
                        </p>
                        <p className="
                          mt-1 text-sm text-red-700 dark:text-red-300/80
                        ">
                          {selectedOrder.cancellation_reason}
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* DRAWER FOOTER */}

            <div className="
              border-t border-gray-200 bg-white px-5 py-4
              dark:border-gray-800 dark:bg-gray-900 sm:px-6
            ">
              <div className="flex flex-col gap-2 sm:flex-row">
                {['pending', 'processing'].includes(selectedOrder.status) && (
                  <button
                    type="button"
                    disabled={savingId === selectedOrder.id}
                    onClick={() =>
                      updateStatus(selectedOrder, 'cancelled')
                    }
                    className="
                      inline-flex flex-1 items-center justify-center gap-2
                      rounded-xl border border-red-200 px-4 py-2.5
                      text-sm font-semibold text-red-600 hover:bg-red-50
                      disabled:opacity-50 dark:border-red-400/20
                      dark:hover:bg-red-400/10
                    "
                  >
                    <XCircle className="h-4 w-4" />
                    Cancel
                  </button>
                )}

                {String(selectedOrder.payment_status || '').toLowerCase() ===
                  'paid' &&
                  !['refunded', 'cancelled'].includes(
                    selectedOrder.status
                  ) && (
                    <button
                      type="button"
                      disabled={savingId === selectedOrder.id}
                      onClick={() => refund(selectedOrder)}
                      className="
                        inline-flex flex-1 items-center justify-center gap-2
                        rounded-xl border border-gray-200 px-4 py-2.5
                        text-sm font-semibold text-gray-700 hover:bg-gray-50
                        disabled:opacity-50 dark:border-gray-700
                        dark:text-gray-200 dark:hover:bg-gray-800
                      "
                    >
                      <RotateCcw className="h-4 w-4" />
                      Refund
                    </button>
                  )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
