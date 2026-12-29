import { Children, isValidElement, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Search } from 'lucide-react';

/* A styled drop-down that is used exactly like <select>: value, onChange(e.target.value) and <option> children. */
const collect = (children, list = []) => {
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (child.type === 'option') {
      const label = Children.toArray(child.props.children).join('');
      list.push({ value: String(child.props.value ?? label), label, disabled: child.props.disabled });
    } else collect(child.props.children, list);
  });
  return list;
};

export default function Select({ value, defaultValue, onChange, children, className = '', multiple, required, disabled, name, size, style, id, ...rest }) {
  const options = collect(children);
  const empty = multiple ? [] : options[0]?.value ?? '';
  const [inner, setInner] = useState(defaultValue ?? empty);
  const current = value !== undefined ? value : inner;
  const selected = multiple ? current.map(String) : [String(current ?? '')];
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState('');
  const [place, setPlace] = useState(null);
  const button = useRef(null);
  const panel = useRef(null);
  const listId = useId();

  const shown = query ? options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase())) : options;
  const searchable = options.length > 10;
  const label = multiple
    ? options.filter((o) => selected.includes(o.value)).map((o) => o.label).join(', ') || 'Choose…'
    : options.find((o) => o.value === selected[0])?.label ?? 'Choose…';

  const emit = (next) => {
    setInner(next);
    const list = multiple ? next : [next];
    const target = { value: multiple ? next[0] : next, name, selectedOptions: list.map((v) => ({ value: v })) };
    onChange?.({ target, currentTarget: target });
  };

  const choose = (option) => {
    if (!option || option.disabled) return;
    if (multiple) {
      emit(selected.includes(option.value) ? selected.filter((v) => v !== option.value) : [...selected, option.value]);
    } else {
      emit(option.value);
      setOpen(false);
      button.current?.focus();
    }
  };

  const position = () => {
    const box = button.current.getBoundingClientRect();
    const below = window.innerHeight - box.bottom;
    const up = below < 280 && box.top > below;
    const width = Math.max(box.width, 180);
    setPlace({ left: Math.min(box.left, window.innerWidth - width - 8), width, maxHeight: Math.min(320, (up ? box.top : below) - 12),
      ...(up ? { bottom: window.innerHeight - box.top + 4 } : { top: box.bottom + 4 }) });
  };

  useLayoutEffect(() => { if (open) position(); }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setActive(Math.max(0, options.findIndex((o) => o.value === selected[0])));
    const outside = (e) => { if (!panel.current?.contains(e.target) && !button.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    return () => {
      document.removeEventListener('pointerdown', outside);
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
    };
  }, [open]);
  useEffect(() => { panel.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' }); }, [active, place]);

  const onKey = (e) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); setOpen(true); }
      return;
    }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false); button.current?.focus(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(i + 1, shown.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(shown[active]); }
    else if (e.key === 'Tab') setOpen(false);
  };

  const base = /\b(border|bg-|input)/.test(className)
    ? className
    : `${className} rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-4 py-2.5`;

  return (
    <span className="relative block min-w-0" onKeyDown={onKey}>
      <button ref={button} id={id} type="button" role="combobox" aria-expanded={open} aria-controls={listId} aria-label={rest['aria-label']}
        disabled={disabled} onClick={() => setOpen((v) => !v)} style={style}
        className={`${base} flex items-center justify-between gap-2 text-left w-full disabled:opacity-50`}>
        <span className="truncate">{label}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {/* Keeps the browser's "please fill in this field" behaviour for required drop-downs. */}
      {required && <input tabIndex={-1} aria-hidden="true" required value={selected[0] || ''} onChange={() => {}} onFocus={() => button.current?.focus()}
        className="absolute bottom-0 left-1/2 h-px w-px opacity-0 pointer-events-none" />}
      {open && place && createPortal(
        <div ref={panel} style={{ position: 'fixed', ...place }}
          className="z-[200] flex flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm shadow-2xl">
          {searchable && (
            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-gray-700 px-3 py-2">
              <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
              <input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} placeholder="Search" aria-label="Search options"
                className="w-full bg-transparent outline-none text-gray-900 dark:text-gray-100" />
            </div>
          )}
          <ul id={listId} role="listbox" aria-multiselectable={multiple || undefined} className="overflow-y-auto py-1">
            {shown.map((option, index) => {
              const on = selected.includes(option.value);
              return (
                <li key={`${option.value}-${index}`} role="option" aria-selected={on} data-active={index === active}
                  onPointerEnter={() => setActive(index)} onClick={() => choose(option)}
                  className={`flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 ${option.disabled ? 'opacity-40' : ''} ${index === active ? 'bg-orange-50 dark:bg-gray-700' : ''} ${on ? 'font-semibold text-[#ff6b35]' : 'text-gray-800 dark:text-gray-100'}`}>
                  <span>{option.label}</span>{on && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                </li>
              );
            })}
            {shown.length === 0 && <li className="px-3 py-3 text-gray-500">No matches</li>}
          </ul>
        </div>, document.body)}
    </span>
  );
}
