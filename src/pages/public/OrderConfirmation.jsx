import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import api, { getErrorMessage } from '../../services/api';
import { button, card, ghost, naira } from '../../lib/ui';

export default function OrderConfirmation() {
  const { id } = useParams();
  const placed = useLocation().state;
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const ids = placed?.ids?.length ? placed.ids : [id];
    Promise.all(ids.map((orderId) => api.get(`/orders/${orderId}`).then((r) => r.data)))
      .then(setOrders)
      .catch((e) => setError(getErrorMessage(e)));
  }, [id]);

  if (error) return <div className="p-10 text-center dark:text-gray-100"><p role="alert">{error}</p><Link className="underline" to="/dashboard/orders">View my orders</Link></div>;
  if (!orders) return <p role="status" className="p-10 text-center dark:text-gray-100">Loading your order…</p>;
  const total = orders.reduce((sum, o) => sum + o.total_price, 0);
  const pod = orders[0].payment_status === 'pay_on_delivery';

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-4 dark:text-gray-100">
      <header className="text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" aria-hidden="true" />
        <h1 className="text-2xl font-bold">Order confirmed</h1>
        <p>{orders[0].checkout_number}</p>
      </header>
      {orders.map((o) => (
        <Link key={o.id} to={`/dashboard/orders/${o.id}`} className={`${card} flex justify-between gap-3`}>
          <span>{o.product.title}{o.variant_name ? ` (${o.variant_name})` : ''} × {o.quantity}<br /><span className="text-sm text-gray-500">{o.order_number}</span></span>
          <span>{naira(o.total_price)}</span>
        </Link>
      ))}
      <p className="text-right text-lg font-bold">{pod ? 'To pay on delivery' : 'Paid'}: {naira(total)}</p>
      <div className="flex justify-center gap-3">
        <Link className={button} to="/dashboard/orders">View my orders</Link>
        <Link className={ghost} to="/shop">Keep shopping</Link>
      </div>
    </div>
  );
}
