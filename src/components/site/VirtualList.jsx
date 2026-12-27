import { useLayoutEffect, useRef, useState } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';

/* Renders only the rows near the screen. Rows may differ in height. */
export default function VirtualList({ items, render, estimate = 120, gap = 12 }) {
  const box = useRef(null);
  const [offset, setOffset] = useState(0);
  useLayoutEffect(() => { setOffset(box.current?.offsetTop || 0); }, []);
  const virtual = useWindowVirtualizer({ count: items.length, estimateSize: () => estimate, overscan: 6, gap, scrollMargin: offset });
  return (
    <div ref={box} style={{ height: virtual.getTotalSize(), position: 'relative' }}>
      {virtual.getVirtualItems().map((row) => (
        <div key={items[row.index].id ?? row.index} data-index={row.index} ref={virtual.measureElement}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', transform: `translateY(${row.start - virtual.options.scrollMargin}px)` }}>
          {render(items[row.index])}
        </div>
      ))}
    </div>
  );
}
