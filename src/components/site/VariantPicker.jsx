import { useEffect, useState } from 'react';
import api from '../../services/api';
import { naira } from '../../lib/ui';

export default function VariantPicker({ productId, value, onChange, onLoaded }) {
  const [list, setList] = useState([]);
  useEffect(() => {
    onChange(null);
    api.get(`/products/${productId}/variants`).then((r) => { setList(r.data); onLoaded(r.data.length > 0); }).catch(() => {});
  }, [productId]);
  if (!list.length) return null;
  return (
    <fieldset className="my-3">
      <legend className="text-sm font-semibold mb-2 dark:text-gray-100">Options</legend>
      <div className="flex flex-wrap gap-2">
        {list.map((v) => (
          <button type="button" key={v.id} disabled={v.stock_qty === 0} aria-pressed={value?.id === v.id} onClick={() => onChange(v)}
            className={`rounded-lg border px-3 py-2 text-sm dark:text-gray-100 disabled:opacity-40 disabled:line-through ${value?.id === v.id ? 'border-[#ff6b35] ring-2 ring-[#E8621A]' : 'border-gray-300 dark:border-gray-600'}`}>
            {v.name}{v.price ? ` · ${naira(v.price)}` : ''}
          </button>
        ))}
      </div>
      {value && <p className="text-sm mt-1 text-gray-600 dark:text-gray-400">{value.stock_qty} in stock · SKU {value.sku}</p>}
    </fieldset>
  );
}
