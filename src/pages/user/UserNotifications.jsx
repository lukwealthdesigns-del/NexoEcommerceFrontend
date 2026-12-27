import VirtualList from '../../components/site/VirtualList';
import { optimized } from '../../lib/media';
import PageSkeleton from '../../components/ui/PageSkeleton';
      

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { notificationsService } from '../../services/notifications';
import { Bell, CheckCircle, XCircle, Clock, Trash2, Package, Wallet, Crown, ShieldCheck } from 'lucide-react';

const CATEGORY_STYLES = {
  approved: { label: 'Approved', icon: CheckCircle, iconClass: 'text-green-500', badge: 'bg-green-500/15 text-green-400' },
  rejected: { label: 'Rejected', icon: XCircle, iconClass: 'text-red-500', badge: 'bg-red-500/15 text-red-400' },
  pending: { label: 'Pending review', icon: Clock, iconClass: 'text-yellow-500', badge: 'bg-yellow-500/15 text-yellow-400' },
  deleted: { label: 'Removed', icon: Trash2, iconClass: 'text-gray-400', badge: 'bg-gray-500/20 text-gray-300' },
  order: { label: 'Orders', icon: Package, iconClass: 'text-blue-400', badge: 'bg-blue-500/15 text-blue-300' },
  payout: { label: 'Payouts', icon: Wallet, iconClass: 'text-emerald-400', badge: 'bg-emerald-500/15 text-emerald-300' },
  premium: { label: 'Premium', icon: Crown, iconClass: 'text-amber-400', badge: 'bg-amber-500/15 text-amber-300' },
  admin: { label: 'Admin', icon: ShieldCheck, iconClass: 'text-purple-400', badge: 'bg-purple-500/15 text-purple-300' },
  other: { label: 'General', icon: Bell, iconClass: 'text-brand-orange', badge: 'bg-orange-500/15 text-orange-300' },
};

const TAB_ORDER = ['approved', 'rejected', 'pending', 'deleted', 'order', 'payout', 'premium', 'admin', 'other'];

const guessCategory = (n) => {
  const key = `${n.type || ''} ${n.data?.event || ''}`.toLowerCase();
  const event = String(n.data?.event || '').toLowerCase();
  if (event.startsWith('product_')) {
    const states = { approved: 'approved', rejected: 'rejected', deleted: 'deleted', removed: 'deleted', pending: 'pending', pending_review: 'pending', processing: 'pending', submitted: 'pending' };
    if (states[event.slice(8)]) return states[event.slice(8)];
  }
  const blob = `${key} ${n.title || ''} ${n.message || n.body || ''}`.toLowerCase();
  if (key.includes('payout')) return 'payout';
  if (key.includes('premium')) return 'premium';
  if (key.trim().startsWith('order') || key.includes('order_')) return 'order';
  if (['reject', 'not allowed', 'not approved', 'does not contain enough', 'blocked', 'violat', 'declined'].some((w) => blob.includes(w))) return 'rejected';
  if (blob.includes('approved')) return 'approved';
  if (['removed', 'deleted'].some((w) => blob.includes(w))) return 'deleted';
  if (['pending', 'manual review', 'under review', 'received', 'safety checks'].some((w) => blob.includes(w))) return 'pending';
  if (key.includes('admin')) return 'admin';
  return 'other';
};

const getCategory = (n) => n.category || guessCategory(n);

const getTarget = (n) => {
  const d = n.data || {};
  const event = String(d.event || '').toLowerCase();

  if (n.type === 'admin_activity') return null;

  if (event === 'product_approved' && d.product_id) {
    return { to: `/product/${d.product_id}`, label: 'View product' };
  }
  if (event.startsWith('product_') && event !== 'product_deleted') {
    return { to: '/dashboard/listings', label: 'View my listings' };
  }
  if (d.order_id) {
    return { to: `/dashboard/orders/${d.order_id}`, label: 'View order' };
  }
  if (event.startsWith('payout')) {
    return { to: '/dashboard/sales', label: 'View sales' };
  }
  return null;
};

const UserNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await notificationsService.getNotifications();
      setNotifications(data.notifications || data.data || []);
    } catch (error) {
      console.error('Failed to load notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const announceChange = () => {
    window.dispatchEvent(new Event('notifications:changed'));
  };

  const markAsRead = async (notif) => {
    if (notif.is_read) return;

    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, is_read: true } : n))
    );

    try {
      await notificationsService.markAsRead?.(notif.id);
      announceChange();
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));

    try {
      await notificationsService.markAllAsRead?.();
      announceChange();
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
    }
  };

  const handleOpen = (notif) => {
    markAsRead(notif);
    const target = getTarget(notif);
    if (target) navigate(target.to);
  };

  const counts = useMemo(() => {
    const total = {};
    const unread = {};
    notifications.forEach((n) => {
      const cat = getCategory(n);
      total[cat] = (total[cat] || 0) + 1;
      if (!n.is_read) unread[cat] = (unread[cat] || 0) + 1;
    });
    return { total, unread };
  }, [notifications]);

  const unreadTotal = notifications.filter((n) => !n.is_read).length;

  const visible = useMemo(
    () => (activeTab === 'all' ? notifications : notifications.filter((n) => getCategory(n) === activeTab)),
    [notifications, activeTab]
  );

  const tabs = [
    { key: 'all', label: 'All', total: notifications.length, unread: unreadTotal },
    ...TAB_ORDER.filter((key) => counts.total[key]).map((key) => ({
      key,
      label: CATEGORY_STYLES[key].label,
      total: counts.total[key],
      unread: counts.unread[key] || 0,
    })),
  ];

  if (loading) {
    return <PageSkeleton />;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Notifications
          {unreadTotal > 0 && (
            <span className="ml-3 align-middle text-xs font-semibold bg-brand-orange text-white rounded-full px-2 py-0.5">
              {unreadTotal} unread
            </span>
          )}
        </h1>

        {unreadTotal > 0 && (
          <button
            type="button"
            onClick={markAllAsRead}
            className="text-sm text-brand-orange hover:underline"
          >
            Mark all as read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-12 bg-gray-900 rounded-2xl">
          <Bell className="h-16 w-16 mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400">No notifications yet</p>
          <p className="text-gray-400 text-sm mt-1">When you get notifications, they'll show up here</p>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-3" role="tablist">
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border transition ${
                    active
                      ? 'bg-brand-orange border-brand-orange text-white'
                      : 'bg-gray-900 border-gray-800 text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  {tab.label}
                  <span className={`text-xs ${active ? 'text-white/80' : 'text-gray-400'}`}>{tab.total}</span>
                  {tab.unread > 0 && (
                    <span className="h-2 w-2 rounded-full bg-brand-orange ring-2 ring-gray-900" aria-label={`${tab.unread} unread`} />
                  )}
                </button>
              );
            })}
          </div>

          {/* List */}
          {visible.length === 0 ? (
            <div className="text-center py-10 bg-gray-900 rounded-2xl text-gray-400 text-sm">
              Nothing in this category yet.
            </div>
          ) : (
            <div className="space-y-3">
              <VirtualList items={visible} render={(notif) => {
                const category = getCategory(notif);
                const style = CATEGORY_STYLES[category] || CATEGORY_STYLES.other;
                const Icon = style.icon;
                const text = notif.message || notif.body || '';
                const target = getTarget(notif);

                return (
                  <div
                    key={notif.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleOpen(notif)}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleOpen(notif)}
                    className={`bg-gray-900 rounded-xl p-4 border hover:bg-gray-800 transition cursor-pointer ${
                      notif.is_read ? 'border-gray-800' : 'border-brand-orange/50'
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 pt-0.5">
                        {notif.data?.product_image ? (
                          <img
                            src={optimized(notif.data.product_image)}
                            alt={notif.data.product_title || 'Product'}
                            className="h-16 w-16 rounded-lg object-cover bg-gray-800"
                            loading="lazy"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        ) : (
                          <Icon className={`h-5 w-5 ${style.iconClass}`} />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-xs font-medium rounded-full px-2 py-0.5 ${style.badge}`}>
                            {notif.category_label || style.label}
                          </span>
                          {notif.title && (
                            <p className={`text-white ${notif.is_read ? 'font-medium' : 'font-semibold'}`}>
                              {notif.title}
                            </p>
                          )}
                          {!notif.is_read && (
                            <span className="h-2 w-2 rounded-full bg-brand-orange" aria-label="Unread" />
                          )}
                        </div>

                        {text && text !== notif.title && (
                          <p className="text-gray-300 text-sm mt-1">{text}</p>
                        )}

                        {notif.data?.product_title && (
                          <div className="flex items-center gap-3 mt-2 text-sm">
                            <span className="text-gray-100 font-medium truncate">{notif.data.product_title}</span>
                            {notif.data.price != null && (
                              <span className="text-gray-400">₦{Number(notif.data.price).toLocaleString()}</span>
                            )}
                            {notif.data.category && (
                              <span className="text-gray-400">{notif.data.category}</span>
                            )}
                          </div>
                        )}

                        {notif.data?.reason && (
                          <p className="text-sm text-red-300 mt-1">Reason: {notif.data.reason}</p>
                        )}

                        {target && (
                          <p className="text-sm text-brand-orange mt-2">{target.label}</p>
                        )}

                        <div className="flex items-center gap-2 mt-2">
                          <Clock className="h-3 w-3 text-gray-400" />
                          <p className="text-xs text-gray-400">
                            {notif.created_at ? new Date(notif.created_at).toLocaleString() : ''}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }} />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default UserNotifications;
