import { useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { button, card, ghost, input } from '../../lib/ui';

const blank = { sku: '', name: '', price: '', stock_qty: 1 };

export default function VariantEditor({ productId, onDone }) {
  const [rows, setRows] = useState(null);
  const [busy, setBusy] = useState(false);

  const open = async () => {
    try {
      const { data } = await api.get(`/products/${productId}/variants`);
      setRows(data.length ? data.map((v) => ({ ...v, price: v.price ?? '' })) : [{ ...blank }]);
    } catch (error) { toast.error(getErrorMessage(error)); }
  };
  const change = (i, key, value) => setRows(rows.map((r, x) => (x === i ? { ...r, [key]: value } : r)));
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.put(`/products/${productId}/variants`, {
        variants: rows.map((r) => ({ id: r.id || null, sku: r.sku, name: r.name, price: r.price === '' ? null : Number(r.price), stock_qty: Number(r.stock_qty) })),
      });
      toast.success('Options saved');
      setRows(null);
      onDone?.();
    } catch (error) { toast.error(getErrorMessage(error)); }
    finally { setBusy(false); }
  };

  return (
    <>
      <button type="button" className={ghost} onClick={open}>Options</button>
      {rows && (
        <div role="dialog" aria-modal="true" aria-label="Product options" className="fixed inset-0 z-[90] bg-black/60 flex items-center justify-center p-3"
          onKeyDown={(e) => e.key === 'Escape' && setRows(null)}>
          <form onSubmit={save} className={`${card} w-full max-w-lg max-h-[90vh] overflow-y-auto space-y-3 dark:text-gray-100`}>
            <h2 className="font-semibold">Sizes, colours and SKUs</h2>
            <p className="text-sm text-gray-500">Leave price empty to use the product price. Total stock becomes the sum of the options.</p>
            {rows.map((r, i) => (
              <div key={i} className="grid grid-cols-2 gap-2 border-b border-gray-200 dark:border-gray-700 pb-3">
                <input autoFocus={i === 0} className={input} required aria-label="Option name" placeholder="Name, e.g. Red / XL" value={r.name} onChange={(e) => change(i, 'name', e.target.value)} />
                <input className={input} required aria-label="SKU" placeholder="SKU" pattern="[A-Za-z0-9._\-]+" value={r.sku} onChange={(e) => change(i, 'sku', e.target.value)} />
                <input className={input} type="number" min="1" step="0.01" aria-label="Price in naira" placeholder="Price (₦)" value={r.price} onChange={(e) => change(i, 'price', e.target.value)} />
                <input className={input} type="number" min="0" required aria-label="Stock" placeholder="Stock" value={r.stock_qty} onChange={(e) => change(i, 'stock_qty', e.target.value)} />
                <button type="button" className={ghost} onClick={() => setRows(rows.filter((_, x) => x !== i))}>Remove</button>
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              <button type="button" className={ghost} onClick={() => setRows([...rows, { ...blank }])}>Add option</button>
              <button className={button} disabled={busy}>Save</button>
              <button type="button" className={ghost} onClick={() => setRows(null)}>Close</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
