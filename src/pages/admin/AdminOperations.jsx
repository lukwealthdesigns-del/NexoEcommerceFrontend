import Select from '../../components/ui/Select';
import { promptDialog, confirmDialog } from '../../lib/dialog';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { button, card, ghost, input, naira, when } from '../../lib/ui';
import { LGAS, STATES } from '../../lib/nigeria';

const TABS = [['payouts', 'Payouts', 'finance'], ['returns', 'Returns', 'orders'], ['sellers', 'Seller checks', 'users'],
  ['inbox', 'Contact inbox', 'messages'],
  ['delivery', 'Zones and pickup', 'orders'], ['settings', 'Fees and delivery', 'settings']];

const act = async (request, reload) => {
  try { await request(); toast.success('Saved'); reload(); } catch (error) { toast.error(getErrorMessage(error)); }
};
const ask = async (label) => (await promptDialog(label))?.trim();

function useList(url) {
  const [data, setData] = useState(null);
  const load = useCallback(() => api.get(url).then((r) => setData(r.data)).catch((e) => toast.error(getErrorMessage(e))), [url]);
  useEffect(() => { load(); }, [load]);
  return [data, load];
}

const Empty = ({ list }) => (list === null ? <p>Loading…</p> : list.length === 0 ? <p className="text-gray-500">Nothing waiting.</p> : null);

function Payouts() {
  const [data, load] = useList('/admin/payouts');
  const list = data?.payouts ?? null;
  const decide = async (p, status) => { const note = await ask('Bank reference or reason'); if (note) act(() => api.put(`/admin/payouts/${p.id}`, { status, note }), load); };
  return (<><Empty list={list} />{list?.map((p) => (
    <div key={p.id} className={card}>
      <p><strong>{naira(p.amount)}</strong> · {p.seller} · {p.status} · {when(p.created_at)}</p>
      <p className="text-sm">{p.bank_details?.bank_name} {p.bank_details?.account_number} {p.bank_details?.account_name}</p>
      {['pending', 'processing'].includes(p.status) && <div className="flex gap-2 mt-2">
        {p.status === 'pending' && p.bank_details?.bank_code && <button type="button" className={button}
          onClick={async () => await confirmDialog(`Send ${naira(p.amount)} from your Paystack balance now?`) && act(() => api.post(`/admin/payouts/${p.id}/send`), load)}>Send with Paystack</button>}
        <button type="button" className={ghost} onClick={() => decide(p, 'completed')}>Mark as paid manually</button>
        <button type="button" className={ghost} onClick={() => decide(p, 'failed')}>Reject</button></div>}
    </div>))}</>);
}

function Decisions({ url, render }) {
  const [list, load] = useList(url);
  const base = url.split('?')[0];
  const decide = async (item, approve) => { const note = await ask('Note to the customer'); if (note) act(() => api.put(`${base}/${item.id}`, { approve, note }), load); };
  return (<><Empty list={list} />{list?.map((item) => (
    <div key={item.id} className={card}>{render(item)}
      <div className="flex gap-2 mt-2">
        <button type="button" className={button} onClick={() => decide(item, true)}>Approve</button>
        <button type="button" className={ghost} onClick={() => decide(item, false)}>Decline</button>
      </div>
    </div>))}</>);
}

function Inbox() {
  const [list, load] = useList('/admin/contact-messages');
  return (<><Empty list={list} />{list?.map((m) => (
    <div key={m.id} className={card}>
      <p><strong>{m.subject}</strong> · {m.name} · <a className="underline" href={`mailto:${m.email}`}>{m.email}</a></p>
      <p className="whitespace-pre-line my-2">{m.message}</p>
      <button type="button" className={ghost} onClick={() => act(() => api.put(`/admin/contact-messages/${m.id}/handled`), load)}>Mark handled</button>
    </div>))}</>);
}

