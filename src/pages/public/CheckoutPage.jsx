import Select from '../../components/ui/Select';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { LGAS, STATES } from '../../lib/nigeria';
import { button, card, input, naira } from '../../lib/ui';

const EMPTY = { full_name: '', phone: '', address_line1: '', city: '', state: '', lga: '' };
const METHODS = [['card', 'Debit or credit card'], ['bank_transfer', 'Bank transfer'], ['ussd', 'USSD'], ['pod', 'Pay on delivery']];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const reference = params.get('reference') || params.get('trxref');
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const items = useCartStore((s) => s.items);
  const fetchCart = useCartStore((s) => s.fetchCart);

  const [ready, setReady] = useState(false);
  const [address, setAddress] = useState(EMPTY);
  const [saved, setSaved] = useState([]);
  const [remember, setRemember] = useState(true);
  const [points, setPoints] = useState([]);
  const [delivery, setDelivery] = useState('home');
  const [pointId, setPointId] = useState('');
  const [method, setMethod] = useState('card');
  const [couponInput, setCouponInput] = useState('');
  const [coupon, setCoupon] = useState('');
  const [notes, setNotes] = useState('');
  const [quote, setQuote] = useState(null);
  const [busy, setBusy] = useState(false);
  const confirmed = useRef(false);

  const finish = (result) => {
    useCartStore.getState().clearCart().catch(() => {});
    navigate(`/order-confirmation/${result.order_ids[0]}`, { replace: true, state: { orders: result.order_numbers, ids: result.order_ids } });
  };

  /* Coming back from Paystack: the server already knows what was bought, so the reference is enough. */
  useEffect(() => {
    if (!reference || confirmed.current) return;
    confirmed.current = true;
    api.post('/orders/checkout', { reference })
      .then(({ data }) => finish(data))
      .catch((error) => { toast.error(getErrorMessage(error)); navigate('/dashboard/orders', { replace: true }); });
  }, [reference]);

  useEffect(() => {
    if (reference || !isAuthenticated) return;
    fetchCart().catch(() => {}).finally(() => setReady(true));
    api.get('/delivery/pickup-points').then((r) => setPoints(r.data)).catch(() => {});
    api.get('/addresses').then((r) => {
      setSaved(r.data);
      if (r.data[0]) setAddress({ ...EMPTY, ...r.data[0] });
    }).catch(() => {});
  }, [reference, isAuthenticated]);

  useEffect(() => {
    setAddress((a) => (a.full_name ? a : { ...a, full_name: [user?.first_name, user?.last_name].filter(Boolean).join(' '), phone: user?.phone || '' }));
  }, [user]);

  const lines = JSON.stringify(items.map((i) => ({ product_id: i.product_id, quantity: i.quantity, variant_id: i.variant_id || null })));
  const pickup = delivery === 'pickup' ? pointId : null;

  /* Delivery, discount, tax and total always come from the server. */
  useEffect(() => {
    const list = JSON.parse(lines);
    if (!list.length || !isAuthenticated) return undefined;
    let current = true;
    api.post('/payments/quote', { items: list, coupon_code: coupon || null, state: address.state || null, pickup_point_id: pickup || null })
      .then(({ data }) => current && setQuote(data))
      .catch((error) => {
        if (!current) return;
        setQuote(null);
        toast.error(getErrorMessage(error));
        if (coupon) setCoupon('');
      });
    return () => { current = false; };
  }, [lines, coupon, address.state, pickup, isAuthenticated]);

  useEffect(() => { if (method === 'pod' && quote && !quote.pod_available) setMethod('card'); }, [quote, method]);

  if (reference) return <p role="status" className="p-10 text-center dark:text-gray-100">Confirming your payment…</p>;
  if (!isAuthenticated) return <p className="p-10 text-center dark:text-gray-100"><Link className="underline" to="/signin" state={{ from: '/checkout' }}>Sign in to check out</Link></p>;
  if (ready && items.length === 0) return <p className="p-10 text-center dark:text-gray-100">Your cart is empty. <Link className="underline" to="/shop">Browse products</Link></p>;

  const set = (key) => (e) => setAddress({ ...address, [key]: e.target.value, ...(key === 'state' ? { lga: '' } : {}) });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const home = delivery === 'home';
      if (home && remember) {
        const { full_name, phone, address_line1, city, state, lga } = address;
        await api.post('/addresses', { full_name, phone, address_line1, city, state, lga, is_default: true }).catch(() => {});
      }
      const { data } = await api.post('/payments/initialize-order', {
        items: JSON.parse(lines), shipping_address: address, payment_method: method, notes, coupon_code: coupon || null,
        pickup_point_id: pickup || null,
      });
      if (data.pay_on_delivery) return finish(data);
      window.location.assign(data.authorization_url);
    } catch (error) {
      toast.error(getErrorMessage(error));
      setBusy(false);
    }
  };

  const field = (key, label, props = {}) => (
    <label className="block text-sm font-medium">{label}
      <input className={input} required value={address[key] || ''} onChange={set(key)} {...props} />
    </label>
  );

  return (
    <form onSubmit={submit} className="max-w-5xl mx-auto px-4 py-8 grid gap-4 lg:grid-cols-3 dark:text-gray-100">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold">Checkout</h1>
        <fieldset className={`${card} space-y-3`}>
          <legend className="font-semibold">Delivery</legend>
          {points.length > 0 && (
            <div className="flex gap-4">
              {[['home', 'Deliver to me'], ['pickup', 'Collect at a pickup point']].map(([value, label]) => (
                <label key={value} className="flex items-center gap-2"><input type="radio" name="delivery" checked={delivery === value} onChange={() => setDelivery(value)} />{label}</label>
              ))}
            </div>
          )}
          {delivery === 'home' && saved.length > 0 && (
            <label className="block text-sm font-medium">Saved addresses
              <Select className={input} onChange={(e) => setAddress({ ...EMPTY, ...(saved.find((a) => a.id === e.target.value) || {}) })}>
                {saved.map((a) => <option key={a.id} value={a.id}>{a.full_name}, {a.address_line1}, {a.city}</option>)}
                <option value="">New address</option>
              </Select>
            </label>
          )}
          {field('full_name', 'Full name', { autoComplete: 'name' })}
          {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', minLength: 7 })}
          {delivery === 'home' ? (
            <>
              {field('address_line1', 'Street address', { autoComplete: 'street-address' })}
              <div className="grid sm:grid-cols-3 gap-3">
                <label className="block text-sm font-medium">State
                  <Select className={input} required value={address.state} onChange={set('state')}>
                    <option value="">Choose</option>{STATES.map((s) => <option key={s}>{s}</option>)}
                  </Select></label>
                <label className="block text-sm font-medium">Local government
                  <Select className={input} required value={address.lga || ''} onChange={set('lga')} disabled={!LGAS[address.state]}>
                    <option value="">Choose</option>{(LGAS[address.state] || []).map((s) => <option key={s}>{s}</option>)}
                  </Select></label>
                {field('city', 'Town or city', { autoComplete: 'address-level2' })}
              </div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />Save this address</label>
            </>
          ) : (
            <label className="block text-sm font-medium">Pickup point
              <Select className={input} required value={pointId} onChange={(e) => setPointId(e.target.value)}>
                <option value="">Choose</option>
                {points.map((p) => <option key={p.id} value={p.id}>{p.state}: {p.name}, {p.address} ({p.fee ? naira(p.fee) : 'free'})</option>)}
              </Select></label>
          )}
          <label className="block text-sm font-medium">Note for the seller (optional)<textarea className={input} value={notes} maxLength={1000} onChange={(e) => setNotes(e.target.value)} /></label>
        </fieldset>
        <fieldset className={`${card} space-y-2`}>
          <legend className="font-semibold">Payment</legend>
          {METHODS.filter(([value]) => value !== 'pod' || quote?.pod_available).map(([value, label]) => (
            <label key={value} className="flex items-center gap-2"><input type="radio" name="method" checked={method === value} onChange={() => setMethod(value)} />{label}</label>
          ))}
        </fieldset>
      </div>
      <aside className={`${card} space-y-3 h-fit`} aria-label="Order summary">
        <h2 className="font-semibold">Order summary</h2>
        <ul className="space-y-2 text-sm">
          {items.map((i) => (
            <li key={i.id} className="flex justify-between gap-2"><span>{i.title}{i.variant_name ? ` (${i.variant_name})` : ''} × {i.quantity}</span><span>{naira(i.price * i.quantity)}</span></li>
          ))}
        </ul>
        <div className="flex gap-2">
          <input className={input} aria-label="Coupon code" placeholder="Coupon code" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} />
          <button type="button" className="rounded-lg border px-3 border-gray-300 dark:border-gray-600" onClick={() => setCoupon(couponInput.trim())}>Apply</button>
        </div>
        {quote ? (
          <dl className="space-y-1">
            {[['Subtotal', quote.subtotal], ['Discount', -quote.discount], ['Delivery', quote.delivery_fee], ['VAT', quote.tax]]
              .filter(([label, value]) => label === 'Subtotal' || label === 'Delivery' || value)
              .map(([label, value]) => <div key={label} className="flex justify-between"><dt>{label}</dt><dd>{naira(value)}</dd></div>)}
            <div className="flex justify-between text-lg font-bold border-t pt-2"><dt>Total</dt><dd>{naira(quote.total)}</dd></div>
          </dl>
        ) : <p role="status">Calculating…</p>}
        <button className={`${button} w-full`} disabled={busy || !quote}>{busy ? 'Please wait…' : method === 'pod' ? 'Place order' : 'Pay now'}</button>
      </aside>
    </form>
  );
}
