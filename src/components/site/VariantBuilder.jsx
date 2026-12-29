import { useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { COLOURS, SIZE_GROUPS, makeSku, parseName, swatch } from '../../lib/variants';

const unique = (list) => [...new Set(list.filter(Boolean))];
const field = 'w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange';

/* Sizes and colours chosen while listing a product. `value` is the list of options with their stock. */
export default function VariantBuilder({ value, onChange }) {
  const [custom, setCustom] = useState({ size: '', colour: '' });
  const parsed = value.map((v) => parseName(v.name));
  const colours = unique(parsed.map((p) => p.colour));
  const sizes = unique(parsed.map((p) => p.size || p.other));

  const rebuild = (nextColours, nextSizes) => {
    const names = nextColours.length && nextSizes.length
      ? nextColours.flatMap((c) => nextSizes.map((s) => `${c} / ${s}`))
      : [...nextColours, ...nextSizes];
    if (names.length > 100) return;
    onChange(names.map((name) => value.find((v) => v.name === name) || { name, sku: makeSku(name), stock_qty: 1, price: '' }));
  };
  const toggle = (list, item) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  const addCustom = (kind) => {
    const item = custom[kind].replace(/\//g, '-').trim();
    if (!item) return;
    if (kind === 'size') rebuild(colours, unique([...sizes, item]));
    else rebuild(unique([...colours, item]), sizes);
    setCustom({ ...custom, [kind]: '' });
  };
  const edit = (index, key, next) => onChange(value.map((v, i) => (i === index ? { ...v, [key]: next } : v)));
  const customInput = (kind, label) => (
    <div className="mt-2 flex gap-2 max-w-xs">
      <input className={field} value={custom[kind]} maxLength={40} placeholder={label} aria-label={label}
        onChange={(e) => setCustom({ ...custom, [kind]: e.target.value })}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addCustom(kind); } }} />
      <button type="button" onClick={() => addCustom(kind)} aria-label={`Add ${kind}`} className="rounded-lg bg-brand-orange px-3 text-white"><Plus className="h-4 w-4" /></button>
    </div>
  );
  const chip = (on) => `rounded-lg border px-3 py-2 text-sm font-medium transition ${on ? 'border-brand-orange bg-orange-50 dark:bg-orange-900/30 text-brand-orange' : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'}`;

  return (
    <fieldset className="space-y-4 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
      <legend className="px-2 text-sm font-semibold text-gray-900 dark:text-white">Sizes and colours (optional)</legend>

      <div>
        <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">Colours</p>
        <div className="flex flex-wrap gap-2">
          {unique([...COLOURS.map(([c]) => c), ...colours]).map((c) => (
            <button type="button" key={c} aria-pressed={colours.includes(c)} onClick={() => rebuild(toggle(colours, c), sizes)} className={`${chip(colours.includes(c))} flex items-center gap-2`}>
              {swatch(c) && <span className="h-4 w-4 rounded-full border border-gray-300" style={{ background: swatch(c) }} aria-hidden="true" />}
              {c}{colours.includes(c) && <Check className="h-3 w-3" aria-hidden="true" />}
            </button>
          ))}
        </div>
        {customInput('colour', 'Other colour')}
      </div>

      <div>
        <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">Sizes</p>
        {SIZE_GROUPS.map(([group, list]) => (
          <div key={group} className="mb-2 flex flex-wrap items-center gap-2">
            <span className="w-16 text-xs uppercase text-gray-500">{group}</span>
            {list.map((s) => (
              <button type="button" key={s} aria-pressed={sizes.includes(s)} onClick={() => rebuild(colours, toggle(sizes, s))} className={chip(sizes.includes(s))}>{s}</button>
            ))}
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          {sizes.filter((s) => !SIZE_GROUPS.some(([, list]) => list.includes(s))).map((s) => (
            <button type="button" key={s} onClick={() => rebuild(colours, toggle(sizes, s))} className={`${chip(true)} flex items-center gap-1`}>{s}<X className="h-3 w-3" aria-label="remove" /></button>
          ))}
        </div>
        {customInput('size', 'Other size')}
      </div>

      {value.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-400">Stock for each choice (leave price empty to use the product price)</p>
          {value.map((v, i) => (
            <div key={v.name} className="grid grid-cols-[1fr_5rem_7rem] items-center gap-2">
              <span className="truncate text-sm font-medium text-gray-900 dark:text-white">{v.name}</span>
              <input type="number" min="0" required className={field} value={v.stock_qty} aria-label={`Stock for ${v.name}`} onChange={(e) => edit(i, 'stock_qty', e.target.value)} />
              <input type="number" min="1" step="0.01" className={field} value={v.price} placeholder="Price ₦" aria-label={`Price for ${v.name}`} onChange={(e) => edit(i, 'price', e.target.value)} />
            </div>
          ))}
        </div>
      )}
    </fieldset>
  );
}