function Delivery() {
  const [zones, loadZones] = useList('/admin/shipping-zones');
  const [points, loadPoints] = useList('/admin/pickup-points');
  const [zone, setZone] = useState({ name: '', states: [], fee: '' });
  const [point, setPoint] = useState({ name: '', address: '', state: '', lga: '', phone: '', fee: 0 });
  const set = (key) => (e) => setPoint({ ...point, [key]: e.target.value, ...(key === 'state' ? { lga: '' } : {}) });
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="space-y-3">
        <form className={`${card} space-y-2`} onSubmit={(e) => { e.preventDefault(); act(() => api.post('/admin/shipping-zones', { ...zone, fee: Number(zone.fee) }), () => { setZone({ name: '', states: [], fee: '' }); loadZones(); }); }}>
          <h2 className="font-semibold">Delivery zones</h2>
          <input className={input} required placeholder="Zone name" aria-label="Zone name" value={zone.name} onChange={(e) => setZone({ ...zone, name: e.target.value })} />
          <Select multiple required size={8} className={input} aria-label="States in this zone" value={zone.states} onChange={(e) => setZone({ ...zone, states: [...e.target.selectedOptions].map((o) => o.value) })}>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </Select>
          <input type="number" min="0" className={input} required placeholder="Fee (₦)" aria-label="Zone fee" value={zone.fee} onChange={(e) => setZone({ ...zone, fee: e.target.value })} />
          <button className={button}>Add zone</button>
        </form>
        {zones?.map((z) => (
          <div key={z.id} className={card}><p><strong>{z.name}</strong> · {naira(z.fee)}<br />{z.states.join(', ')}</p>
            <button type="button" className={ghost} onClick={() => act(() => api.delete(`/admin/shipping-zones/${z.id}`), loadZones)}>Delete</button></div>))}
      </div>
      <div className="space-y-3">
        <form className={`${card} space-y-2`} onSubmit={(e) => { e.preventDefault(); act(() => api.post('/admin/pickup-points', { ...point, fee: Number(point.fee) }), () => { setPoint({ name: '', address: '', state: '', lga: '', phone: '', fee: 0 }); loadPoints(); }); }}>
          <h2 className="font-semibold">Pickup points</h2>
          {['name', 'address', 'phone'].map((k) => <input key={k} className={input} required={k !== 'phone'} placeholder={k} aria-label={`Pickup ${k}`} value={point[k]} onChange={set(k)} />)}
          <Select className={input} required aria-label="State" value={point.state} onChange={set('state')}><option value="">State</option>{STATES.map((s) => <option key={s}>{s}</option>)}</Select>
          <Select className={input} required aria-label="Local government" value={point.lga} onChange={set('lga')}><option value="">Local government</option>{(LGAS[point.state] || []).map((s) => <option key={s}>{s}</option>)}</Select>
          <input type="number" min="0" className={input} placeholder="Fee (₦)" aria-label="Pickup fee" value={point.fee} onChange={set('fee')} />
          <button className={button}>Add pickup point</button>
        </form>
        {points?.filter((p) => p.is_active).map((p) => (
          <div key={p.id} className={card}><p><strong>{p.name}</strong> · {naira(p.fee)}<br />{p.address}, {p.lga}, {p.state}</p>
            <button type="button" className={ghost} onClick={() => act(() => api.delete(`/admin/pickup-points/${p.id}`), loadPoints)}>Close point</button></div>))}
      </div>
    </div>
  );
}

function Settings() {
  const [data] = useList('/admin/commerce-settings');
  const [form, setForm] = useState(null);
  useEffect(() => { if (data) setForm(data); }, [data]);
  if (!form) return <p>Loading…</p>;
  const fields = [['delivery_fee', 'Delivery fee (₦)'], ['free_delivery_threshold', 'Free delivery from (₦, empty = never)'], ['vat_percent', 'VAT %'],
    ['commission_percent', 'Commission %'], ['payout_hold_days', 'Payout holding days'], ['return_window_days', 'Return window days'],
    ['pod_max', 'Largest pay-on-delivery order (₦)']];
  return (
    <form className={`${card} space-y-3 max-w-md`} onSubmit={(e) => {
      e.preventDefault();
      const body = Object.fromEntries(fields.map(([k]) => [k, form[k] === '' || form[k] === null ? null : Number(form[k])]));
      body.pod_enabled = Boolean(form.pod_enabled);
      act(() => api.put('/admin/commerce-settings', body), () => {});
    }}>
      {fields.map(([key, label]) => (
        <label key={key} className="block">{label}
          <input type="number" min="0" step="0.01" className={input} value={form[key] ?? ''} required={key !== 'free_delivery_threshold'}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>))}
      <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(form.pod_enabled)} onChange={(e) => setForm({ ...form, pod_enabled: e.target.checked })} />Offer pay on delivery</label>
      <button className={button}>Save</button>
    </form>
  );
}

export default function AdminOperations() {
  const permissions = useAuthStore((s) => s.user?.permissions) || [];
  const allowed = TABS.filter(([, , area]) => permissions.includes(area));
  const [tab, setTab] = useState(null);
  const current = tab || allowed[0]?.[0];
  return (
    <div className="space-y-4 dark:text-gray-100">
      <h1 className="text-2xl font-bold">Operations</h1>
      <div className="flex flex-wrap gap-2">{allowed.map(([key, label]) => (
        <button type="button" key={key} className={current === key ? button : ghost} aria-pressed={current === key} onClick={() => setTab(key)}>{label}</button>))}</div>
      {current === 'payouts' && <Payouts />}
      {current === 'returns' && <Decisions url="/admin/returns" render={(r) => <p><strong>{r.order_number}</strong> · {naira(r.total)}<br />{r.reason}</p>} />}
      {current === 'sellers' && <Decisions url="/admin/seller-verifications" render={(u) => <p><strong>{u.name}</strong> · {u.email} · {u.phone}<br />{u.bank_details?.bank_name} {u.bank_details?.account_number} {u.bank_details?.account_name}</p>} />}
      {current === 'inbox' && <Inbox />}
      {current === 'delivery' && <Delivery />}
      {current === 'settings' && <Settings />}
    </div>
  );
}
