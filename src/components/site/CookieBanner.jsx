import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readConsent, saveConsent } from '../../lib/consent';
import { button, ghost } from '../../lib/ui';

export default function CookieBanner() {
  const [open, setOpen] = useState(() => !readConsent());
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener('open-cookie-settings', show);
    return () => window.removeEventListener('open-cookie-settings', show);
  }, []);
  if (!open) return null;
  const choose = (analytics) => { saveConsent(analytics); setOpen(false); };
  return (
    <section aria-label="Cookie choices"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 shadow-2xl">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row gap-3 sm:items-center">
        <p className="text-sm text-gray-800 dark:text-gray-200 flex-1">
          We store what the site needs to sign you in and keep your cart. With your permission we also measure page speed.
          <Link to="/cookies" className="underline ml-1">Details</Link>
        </p>
        {/* Both choices are equally prominent. */}
        <button type="button" className={ghost} onClick={() => choose(false)}>Only necessary</button>
        <button type="button" className={ghost} onClick={() => choose(true)}>Allow measurement</button>
      </div>
    </section>
  );
}
