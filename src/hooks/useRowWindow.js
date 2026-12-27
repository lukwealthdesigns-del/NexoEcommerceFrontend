import { useEffect, useState } from 'react';

/* For long tables inside a scrolling panel: which rows are near the screen, and the space the others take. */
export default function useRowWindow(total, rowHeight = 88, overscan = 10) {
  const [first, setFirst] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrolled = event?.target?.scrollTop ?? window.scrollY;
        setFirst(Math.max(0, Math.floor(scrolled / rowHeight) - overscan));
      });
    };
    /* capture: the admin layout scrolls its own panel, not the window */
    document.addEventListener('scroll', update, { capture: true, passive: true });
    return () => { document.removeEventListener('scroll', update, { capture: true }); cancelAnimationFrame(frame); };
  }, [rowHeight, overscan]);
  const start = Math.min(first, Math.max(0, total - 1));
  const end = Math.min(total, start + 20 + overscan * 2);
  return { start, end, top: start * rowHeight, bottom: Math.max(0, total - end) * rowHeight };
}
