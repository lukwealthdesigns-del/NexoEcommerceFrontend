import { confirmDialog } from '../../lib/dialog';
import { useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { button, card, ghost, input } from '../../lib/ui';
import { useAuthStore } from '../../store/authStore';

export default function OrderActions({ order, onChange }) {
  const [reason, setReason] = useState('');
  const [returning, setReturning] = useState(false);
  const [busy, setBusy] = useState(false);
  const userId = useAuthStore((state) => state.user?.id);
  const isSeller = Boolean(order && userId && order.seller?.id === userId);
  const next = isSeller ? order.allowed_statuses || [] : [];
  if (!order || !(order.can_cancel || order.can_confirm || order.can_return || order.return_request || isSeller)) return null;

  const run = async (request, message) => {
    setBusy(true);
    try { await request(); toast.success(message); onChange?.(); }
    catch (error) { toast.error(getErrorMessage(error)); }
    finally { setBusy(false); }
  };
  const saveTracking = (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    run(() => api.put(`/orders/${order.id}/tracking`, {
      courier: form.get('courier') || null, tracking_number: form.get('tracking_number'), tracking_url: form.get('tracking_url') || null,
    }), 'Tracking saved');
  };

  const post = async (action, body) => {
    setBusy(true);
    try {
      const { data } = await api.post(`/orders/${order.id}/${action}`, body);
      toast.success(data.message);
      setReturning(false);
      onChange?.();
    } catch (error) { toast.error(getErrorMessage(error)); }
    finally { setBusy(false); }
  };

  return (
    <section className={`${card} my-4 space-y-3 dark:text-gray-100`} aria-label="Order actions">
      {order.tracking_number && <p>{order.courier || 'Courier'}: {order.tracking_number}{' '}
        {order.tracking_url && <a className="underline" href={order.tracking_url} target="_blank" rel="noreferrer">Track parcel</a>}</p>}
      {next.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-semibold">Move order to:</span>
          {next.map((status) => (
            <button type="button" key={status} className={ghost} disabled={busy}
              onClick={async () => (status !== 'cancelled' || await confirmDialog('Cancel and refund this order?')) && run(() => api.put(`/orders/${order.id}/status?status=${status}`), 'Order updated')}>
              {status.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      )}
      {isSeller && !['delivered', 'cancelled', 'refunded'].includes(order.status) && (
        <form onSubmit={saveTracking} className="grid sm:grid-cols-4 gap-2">
          <input name="courier" className={input} placeholder="Courier company" aria-label="Courier company" defaultValue={order.courier || ''} />
          <input name="tracking_number" className={input} required minLength={2} placeholder="Tracking number" aria-label="Tracking number" defaultValue={order.tracking_number || ''} />
          <input name="tracking_url" type="url" pattern="https://.*" className={input} placeholder="Tracking link (https)" aria-label="Tracking link" defaultValue={order.tracking_url || ''} />
          <button className={ghost} disabled={busy}>Save tracking</button>
        </form>
      )}
      {order.return_request && <p>Return {order.return_request.status}. {order.return_request.resolution}</p>}
      <div className="flex flex-wrap gap-2">
        {order.can_confirm && <button type="button" className={button} disabled={busy}
          onClick={async () => await confirmDialog('Confirm you received this item?') && post('confirm')}>I received this item</button>}
        {order.can_cancel && <button type="button" className={ghost} disabled={busy}
          onClick={async () => await confirmDialog('Cancel this order and get a refund?') && post('cancel')}>Cancel order</button>}
        {order.can_return && <button type="button" className={ghost} aria-expanded={returning} onClick={() => setReturning(!returning)}>Request a return</button>}
      </div>
      {returning && (
        <form onSubmit={(e) => { e.preventDefault(); post('return', { reason }); }} className="space-y-2">
          <label className="block text-sm">What is wrong?
            <textarea className={input} required minLength={5} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
          <button className={button} disabled={busy}>Send request</button>
        </form>
      )}
    </section>
  );
}
