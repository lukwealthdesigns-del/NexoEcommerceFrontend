import { useEffect, useState } from 'react';
import api from '../../services/api';
import { naira } from '../../lib/ui';
import { parseName, swatch } from '../../lib/variants';

const unique = (list) => [...new Set(list.filter(Boolean))];

/* Colour and size buttons on the product page. */
export default function VariantPicker({ productId, value, onChange, onLoaded }) {
  const [list, setList] = useState([]);
  const [pick, setPick] = useState({ colour: '', size: '', other: '' });

  useEffect(() => {
    onChange(null);
    setPick({ colour: '', size: '', other: '' });
    api.get(`/products/${productId}/variants`).then((r) => { setList(r.data); onLoaded(r.data.length > 0); }).catch(() => {});
  }, [productId]);

  if (!list.length) return null;
  const items = list.map((v) => ({ ...v, ...parseName(v.name) }));
  const groups = [['colour', 'Colour'], ['size', 'Size'], ['other', 'Option']]
    .map(([key, label]) => [key, label, unique(items.map((i) => i[key]))]).filter(([, , options]) => options.length);
  const matches = (item, selection) => groups.every(([key]) => !selection[key] || item[key] === selection[key]);

  const choose = (key, option) => {
    let next = { ...pick, [key]: option };
    /* drop an earlier choice that does not exist together with this one */
    if (!items.some((i) => matches(i, next) && i.stock_qty > 0)) next = { colour: '', size: '', other: '', [key]: option };
    setPick(next);
    const found = items.filter((i) => matches(i, next));
    onChange(found.length === 1 && groups.every(([k]) => next[k] || !found[0][k]) ? list.find((v) => v.id === found[0].id) : null);
  };

  return (
    <div className="my-4 space-y-3">
      {groups.map(([key, label, options]) => (
        <fieldset key={key}>
          <legend className="mb-2 text-sm font-semibold dark:text-gray-100">{label}{pick[key] ? `: ${pick[key]}` : ''}</legend>
          <div className="flex flex-wrap gap-2">
            {options.map((option) => {
              const available = items.some((i) => i[key] === option && i.stock_qty > 0 && matches(i, { ...pick, [key]: option }));
              const anyStock = items.some((i) => i[key] === option && i.stock_qty > 0);
              return (
                <button type="button" key={option} disabled={!anyStock} aria-pressed={pick[key] === option} onClick={() => choose(key, option)}
                  className={`flex min-w-[2.75rem] items-center justify-center gap-2 rounded-xl border-2 px-3 py-2 text-sm font-medium dark:text-gray-100 disabled:opacity-40 disabled:line-through ${pick[key] === option ? 'border-brand-orange bg-orange-50 dark:bg-orange-900/30' : 'border-gray-200 dark:border-gray-700'} ${available ? '' : 'opacity-60'}`}>
                  {key === 'colour' && swatch(option) && <span className="h-4 w-4 rounded-full border border-gray-300" style={{ background: swatch(option) }} aria-hidden="true" />}
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
      {value && <p className="text-sm text-gray-600 dark:text-gray-400">{value.stock_qty} in stock{value.price ? ` · ${naira(value.price)}` : ''}</p>}
    </div>
  );
}
